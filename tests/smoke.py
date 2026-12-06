"""Smoke test for Theo Bampoe Market.
Run from the project folder:  python3 tests/smoke.py
Serves the app on localhost, fakes the owner backend, and checks the main journeys.
Needs Python Playwright with Chromium."""
import json, threading, http.server, functools, os, sys
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PORT = 8765
FAKE = "https://script.google.com/macros/s/TEST/exec"
KEY = "ownerkey-for-tests-only"

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(("127.0.0.1", PORT), functools.partial(Quiet, directory=ROOT))
threading.Thread(target=srv.serve_forever, daemon=True).start()

state = {"catalog": None, "version": 0, "inbox": {"order": [], "mock_lead": [], "enquiry": [], "partner_application": []}}
def backend(route):
    req = route.request
    if req.method == "GET":
        return route.fulfill(status=200, content_type="application/json", body=json.dumps({"ok": True, "catalog": state["catalog"]}))
    b = json.loads(req.post_data or "{}")
    a = b.get("action")
    out = {"ok": False, "error": "Owner key is missing or wrong"}
    if a == "submit":
        state["inbox"][b["kind"]].append(dict(b["record"])); out = {"ok": True}
    elif b.get("key") == KEY:
        if a == "verify": out = {"ok": True}
        elif a == "publishCatalog":
            state["version"] += 1; c = b["catalog"]; c["version"] = state["version"]; c["updated"] = "2026-12-04T12:00:00Z"
            state["catalog"] = c; out = {"ok": True, "version": state["version"], "updated": c["updated"]}
        elif a == "inbox": out = {"ok": True, "inbox": state["inbox"]}
        elif a == "setStatus":
            for r in state["inbox"][b["kind"]]:
                if r["ref"] == b["ref"]: r["status"] = b["status"]
            out = {"ok": True}
    route.fulfill(status=200, content_type="application/json", body=json.dumps(out))

fails = []
def check(cond, label):
    print(("PASS " if cond else "FAIL ") + label)
    if not cond: fails.append(label)

