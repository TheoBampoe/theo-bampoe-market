/* Owner control, live catalog, shared inbox, and app install.
   Part of Theo Bampoe Market. Scripts load in this order: config.js, catalog.js, app.js, trends.js, mock.js, owner.js, main.js.
   They share one global scope, so names defined in an earlier file can be used in a later one.

   How owner-only control works
   - The owner backend (backend/Code.gs, a Google Apps Script in the owner's Google account) holds the
     published catalog and the inbox. Its URL is public and lives in settings.backendUrl.
   - Visitors can only READ the catalog and SEND orders, leads, enquiries and partner applications.
   - Publishing the catalog, reading the inbox and changing a status need the OWNER KEY. The key is typed
     once on each of the owner's devices and kept only in that device's storage (OWNER_KEY_STORE).
     It must never be written into any file in this project. */

const OWNER_KEY_STORE = "tbm_owner_key";
const CATALOG_CACHE = "tbm_catalog_cache";
const INBOX_KINDS = { order:"orders", mock_lead:"leads", enquiry:"enquiries", partner_application:"partners" };
let ownerBusy = "", inboxSyncedAt = null, installEvt = null, moreOpen = false;

const ownerKey = () => { try { return localStorage.getItem(OWNER_KEY_STORE) || ""; } catch(e) { return ""; } };
const setOwnerKey = k => { try { k ? localStorage.setItem(OWNER_KEY_STORE, k) : localStorage.removeItem(OWNER_KEY_STORE); } catch(e) {} };
const backendUrl = () => String(S.settings.backendUrl || "").trim();
const isOwnerDevice = () => !!(backendUrl() && ownerKey());

async function api(action, payload = {}){
  const url = backendUrl();
  if (!url) throw new Error("Add your owner backend URL in Settings first.");
  /* No custom headers: the request stays "simple", so Apps Script answers it without a CORS preflight. */
  const r = await fetch(url, { method:"POST", body: JSON.stringify({ action, ...payload }) });
  const d = await r.json();
  if (!d.ok) throw new Error(d.error || "The backend refused the request.");
  return d;
}

/* ---------- customers send records ---------- */
async function submitRecord(kind, record){
  if (!backendUrl() || !INBOX_KINDS[kind]) return;
  try { await api("submit", { kind, record }); } catch(e) { /* still saved on the customer's device */ }
}

/* ---------- live catalog ---------- */
function applyCatalog(c){
  if (!c || !Array.isArray(c.products) || !Array.isArray(c.categories)) return false;
  S.categories = c.categories; S.products = c.products;
  if (c.settings) S.settings = Object.assign({}, DEFAULT_SETTINGS, c.settings, { pin: S.settings.pin });
  if (Array.isArray(c.lessons)) S.lessons = c.lessons;
  S.catalogVersion = c.version || 0; S.catalogUpdated = c.updated || "";
  return true;
}
function cachedCatalog(){ try { return JSON.parse(localStorage.getItem(CATALOG_CACHE)) || null; } catch(e) { return null; } }
async function refreshCatalog(){
  if (!backendUrl()) return;
  try {
    const r = await fetch(backendUrl() + (backendUrl().includes("?") ? "&" : "?") + "action=catalog");
    const d = await r.json();
    const c = d && d.catalog;
    if (!c || !c.version) return;
    const cur = cachedCatalog();
    if (!cur || (c.version || 0) > (cur.version || 0)) { try { localStorage.setItem(CATALOG_CACHE, JSON.stringify(c)); } catch(e) {} }
    if (S.custom || (c.version || 0) <= (S.catalogVersion || 0)) return;
    applyCatalog(c); render();
  } catch(e) { /* offline: keep what we have */ }
}

