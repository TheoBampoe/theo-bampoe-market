/* Router, event handlers and start-up.
   Part of Theo Bampoe Market. Scripts load in this order: config.js, catalog.js, app.js, trends.js, mock.js, owner.js, studio.js, main.js.
   They share one global scope, so names defined in an earlier file can be used in a later one. */
/* =================== ROUTER =================== */
function render(){
  const h = (location.hash || "#home").slice(1) || "home";
  let html;
  if (h === "home") html = viewHome();
  else if (h === "categories") html = viewCategories();
  else if (h.startsWith("cat-")) html = viewCategory(h.slice(4));
  else if (h.startsWith("p-")) html = viewProduct(h.slice(2));
  else if (h === "cart") html = viewCart();
  else if (h === "checkout") html = viewCheckout();
  else if (h.startsWith("order-")) html = viewOrder(h.slice(6));
  else if (h.startsWith("applied-")) html = viewPartnerDone(h.slice(8));
  else if (h === "partners") html = viewPartners();
  else if (h === "get-involved") html = viewInvolved();
  else if (h === "trending") html = viewTrending();
  else if (h.startsWith("t-")) html = viewTopic(h.slice(2));
  else if (h === "free-mock") html = viewMock();
  else if (h.startsWith("enquiry-")) html = viewEnquiryDone(h.slice(8));
  else if (h === "search") html = viewSearch();
  else if (h === "about") html = viewAbout();
  else if (h === "operator") html = viewOperator();
  else if (h === "lessons") html = viewLessons();
  else if (h.startsWith("lesson-")) html = viewLesson(h.slice(7));
  else html = viewNotFound();
  $("#app").innerHTML = html;
  if (h !== lastRoute && h.startsWith("p-") && prod(h.slice(2))) track("v", h.slice(2));
  if (h !== lastRoute) { window.scrollTo(0,0); if (!h.startsWith("cat-") && !h.startsWith("t-")) { catType = "All"; } if (h.startsWith("t-") || h.startsWith("cat-")) catType = "All"; lastRoute = h; }
  document.querySelectorAll("[data-nav]").forEach(a => a.classList.toggle("active", h === a.dataset.nav || (a.dataset.nav==="categories" && (h.startsWith("cat-") || h.startsWith("t-") || h.startsWith("p-")))));
  if (moreOpen) { moreOpen = false; renderMore(); }
  updateChrome();
}
function updateChrome(){
  const s = S.settings;
  $("#cartCount").textContent = S.cart.length;
  const tc = $("#tabCart"); if (tc) { tc.textContent = S.cart.length; tc.hidden = !S.cart.length; }
  $("#logoName").textContent = s.storeName;
  $("#logoMark").textContent = s.storeName.split(/\s+/).filter(Boolean).slice(0,2).map(w => w[0]).join("").toUpperCase();
  document.title = s.storeName;
  $("#footCopy").textContent = `© ${new Date().getFullYear()} ${s.storeName}. Run by ${s.owner}.`;
  $("#footGrid").innerHTML = `<div class="stack" style="gap:8px"><b style="font-family:var(--f-display);font-size:1.2rem">${esc(s.storeName)}</b><p class="muted" style="font-size:.92rem">${esc(s.tagline)}</p><p style="font-size:.9rem">WhatsApp: <b>${esc(s.whatsapp)}</b><br>Email: <b>${esc(s.email)}</b></p></div>
    <div><h4>Study</h4>${S.categories.filter(c => c.group === "study").map(c => `<a href="#cat-${esc(c.id)}">${esc(c.name)}</a>`).join("")}</div>
    <div><h4>Life</h4>${S.categories.filter(c => !c.group || c.group === "life").map(c => `<a href="#cat-${esc(c.id)}">${esc(c.name)}</a>`).join("")}</div>
    <div><h4>Impact</h4>${S.categories.filter(c => c.group === "impact").map(c => `<a href="#cat-${esc(c.id)}">${esc(c.name)}</a>`).join("")}<h4 style="margin-top:14px">Market</h4><a href="#lessons">Free video lessons</a><a href="#free-mock">Free Step 1 mock</a><a href="#trending">Trending</a><a href="#get-involved">Get involved</a><a href="#partners">Sell with us</a><a href="#about">About & refunds</a><a href="#cart">Cart</a><a href="#search">Search</a></div>`;
}