with sync_playwright() as p:
    b = p.chromium.launch()
    # --- owner device: connect, edit, publish
    owner = b.new_context(viewport={"width": 1280, "height": 900}); owner.route(FAKE + "*", backend); owner.route("**/fonts.g*/**", lambda r: r.abort())
    o = owner.new_page(); errs = []; o.on("pageerror", lambda e: errs.append(str(e)))
    o.goto(f"http://localhost:{PORT}/#operator"); o.wait_for_timeout(500)
    check(o.evaluate("navigator.serviceWorker.getRegistration().then(r => !!r)"), "offline worker registers")
    o.fill("#opPin", "1234"); o.click("form[data-form=pin] button[type=submit]")
    o.evaluate(f"()=>{{S.settings.backendUrl='{FAKE}';save(true);opTab='data';render()}}")
    o.fill("#ownerKeyIn", "wrong-key"); o.click("form[data-form=ownerkey] button"); o.wait_for_timeout(300)
    check(not o.evaluate("isOwnerDevice()"), "a wrong owner key is refused")
    o.fill("#ownerKeyIn", KEY); o.click("form[data-form=ownerkey] button"); o.wait_for_timeout(300)
    check(o.evaluate("isOwnerDevice()"), "the right owner key connects this device")
    o.evaluate("()=>{prod('gre-vocab-book').price=99;save(true);render()}")
    o.click("[data-act=publish] >> nth=0"); o.wait_for_timeout(400)
    check(state["version"] == 1 and not o.evaluate("S.custom"), "owner publishes the catalog")
    check("pin" not in (state["catalog"] or {}).get("settings", {}), "the PIN is never published")

    # --- visitor phone: gets the live catalog, buys, takes the mock
    vis = b.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True); vis.route(FAKE + "*", backend); vis.route("**/fonts.g*/**", lambda r: r.abort())
    v = vis.new_page(); v.on("pageerror", lambda e: errs.append(str(e)))
    v.add_init_script(f"localStorage.setItem('tbm_catalog_cache', JSON.stringify({{version:0}}));")
    v.goto(f"http://localhost:{PORT}/#home"); v.wait_for_timeout(300)
    v.evaluate(f"()=>{{S.settings.backendUrl='{FAKE}';refreshCatalog()}}"); v.wait_for_timeout(400)
    check(v.evaluate("prod('gre-vocab-book').price") == 99, "visitors receive the published catalog")
    check(v.is_visible(".tabbar") and v.evaluate("document.documentElement.scrollWidth") <= 390, "phone tab bar shows and nothing scrolls sideways")
    v.click(".tabbar [data-act=more]"); check(v.is_visible("#moreSheet"), "More sheet opens"); v.click(".sheet-scrim", position={"x": 40, "y": 40}); check(not v.is_visible("#moreSheet"), "tapping outside closes the More sheet")
    v.evaluate("()=>{S.cart=['gre-vocab-book'];location.hash='#checkout'}"); v.wait_for_timeout(150)
    v.fill("#coName", "Ama Mensah"); v.fill("#coEmail", "ama@example.com"); v.fill("#coPhone", "0240000000"); v.fill("#coTx", "MOMO123")
    v.click("form[data-form=checkout] button[type=submit]"); v.wait_for_timeout(400)
    check(len(state["inbox"]["order"]) == 1, "a customer's order reaches the owner backend")
    vis2 = v.evaluate("()=>{const o=S.orders[0];o.status='Paid';return o.status}")  # a visitor cannot change server status:
    check(state["inbox"]["order"][0].get("status") == "Awaiting confirmation", "a visitor can't change an order's status on the backend")

    # --- owner syncs inbox and confirms payment
    o.click("[data-act=syncinbox] >> nth=0"); o.wait_for_timeout(400)
    check(len(o.evaluate("S.orders")) >= 1, "owner's inbox sync pulls the customer's order")
    o.evaluate("()=>{opTab='orders';render()}"); o.select_option("select[data-act=ostatus] >> nth=0", "Paid"); o.wait_for_timeout(300)
    check(state["inbox"]["order"][0]["status"] == "Paid", "owner's status change reaches the backend")
    # --- owner Video Studio: plan, edit a topic, add a video, timetable, publish a free lesson
    o.evaluate("()=>{opTab='studio';render()}"); o.wait_for_function("typeof VIDEO_PLAN !== 'undefined' && !!document.querySelector('.vareas')", timeout=8000)
    counts = o.evaluate("ST_AREAS.map(a => liveConcepts(a).length)")
    check(min(counts) >= 1000, f"every area has 1,000+ video topics ({min(counts)} minimum)")
    o.click(".vrow >> nth=0 >> [data-act=st-edit]")
    o.fill(".veditor input[name=t]", "Middle C and the white keys (my version)")
    o.select_option(".veditor select[name=s]", "Published")
    o.fill(".veditor input[name=u]", "https://youtu.be/dQw4w9WgXcQ")
    o.check(".veditor input[name=f]"); o.click(".veditor button[type=submit]"); o.wait_for_timeout(200)
    check("my version" in o.inner_text(".vlist") and o.evaluate("publicLessons().length") == 1, "owner renames a topic and adds its video")
    o.select_option("select[data-act=st-status] >> nth=1", "Scripting")
    check(o.evaluate("Object.values(S.studio.edits).some(e => e.s === 'Scripting')"), "owner changes a topic's status from the list")
    o.fill("form[data-form=st-add] input[name=t]", "My extra topic"); o.click("form[data-form=st-add] button"); o.wait_for_timeout(150)
    check("My extra topic" in o.inner_text(".vlist"), "owner adds a topic of his own")
    check(o.locator(".vtoday li").count() == 2, "timetable shows today's two videos")
    with o.expect_download() as dl: o.click("[data-act=st-csv][data-v=all]")
    check(dl.value.suggested_filename.endswith(".csv"), "owner downloads the plan as a spreadsheet")
    o.reload(); o.wait_for_timeout(300)
    check(o.evaluate("Object.keys(loadStudio().edits).length") >= 2, "studio work survives a reload")
    o.evaluate("()=>{opUnlocked=true;opTab='studio';render()}"); o.wait_for_timeout(300)
    o.click("[data-act=publish] >> nth=0"); o.wait_for_timeout(400)
    check(len((state["catalog"] or {}).get("lessons", [])) == 1, "publishing sends the free lesson")
    v2 = vis.new_page(); v2.on("pageerror", lambda e: errs.append(str(e)))
    v2.goto(f"http://localhost:{PORT}/#lessons"); v2.evaluate(f"()=>{{S.settings.backendUrl='{FAKE}';refreshCatalog()}}"); v2.wait_for_timeout(500)
    check(v2.locator(".lcard").count() == 1 and v2.evaluate("document.documentElement.scrollWidth") <= 390, "visitors see the free lesson on their phone")
    v2.click(".lcard"); v2.wait_for_timeout(200)
    check(v2.locator(".vplayer iframe").count() == 1, "the lesson page plays the video")
    check(not errs, "no script errors: " + "; ".join(errs[:3]))
    b.close()
srv.shutdown()
print("\n" + ("ALL PASSED" if not fails else f"{len(fails)} FAILED"))
sys.exit(1 if fails else 0)