/* ---------- owner actions ---------- */
async function connectOwner(key){
  ownerBusy = "connect"; render();
  try { await api("verify", { key }); setOwnerKey(key); toast("This device is now connected as owner"); syncInbox(true); }
  catch(e) { toast(e.message || "Could not connect. Check the URL and key."); }
  ownerBusy = ""; render();
}
function disconnectOwner(){ setOwnerKey(""); toast("This device is no longer connected as owner"); render(); }
async function publishCatalog(){
  ownerBusy = "publish"; render();
  try {
    const settings = { ...S.settings }; delete settings.pin;
    const lessons = publicLessons();
    const d = await api("publishCatalog", { key: ownerKey(), catalog: { categories: S.categories, products: S.products, settings, lessons } });
    const c = { categories: S.categories, products: S.products, settings, lessons, version: d.version, updated: d.updated };
    S.lessons = lessons;
    try { localStorage.setItem(CATALOG_CACHE, JSON.stringify(c)); } catch(e) {}
    S.catalogVersion = d.version; S.catalogUpdated = d.updated; S.custom = false; save();
    toast(`Published version ${d.version}. Visitors see it next time they open the app.`);
  } catch(e) { toast(e.message || "Publishing failed. Try again."); }
  ownerBusy = ""; render();
}
async function syncInbox(quiet){
  if (!isOwnerDevice()) return;
  ownerBusy = "sync"; if (!quiet) render();
  try {
    const d = await api("inbox", { key: ownerKey() });
    let added = 0;
    Object.entries(INBOX_KINDS).forEach(([kind, field]) => {
      S[field] = S[field] || [];
      (d.inbox[kind] || []).forEach(rec => {
        if (!rec.ref) return;
        const mine = S[field].find(x => x.ref === rec.ref);
        if (mine) { if (rec.status) mine.status = rec.status; }
        else { S[field].push(rec); added++; }
      });
      S[field].sort((a, b) => String(a.date).localeCompare(String(b.date)));
    });
    inboxSyncedAt = new Date(); save();
    if (!quiet || added) toast(added ? `${added} new item${added === 1 ? "" : "s"} in your inbox` : "Inbox is up to date");
  } catch(e) { if (!quiet) toast(e.message || "Could not reach your backend."); }
  ownerBusy = ""; if (location.hash === "#operator") render();
}
function pushStatus(kind, ref, status){
  if (!isOwnerDevice()) return;
  api("setStatus", { key: ownerKey(), kind, ref, status }).catch(() => toast("Saved here, but your backend didn't get the change. Check your connection."));
}

/* ---------- operator tab: Publish & app ---------- */
function opData(){
  const url = backendUrl(), connected = isOwnerDevice();
  const json = JSON.stringify({ settings: { ...S.settings, pin: undefined }, categories: S.categories, products: S.products }, null, 2);
  const step = (done, t, body) => `<li class="ostep ${done ? "done" : ""}"><b>${t}</b><span class="muted">${body}</span></li>`;
  return `<div class="stack" style="gap:18px">
    <div class="panel stack"><div class="row" style="justify-content:space-between"><h3>Owner control</h3><span class="pill ${connected ? "paid" : "pending"}">${connected ? "This device is the owner" : "Not connected"}</span></div>
      <ol class="osteps">
        ${step(!!url, "1. Owner backend", url ? `Connected to <span class="mono" style="word-break:break-all">${esc(url.slice(0, 60))}…</span>` : "Set it up once in your Google account (README → Owner backend), then paste its URL in Settings → Owner backend URL.")}
        ${step(connected, "2. This device", connected ? "Connected with your owner key." : "Paste the owner key that the setup printed. It stays on this device only.")}
        ${step(connected && !S.custom, "3. Live catalog", S.catalogVersion ? `Version ${S.catalogVersion}, published ${esc(new Date(S.catalogUpdated).toLocaleString("en-GB"))}.` : "Not published yet. Visitors see the catalog built into the app.")}
      </ol>
      ${url && !connected ? `<form class="row" data-form="ownerkey" style="align-items:end"><label class="f" style="flex:1;min-width:220px">Owner key<input type="password" id="ownerKeyIn" name="key" required autocomplete="off"></label><button class="btn btn-gold" type="submit" ${ownerBusy === "connect" ? "disabled" : ""}>${ownerBusy === "connect" ? "Checking…" : "Connect this device"}</button></form>` : ""}
      ${connected ? `<div class="row">
        <button class="btn btn-gold" data-act="publish" ${ownerBusy === "publish" ? "disabled" : ""}>${ownerBusy === "publish" ? "Publishing…" : S.custom ? "Publish my changes to the app" : "Publish again"}</button>
        <button class="btn btn-line" data-act="syncinbox" ${ownerBusy === "sync" ? "disabled" : ""}>${ownerBusy === "sync" ? "Syncing…" : "Sync inbox now"}</button>
        <button class="btn btn-danger" data-act="disconnect">Disconnect this device</button></div>
        ${S.custom ? `<div class="notice">You have changes on this device that visitors can't see yet. Press <b>Publish my changes</b> to make them live.</div>` : ""}
        ${inboxSyncedAt ? `<p class="muted" style="font-size:.85rem">Inbox last synced ${inboxSyncedAt.toLocaleTimeString("en-GB")}.</p>` : ""}` : ""}
    </div>
    <div class="panel stack"><h3>Install the app</h3>
      <p class="muted">${isStandalone() ? "You're using the installed app." : "Install the market on this device so it opens like any other app, full screen, from your home screen."}</p>
      ${isStandalone() ? "" : `<div class="row">${installButton("btn-gold")}</div>`}
      <ul class="checks" style="font-size:.9rem"><li><b>Android:</b> Chrome menu ⋮ → Install app (or Add to Home screen).</li><li><b>iPhone and iPad:</b> open in Safari → Share → Add to Home Screen.</li><li><b>Windows, Mac, Chromebook:</b> Chrome or Edge → the install icon at the right of the address bar.</li></ul></div>
    <div class="panel stack"><h3>Backup and restore</h3>
      <p class="muted">Keep a copy of your catalog, or move it between devices without the backend.</p>
      <textarea id="exportBox" readonly style="min-height:140px;font-family:var(--f-mono);font-size:.78rem">${esc(json)}</textarea>
      <div class="row"><button class="btn btn-line" data-act="copyexport">Copy catalog</button></div>
      <textarea id="importBox" placeholder="Paste a catalog here to restore it" style="font-family:var(--f-mono);font-size:.78rem"></textarea>
      <div class="row"><button class="btn btn-line" data-act="import">Restore catalog</button><button class="btn btn-danger" data-act="reset">Reset to starter catalog</button></div></div>
  </div>`;
}