/* =================== EVENTS =================== */
document.addEventListener("click", e => {
  const el = e.target.closest("[data-act]"); if (!el) return;
  const a = el.dataset.act, id = el.dataset.id, v = el.dataset.v;
  if (el.tagName === "SELECT") return;
  if (el.tagName === "INPUT" && a !== "lcheck") return;
  if (a.startsWith("st-") || a.startsWith("ls-")) { studioClick(a, id, v, el); return; }
  if (a === "add") { if (!S.cart.includes(id)) S.cart.push(id); track("c", id); toast("Added to cart"); render(); }
  else if (a === "buy") { if (!S.cart.includes(id)) S.cart.push(id); track("c", id); location.hash = "#checkout"; }
  else if (a === "remove") { S.cart = S.cart.filter(x => x !== id); save(); render(); }
  else if (a === "copy") copy(v);
  else if (a === "method") { payMethod = v; render(); }
  else if (a === "tper") { trendPer = v; render(); }
  else if (a === "mstart") { if (!MOCK) mockNew(); MOCK.stage = "q"; MOCK.i = 0; MOCK.start = Date.now(); render(); window.scrollTo(0,0); }
  else if (a === "mans") { MOCK.ans[MOCK.i] = Number(v); render(); }
  else if (a === "mprev") { MOCK.i = Math.max(0, MOCK.i - 1); render(); }
  else if (a === "mnext") { MOCK.i = Math.min(MOCK_Q.length - 1, MOCK.i + 1); render(); window.scrollTo(0,0); }
  else if (a === "mgo") { MOCK.i = Number(v); render(); }
  else if (a === "mfinish") { MOCK.stage = MOCK.lead ? "result" : "lead"; render(); window.scrollTo(0,0); }
  else if (a === "mback") { MOCK.stage = "q"; render(); }
  else if (a === "mretake") { const lead = MOCK.lead; mockNew(); MOCK.lead = lead; render(); window.scrollTo(0,0); }
  else if (a === "lopen") { learnOpen = learnOpen === v ? null : v; render(); }
  else if (a === "lfocus") { learnState().focus = v; save(); toast("Today's learning task is set"); render(); window.scrollTo(0,0); }
  else if (a === "lstep") { learnState().done[v] = true; save(); toast("Step done. Well done."); render(); }
  else if (a === "lcheck") { learnState().done[v] = el.checked; save(); render(); }
  else if (a === "lmake") { const o = OPPS.find(x => x.id === v); productPrefill = { cat: (o.cats||[])[0] || S.categories[0].id, title: "", short: "" , type: v === "apps" ? "App" : v === "courses" ? "Video Course" : v === "ebooks" ? "eBook" : v === "services" ? "Mentorship" : v === "templates" ? "Template" : v === "music" ? "Sheet Music" : v === "exam" ? "Question Bank" : v === "subs" ? "Program" : "PDF Guide" }; opTab = "products"; editProductId = "new"; render(); window.scrollTo(0,0); toast("Fill in your new product"); }
  else if (a === "enq") { enqKind = v; if (location.hash === "#get-involved") { e.preventDefault(); render(); setTimeout(() => { const f = document.getElementById("enqForm"); if (f) f.scrollIntoView({behavior:"smooth"}); }, 30); } }
  else if (a === "type") { catType = v; render(); }
  else if (a === "tier") { const sel = $("#paTier"); if (sel) { sel.value = v; document.getElementById("apply").scrollIntoView({behavior:"smooth"}); } }
  else if (a === "ai-open") openAI(el.dataset.q);
  else if (a === "ai-q") askAI(el.dataset.q);
  else if (a === "optab") { opTab = v; editProductId = null; editCatId = null; render(); }
  else if (a === "lock") { opUnlocked = false; render(); }
  else if (a === "publish") publishCatalog();
  else if (a === "syncinbox") syncInbox(false);
  else if (a === "disconnect") disconnectOwner();
  else if (a === "install") installApp();
  else if (a === "more") { moreOpen = !moreOpen; renderMore(); }
  else if (a === "closemore") { moreOpen = false; renderMore(); }
  else if (a === "padd") { editProductId = "new"; render(); }
  else if (a === "pedit") { editProductId = id; render(); }
  else if (a === "pquick") { opTab = "products"; editProductId = id; location.hash = "#operator"; }
  else if (a === "pcancel") { editProductId = null; productPrefill = null; render(); }
  else if (a === "pdel") {
    if (confirmDelete !== "p:" + id) { confirmDelete = "p:" + id; el.textContent = "Tap again to delete"; return; }
    S.products = S.products.filter(p => p.id !== id); S.cart = S.cart.filter(x => x !== id); confirmDelete = null; save(true); toast("Product deleted"); render();
  }
  else if (a === "cadd") { editCatId = "new"; render(); }
  else if (a === "cedit") { editCatId = id; render(); }
  else if (a === "ccancel") { editCatId = null; render(); }
  else if (a === "cdel") {
    const n = S.products.filter(p => p.cat === id).length;
    if (n) { toast(`Move or delete its ${n} product${n===1?"":"s"} first`); return; }
    if (confirmDelete !== "c:" + id) { confirmDelete = "c:" + id; el.textContent = "Tap again to delete"; return; }
    S.categories = S.categories.filter(c => c.id !== id); confirmDelete = null; save(true); toast("Category deleted"); render();
  }
  else if (a === "copyexport") { const b = $("#exportBox"); try { navigator.clipboard.writeText(b.value).then(() => toast("Catalog copied"), () => { b.select(); toast("Selected. Press Ctrl+C to copy"); }); } catch(err) { b.select(); toast("Selected. Press Ctrl+C to copy"); } }
  else if (a === "import") {
    try { const d = JSON.parse($("#importBox").value); if (d.categories) S.categories = d.categories; if (d.products) S.products = d.products; if (d.settings) { const pin = S.settings.pin; S.settings = Object.assign({}, S.settings, d.settings, {pin}); } save(true); toast("Catalog restored"); render(); }
    catch(err) { toast("That text isn't a valid catalog. Paste the full copied catalog."); }
  }
  else if (a === "reset") {
    if (confirmDelete !== "reset") { confirmDelete = "reset"; el.textContent = "Tap again to reset products and categories"; return; }
    S.products = JSON.parse(JSON.stringify(DEFAULT_PRODUCTS)); S.categories = JSON.parse(JSON.stringify(DEFAULT_CATEGORIES)); confirmDelete = null; save(true); toast("Starter catalog restored"); render();
  }
});
document.addEventListener("change", e => {
  const el = e.target;
  if (studioChange(el)) return;
  if (el.id === "catSort") { catSort = el.value; render(); }
  else if (el.id === "opCatFilter") { opCatFilter = el.value; render(); }
  else if (el.id === "oppSort") { oppSort = el.value; render(); }
  else if (el.id === "topicAvail") { topicAvail = el.checked; render(); }
  else if (el.dataset.act === "leadstatus") { const x = (S.leads||[]).find(y => y.ref === el.dataset.id); if (x) { x.status = el.value; save(); pushStatus("mock_lead", x.ref, x.status); toast(`${x.name}: ${x.status}`); } }
  else if (el.id === "trendGeo") { trendGeo = el.value; render(); }
  else if (el.dataset.act === "ostatus") { const o = S.orders.find(x => x.ref === el.dataset.id); if (o) { o.status = el.value; save(); pushStatus("order", o.ref, o.status); toast(`Order ${o.ref}: ${o.status}`); } }
  else if (el.dataset.act === "enstatus") { const x = S.enquiries.find(y => y.ref === el.dataset.id); if (x) { x.status = el.value; save(); pushStatus("enquiry", x.ref, x.status); toast(`${x.ref}: ${x.status}`); } }
  else if (el.dataset.act === "pastatus") { const p = S.partners.find(x => x.ref === el.dataset.id); if (p) { p.status = el.value; save(); pushStatus("partner_application", p.ref, p.status); toast(`${p.biz}: ${p.status}`); } }
});
document.addEventListener("submit", e => {
  const f = e.target.closest("[data-form]"); if (!f) return;
  e.preventDefault();
  const kind = f.dataset.form, d = Object.fromEntries(new FormData(f).entries());
  if (kind.startsWith("st-")) { studioSubmit(kind, d, f); return; }
  if (kind === "search") { searchQ = d.q || ""; if (location.hash === "#search") render(); else location.hash = "#search"; }
  else if (kind === "checkout") {
    const items = S.cart.map(prod).filter(Boolean);
    const order = { ref: pendingRef, date: new Date().toISOString(), name: d.name.trim(), email: d.email.trim(), phone: d.phone.trim(), deliver: d.deliver, method: items.some(p => Number(p.price) > 0) ? {bank:"Bank transfer", momo:"Mobile money", card:"Paystack"}[payMethod] : "Free", tx: (d.tx||"Free").trim(), note: d.note || "", items: items.map(p => ({id:p.id, title:p.title, price:Number(p.price)})), total: items.reduce((a,p) => a + Number(p.price), 0), status: "Awaiting confirmation" };
    S.orders.push(order); S.cart = []; pendingRef = null; save(); sendToEndpoint("order", order);
    location.hash = "#order-" + order.ref;
  }
  else if (kind === "partner") {
    const app = { ref: makeRef("PTR"), date: new Date().toISOString(), biz: d.biz.trim(), name: d.name.trim(), email: d.email.trim(), phone: d.phone.trim(), cat: d.cat, tier: d.tier, products: d.products.trim(), link: d.link || "", status: "Pending payment" };
    S.partners.push(app); save(); sendToEndpoint("partner_application", app);
    location.hash = "#applied-" + app.ref;
  }
  else if (kind === "enquiry") {
    const en = { ref: makeRef("ENQ"), date: new Date().toISOString(), kind: enqKind, kindLabel: (ENQ_KINDS.find(x => x[0] === enqKind) || [])[1], name: d.name.trim(), email: d.email.trim(), phone: d.phone.trim(), org: (d.org||"").trim(), area: d.area, msg: d.msg.trim(), status: "New" };
    S.enquiries.push(en); save(); sendToEndpoint("enquiry", en);
    location.hash = "#enquiry-" + en.ref;
  }
  else if (kind === "mlead") {
    const r = mockScore();
    const lead = { ref: makeRef("LEAD"), date: new Date().toISOString(), name: d.name.trim(), phone: d.phone.trim(), email: (d.email||"").trim(), step: d.step, score: r.ok, pct: r.pct, weak: r.weak.slice(0, 2).join(", "), minutes: MOCK.start ? Math.round((Date.now() - MOCK.start) / 60000) : null, status: "New" };
    S.leads = S.leads || []; S.leads.push(lead); save(); sendToEndpoint("mock_lead", lead);
    MOCK.lead = lead; MOCK.stage = "result"; render(); window.scrollTo(0,0);
  }
  else if (kind === "ownerkey") connectOwner(String(d.key || "").trim());
  else if (kind === "pin") { if (d.pin === String(S.settings.pin)) { opUnlocked = true; opTab = "overview"; render(); syncInbox(true); } else toast("That PIN is incorrect. Try again."); }
  else if (kind === "product") {
    const incl = (d.incl || "").split("\n").map(x => x.trim()).filter(Boolean);
    const data = { title: d.title.trim(), cat: d.cat, type: d.type, price: Number(d.price), status: d.status, short: d.short.trim(), long: (d.long||"").trim(), includes: incl, partner: d.partner || "", deliveryLink: d.link || "", videoUrl: (d.video || "").trim(), featured: !!d.featured, also: (d.also||"").split(",").map(x => x.trim()).filter(Boolean), subs: (d.subs||"").split(",").map(x => x.trim()).filter(Boolean), source: (d.source||"").trim() };
    if (editProductId === "new") {
      let id = slug(data.title); while (prod(id)) id += "-2";
      S.products.unshift({ id, ...data });
    } else Object.assign(prod(editProductId), data);
    editProductId = null; productPrefill = null; save(true); toast("Product saved"); render();
  }
  else if (kind === "category") {
    const old = editCatId === "new" ? [] : subsOf(S.categories.find(c => c.id === editCatId));
    const lines = (d.subs || "").split("\n").map(x => x.trim()).filter(Boolean);
    const subs = lines.map((n, i) => { const same = old.find(o => o[1] === n); if (same) return [same[0], n]; const pos = old.at(i); if (pos && !lines.includes(pos[1])) return [pos[0], n]; return [(editCatId === "new" ? slug(d.name) : editCatId).slice(0, 6) + "-" + slug(n), n]; });
    const data = { name: d.name.trim(), short: d.short.trim(), color: d.color, icon: d.icon, desc: d.desc.trim(), keys: d.keys || "", group: d.group || "life", subs };
    if (editCatId === "new") { let id = slug(data.name); while (S.categories.find(c => c.id === id)) id += "-2"; S.categories.push({ id, ...data }); }
    else Object.assign(S.categories.find(c => c.id === editCatId), data);
    editCatId = null; save(true); toast("Category saved"); render();
  }
  else if (kind === "settings") {
    const s = S.settings;
    ["storeName","owner","tagline","currency","deliveryTime","whatsapp","email","bankName","accountName","accountNumber","branch","momoNetwork","momoNumber","momoName","paystackLink","formEndpoint","backendUrl","aiEndpoint","gaId","pin"].forEach(k => { if (k in d) s[k] = String(d[k]).trim(); });
    if (!s.pin) s.pin = "1234";
    s.tiers = s.tiers.map((t,i) => ({ ...t, name: d["tn"+i] || t.name, fee: Number(d["tf"+i]), commission: Number(d["tc"+i]), perks: d["tp"+i] || t.perks }));
    save(true); toast("Settings saved"); render();
  }
});
$("#aiFab").addEventListener("click", () => { const p = $("#aiPanel"); if (p.hidden) openAI(); else { p.hidden = true; $("#aiFab").setAttribute("aria-expanded","false"); } });
$("#aiClose").addEventListener("click", () => { $("#aiPanel").hidden = true; $("#aiFab").setAttribute("aria-expanded","false"); });
$("#aiForm").addEventListener("submit", e => { e.preventDefault(); const i = $("#aiInput"); const q = i.value.trim(); if (!q) return; i.value = ""; askAI(q); });
window.addEventListener("hashchange", render);

(function(){ const id = (S.settings.gaId||"").trim(); if (!/^G-[A-Z0-9]+$/i.test(id) || /claude\.ai|claudeusercontent/.test(location.hostname)) return;
  const sc = document.createElement("script"); sc.async = true; sc.src = "https://www.googletagmanager.com/gtag/js?id=" + id; document.head.appendChild(sc);
  window.dataLayer = window.dataLayer || []; window.gtag = function(){ dataLayer.push(arguments); }; gtag("js", new Date()); gtag("config", id); })();
render();
refreshCatalog();
updateInstallChrome();
document.addEventListener("visibilitychange", () => { if (!document.hidden) refreshCatalog(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && moreOpen) { moreOpen = false; renderMore(); } });