/* ---------- install ---------- */
const isStandalone = () => { try { return matchMedia("(display-mode: standalone)").matches || navigator.standalone === true; } catch(e) { return false; } };
const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
function installButton(cls = "btn-line"){ return isStandalone() ? "" : `<button class="btn ${cls}" data-act="install">Install app</button>`; }
async function installApp(){
  if (installEvt) { installEvt.prompt(); try { await installEvt.userChoice; } catch(e) {} installEvt = null; render(); return; }
  moreOpen = true; renderMore("install");
}
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); installEvt = e; updateInstallChrome(); });
window.addEventListener("appinstalled", () => { installEvt = null; toast("Installed. Find it on your home screen."); updateInstallChrome(); });
function updateInstallChrome(){ const b = $("#hdrInstall"); if (b) b.hidden = isStandalone() || !installEvt; }

/* ---------- phone "More" sheet ---------- */
function renderMore(focus){
  const el = $("#moreSheet"); if (!el) return;
  el.hidden = !moreOpen; document.body.classList.toggle("sheet-open", moreOpen);
  if (!moreOpen) return;
  const how = isIOS() ? "In Safari, tap the Share button, then <b>Add to Home Screen</b>." : installEvt ? "Tap <b>Install</b> below." : "Open the browser menu ⋮ and choose <b>Install app</b> or <b>Add to Home screen</b>.";
  el.querySelector(".sheet-body").innerHTML = `
    <a href="#lessons" data-act="closemore">Free video lessons</a><a href="#free-mock" data-act="closemore">Free Step 1 mock</a><a href="#get-involved" data-act="closemore">Get involved</a><a href="#partners" data-act="closemore">Sell with us</a>
    <a href="#search" data-act="closemore">Search</a><a href="#about" data-act="closemore">About and refunds</a><a href="#operator" data-act="closemore">Owner console</a>
    ${isStandalone() ? "" : `<div class="sheet-install ${focus === "install" ? "hl" : ""}"><b>Install the app</b><p class="muted">${how}</p>${installEvt ? `<button class="btn btn-gold" data-act="install">Install</button>` : ""}</div>`}`;
}

/* ---------- offline support ---------- */
(function registerSW(){
  try {
    const ok = "serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost") && !/claude\.ai|claudeusercontent|anthropic/.test(location.hostname);
    if (ok) window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  } catch(e) {}
})();

/* ---------- start-up: last published catalog, then check for a newer one ---------- */
(function bootCatalog(){
  const c = cachedCatalog();
  if (c && !S.custom && (c.version || 0) > (S.catalogVersion || 0)) applyCatalog(c);
})();
