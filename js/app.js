/* State, helpers, components, shop views, operator console and the AI assistant.
   Part of Theo Bampoe Market. Scripts load in this order: config.js, catalog.js, app.js, trends.js, mock.js, main.js.
   They share one global scope, so names defined in an earlier file can be used in a later one. */
/* helpers */
const subsOf = c => (c && c.subs) || [];
const subName = sid => { for (const c of S.categories) { const s = subsOf(c).find(x => x[0] === sid); if (s) return s[1]; } return ""; };
const subCat = sid => S.categories.find(c => subsOf(c).some(x => x[0] === sid));
const inSub = (p, sid) => (p.subs || []).includes(sid);
const availFirst = (a, b) => (a.status === "soon") - (b.status === "soon") || (b.featured?1:0) - (a.featured?1:0);
function topicBoard(c){
  const subs = subsOf(c);
  if (!subs.length) return "";
  const all = visibleProducts().filter(p => inCat(p, c.id));
  return `<section class="wrap section" style="padding-top:26px;padding-bottom:0"><div class="sec-head"><div><p class="eyebrow">Browse by topic</p><h2 style="margin-top:6px;font-size:1.5rem">${subs.length} topics in ${esc(c.name)}</h2></div></div>
    <div class="board" style="--c:${c.color}">${subs.map(([sid, sname]) => { const list = all.filter(p => inSub(p, sid)).sort(availFirst); const ready = list.filter(p => p.status !== "soon").length; return `<div class="bcol">
      <a class="bhead" href="#t-${esc(c.id)}-${esc(sid)}"><b>${esc(sname)}</b><span>${list.length} products${ready ? ` · ${ready} ready now` : ""}</span></a>
      <div class="bitems">${list.slice(0, 6).map(p => `<a class="bitem" href="#p-${esc(p.id)}"><span>${esc(p.title.replace((TOPIC_PREFIX[c.id]||"") + sname + ": ", ""))}</span><span class="row" style="gap:6px;flex-wrap:nowrap"><span class="mono">${priceOf(p.price)}</span>${p.status==="soon"?`<span class="tag soon">Soon</span>`:""}</span></a>`).join("") || `<p class="muted" style="font-size:.85rem;padding:8px 2px">No products yet.</p>`}</div>
      <a class="bmore" href="#t-${esc(c.id)}-${esc(sid)}">Open ${esc(sname)} →</a></div>`; }).join("")}</div></section>`;
}
let topicAvail = false;
function viewTopic(rest){
  const c = S.categories.find(x => rest.startsWith(x.id + "-"));
  if (!c) return viewNotFound();
  const sid = rest.slice(c.id.length + 1), s = subsOf(c).find(x => x[0] === sid);
  if (!s) return viewNotFound();
  let list = visibleProducts().filter(p => inSub(p, sid)).sort(availFirst);
  const types = ["All", ...new Set(list.map(p => p.type))];
  if (!types.includes(catType)) catType = "All";
  if (catType !== "All") list = list.filter(p => p.type === catType);
  if (topicAvail) list = list.filter(p => p.status !== "soon");
  return `<section class="banner" style="--c:${c.color}"><div class="wrap"><span class="ic">${icon(c.icon)}</span>
    <div style="flex:1;min-width:0"><div class="crumbs"><a href="#home">Home</a> / <a href="#cat-${esc(c.id)}">${esc(c.name)}</a></div><h1 style="font-size:clamp(1.8rem,4.2vw,2.8rem)">${esc(s[1])}</h1><p>${esc(c.name)} · ${list.length} products</p></div></div></section>
  <section class="wrap section" style="padding-top:22px">
    <div class="chips" style="margin:0 0 14px">${subsOf(c).map(([x, n]) => `<a class="chip ${x===sid?"on":""}" href="#t-${esc(c.id)}-${esc(x)}">${esc(n)}</a>`).join("")}</div>
    <div class="toolbar"><div class="chips" style="margin:0">${types.map(t => `<button class="chip ${t===catType?"on":""}" data-act="type" data-v="${esc(t)}">${esc(t)}</button>`).join("")}</div>
      <label class="row" style="gap:8px;font-weight:600;font-size:.9rem"><input type="checkbox" id="topicAvail" ${topicAvail?"checked":""} style="width:18px;height:18px"> Available now only</label></div>
    <div class="grid">${list.map(card).join("") || emptyState("Products are on the way", "New products for this topic are being prepared. Ask the assistant to tell you when they arrive.", `<a class="btn btn-line" href="#cat-${esc(c.id)}">Back to ${esc(c.name)}</a>`)}</div>
  </section>`;
}



/* =================== STATE =================== */
const KEY = "tbm_store_v3";
const S = load();
let opUnlocked = false, opTab = "overview", editProductId = null, editCatId = null;
let searchQ = "", catType = "All", catSort = "featured", payMethod = "bank", lastRoute = null;

function load(){
  let d = {};
  try { d = JSON.parse(localStorage.getItem(KEY)) || {}; } catch(e) {}
  if (!d.orders) { try { const old = JSON.parse(localStorage.getItem("tbm_store_v2") || localStorage.getItem("tbm_store_v1")) || {}; d = { orders: old.orders, partners: old.partners, enquiries: old.enquiries, stats: old.stats, learn: old.learn, cart: old.cart, settings: old.settings ? { ...old.settings } : undefined }; if (old.custom && old.settings) { d.custom = true; d.settings = old.settings; } } catch(e) {} }
  const base = SAVED_CATALOG || {};
  const own = d.custom ? d : {};
  const pin = (d.settings && d.settings.pin) || (base.settings && base.settings.pin) || DEFAULT_SETTINGS.pin;
  return {
    custom: !!d.custom,
    settings: Object.assign({}, DEFAULT_SETTINGS, base.settings || {}, own.settings || {}, {pin}),
    categories: own.categories || base.categories || DEFAULT_CATEGORIES,
    products: own.products || base.products || DEFAULT_PRODUCTS,
    orders: d.orders || [],
    partners: d.partners || [],
    enquiries: d.enquiries || [],
    stats: d.stats || {},
    leads: d.leads || [],
    learn: d.learn || { done:{}, focus:"" },
    cart: d.cart || []
  };
}
function save(catalogChanged){
  if (catalogChanged) S.custom = true;
  const out = { orders:S.orders, partners:S.partners, enquiries:S.enquiries, leads:S.leads, stats:S.stats, learn:S.learn, cart:S.cart, settings:{pin:S.settings.pin} };
  if (S.custom) Object.assign(out, { custom:true, settings:S.settings, categories:S.categories, products:S.products });
  try { localStorage.setItem(KEY, JSON.stringify(out)); } catch(e) {}
  updateChrome();
}

/* =================== HELPERS =================== */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const money = n => `${S.settings.currency} ${Number(n||0).toLocaleString("en-GH",{maximumFractionDigits:2})}`;
const priceOf = n => Number(n) === 0 ? "Free" : money(n);
const inCat = (p, id) => p.cat === id || (p.also || []).includes(id);
const IMPACT_FORM = { mentorship:["mentor","Apply for mentorship"], research:["research","Register research interest"], health:["health","Propose a health partnership"], sponsorship:["sponsored","Apply to be sponsored"], philanthropy:["give","Suggest a cause"] };
const cat = id => S.categories.find(c => c.id === id) || {id, name:"Other", short:"Other", icon:"star", color:"#475569", desc:""};
const prod = id => S.products.find(p => p.id === id);
const icon = n => ICONS[n] || ICONS.star;
const slug = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,40) || ("item-" + Date.now().toString(36));
const visibleProducts = () => S.products.filter(p => p.status !== "hidden");
const includes = p => (p.includes && p.includes.length ? p.includes : (TYPE_INCLUDES[p.type] || ["Instant digital delivery"]));
function makeRef(prefix){ return prefix + "-" + Date.now().toString(36).toUpperCase().slice(-6) + Math.floor(Math.random()*36).toString(36).toUpperCase(); }
function toast(msg){ const t = $("#toast"); t.textContent = msg; t.hidden = false; clearTimeout(toast._t); toast._t = setTimeout(() => t.hidden = true, 2600); }
function copy(text){
  const ok = () => toast("Copied: " + text);
  try { navigator.clipboard.writeText(text).then(ok, () => fallbackCopy(text)); } catch(e) { fallbackCopy(text); }
}
function fallbackCopy(text){
  const ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select();
  try { document.execCommand("copy"); toast("Copied: " + text); } catch(e) { toast("Select and copy: " + text); }
  ta.remove();
}
async function sendToEndpoint(kind, data){
  submitRecord(kind, data);
  if (!S.settings.formEndpoint) return;
  try {
    await fetch(S.settings.formEndpoint, { method:"POST", headers:{ "Content-Type":"application/json", "Accept":"application/json" }, body: JSON.stringify({ kind, store:S.settings.storeName, ...data }) });
  } catch(e) { /* the order is still saved on this device */ }
}

/* =================== COMPONENTS =================== */
function cover(p, big=false){
  const c = cat(p.cat);
  return `<a class="cover ${big?"big":""}" href="#p-${esc(p.id)}" style="--c:${c.color}" aria-label="${esc(p.title)}">
    <span class="cover-type">${esc(p.type)}</span>${icon(c.icon)}<span class="cover-title">${esc(p.title)}</span></a>`;
}
function card(p){
  const c = cat(p.cat);
  const soon = p.status === "soon";
  return `<article class="card">${cover(p)}
    <div class="card-body">
      <div class="row" style="justify-content:space-between"><span class="cat-label" style="--c:${c.color}">${esc(c.short)}</span>
        ${p.partner ? `<span class="tag partner">Partner</span>` : soon ? `<span class="tag soon">Coming soon</span>` : `<span class="tag">${esc(p.type)}</span>`}</div>
      <h3><a href="#p-${esc(p.id)}">${esc(p.title)}</a></h3>
      <p>${esc(p.short)}</p>
      <div class="card-foot"><span class="price">${priceOf(p.price)}</span>
        ${soon ? `<a class="btn btn-line btn-sm" href="#p-${esc(p.id)}">Details</a>` : `<button class="btn btn-gold btn-sm" data-act="add" data-id="${esc(p.id)}">${actionLabel(p)}</button>`}</div>
    </div></article>`;
}
function actionLabel(p){ return {Donation:"Give",Sponsorship:"Sponsor","Corporate Sponsorship":"Sponsor",Partnership:"Partner",Mentorship:"Book","Coaching Session":"Book",Service:"Book",Workshop:"Book",Program:"Join"}[p.type] || (Number(p.price)===0 ? "Get it free" : "Add to cart"); }
function catTile(c){
  const n = visibleProducts().filter(p => inCat(p, c.id)).length;
  return `<a class="cat-tile" href="#cat-${esc(c.id)}" style="--c:${c.color}">
    <span class="ic">${icon(c.icon)}</span><h3>${esc(c.name)}</h3><p>${esc(c.desc)}</p>
    <span class="count">${n} product${n===1?"":"s"} →</span></a>`;
}
function emptyState(title, body, cta=""){ return `<div class="empty"><h3>${title}</h3><p class="muted">${body}</p>${cta}</div>`; }

/* =================== VIEWS =================== */
function viewHome(){
  const s = S.settings;
  const featured = visibleProducts().filter(p => p.featured).slice(0,8);
  return `
  <section class="wrap hero"><div class="hero-grid">
    <div>
      <p class="eyebrow">${esc(s.owner)}'s digital marketplace</p>
      <h1 style="margin-top:10px">Everything you need to learn, grow and pray, in one market.</h1>
      <p class="lead">${esc(s.tagline)} Pick an area of life, choose a product, pay by bank transfer or mobile money, and receive your download ${esc(s.deliveryTime)}.</p>
      <form class="searchbar" data-form="search" role="search"><input type="text" id="heroSearch" name="q" placeholder="Search books, courses, apps, question banks…" aria-label="Search products"><button class="btn btn-gold" type="submit">Search</button></form>
      <div class="chips">${S.categories.slice(0,6).map(c => `<a class="chip" href="#cat-${esc(c.id)}" style="--c:${c.color}"><span class="dot"></span>${esc(c.short)}</a>`).join("")}<a class="chip" href="#free-mock" style="--c:#DC2626"><span class="dot"></span>Free Step 1 mock</a><a class="chip" href="#trending" style="--c:#C2410C"><span class="dot"></span>Trending</a><a class="chip" href="#get-involved" style="--c:#7E22CE"><span class="dot"></span>Get involved</a><a class="chip" href="#categories">All areas</a></div>
    </div>
    <div class="mosaic" aria-label="Areas of life">${S.categories.slice(0,16).map(c => `<a href="#cat-${esc(c.id)}" style="--c:${c.color}" title="${esc(c.name)}">${icon(c.icon)}<span>${esc(c.short)}</span></a>`).join("")}</div>
  </div></section>

  <section class="wrap section" style="padding-top:12px">
    <div class="sec-head"><div><p class="eyebrow">Shop by area of life</p><h2 style="margin-top:6px">Choose where you want to grow</h2></div><a class="btn btn-line" href="#categories">See all ${S.categories.length} areas</a></div>
    <div class="cat-grid">${S.categories.filter(c => c.group !== "impact").map(catTile).join("")}</div>
  </section>

  <section class="wrap section">
    <div class="sec-head"><div><p class="eyebrow">Make an impact</p><h2 style="margin-top:6px">Mentorship, research, giving and partnerships</h2><p class="muted" style="margin-top:8px;max-width:62ch">Get mentored, join research, give to a cause, sponsor someone's future or partner with us on a health project.</p></div><a class="btn btn-ink" href="#get-involved">Get involved</a></div>
    <div class="cat-grid">${S.categories.filter(c => c.group === "impact").map(catTile).join("")}</div>
  </section>

  <section class="wrap section" style="padding-block:8px">
    <div class="cta-band" style="background:#DC2626;color:#fff"><div><p class="eyebrow" style="color:#fff;opacity:.85">Free for medical students and doctors</p><h2 style="margin-top:8px">Take the free USMLE Step 1 mock</h2><p style="opacity:.9">20 questions across 12 subjects, about 25 minutes. See your score by subject and every explanation.</p></div><div class="row" style="justify-content:flex-end"><a class="btn btn-gold" href="#free-mock">Start the free mock</a></div></div>
  </section>

  <section class="wrap section">
    <div class="sec-head"><div><p class="eyebrow">Featured</p><h2 style="margin-top:6px">Popular right now</h2></div><a class="btn btn-line" href="#trending">See what's trending</a></div>
    <div class="grid">${featured.map(card).join("") || emptyState("No featured products yet","Mark products as featured in the Operator console.")}</div>
  </section>

  <section class="wrap section">
    <div class="sec-head"><div><p class="eyebrow">How buying works</p><h2 style="margin-top:6px">Three steps to your download</h2></div></div>
    <div class="steps">
      <div class="step"><span class="n">1</span><h3>Choose your products</h3><p class="muted">Browse an area of life and add books, courses, apps or guides to your cart.</p></div>
      <div class="step"><span class="n">2</span><h3>Pay by transfer</h3><p class="muted">Pay to the bank or mobile money account shown at checkout, using your order reference.</p></div>
      <div class="step"><span class="n">3</span><h3>Receive your files</h3><p class="muted">Once payment is confirmed, your download links arrive by email or WhatsApp ${esc(s.deliveryTime)}.</p></div>
    </div>
  </section>

  <section class="wrap section">
    <div class="cta-band">
      <div><p class="eyebrow" style="color:var(--gold)">For creators and businesses</p><h2 style="margin-top:8px">Sell your digital products on this marketplace</h2>
      <p>Register as a partner, pay a one-time listing fee, and reach students, professionals and believers across every category. A small commission applies only when your product sells.</p></div>
      <div class="row" style="justify-content:flex-end"><a class="btn btn-gold" href="#partners">Become a partner</a><button class="btn btn-line" style="color:var(--ink)" data-act="ai-open" data-q="How do partners sell here?">Ask AI about it</button></div>
    </div>
  </section>`;
}

function viewCategories(){
  return `<section class="wrap section"><div class="sec-head"><div><p class="eyebrow">All areas of life</p><h1 style="font-size:clamp(1.8rem,4vw,2.6rem);margin-top:6px">Shop every category</h1></div></div>
  <h2 style="margin:6px 0 14px;font-size:1.3rem">Learn and grow</h2><div class="cat-grid">${S.categories.filter(c => c.group !== "impact").map(catTile).join("")}</div>
  <h2 style="margin:34px 0 14px;font-size:1.3rem">Make an impact</h2><div class="cat-grid">${S.categories.filter(c => c.group === "impact").map(catTile).join("")}</div></section>`;
}

function viewCategory(id){
  const c = S.categories.find(x => x.id === id);
  if (!c) return viewNotFound();
  let list = visibleProducts().filter(p => inCat(p, id));
  const types = ["All", ...new Set(list.map(p => p.type))];
  if (!types.includes(catType)) catType = "All";
  if (catType !== "All") list = list.filter(p => p.type === catType);
  list = sortList(list, catSort);
  return `<section class="banner" style="--c:${c.color}"><div class="wrap">
    <span class="ic">${icon(c.icon)}</span>
    <div style="flex:1;min-width:0"><div class="crumbs"><a href="#home">Home</a> / <a href="#categories">Categories</a></div><h1 style="font-size:clamp(1.9rem,4.5vw,3rem)">${esc(c.name)}</h1><p>${esc(c.desc)}</p></div>
  </div></section>
  ${id === "usmle1" ? `<div class="wrap" style="padding-top:22px"><div class="notice row" style="justify-content:space-between"><span><b>New here?</b> Take the free 20-question Step 1 mock and see your weakest subjects.</span><a class="btn btn-gold btn-sm" href="#free-mock">Start the free mock</a></div></div>` : ""}
  ${topicBoard(c)}
  <section class="wrap section" style="padding-top:26px">
    ${subsOf(c).length ? `<h2 style="font-size:1.5rem;margin-bottom:14px">All ${list.length} products</h2>` : ""}
    <div class="toolbar">
      <div class="chips" style="margin:0">${types.map(t => `<button class="chip ${t===catType?"on":""}" data-act="type" data-v="${esc(t)}">${esc(t)}</button>`).join("")}</div>
      <label class="row" style="gap:8px;font-weight:600;font-size:.9rem">Sort
        <select id="catSort" style="width:auto">${[["featured","Featured first"],["low","Price: low to high"],["high","Price: high to low"],["az","Name A–Z"]].map(([v,l]) => `<option value="${v}" ${v===catSort?"selected":""}>${l}</option>`).join("")}</select></label>
    </div>
    <div class="grid">${list.map(card).join("") || emptyState("Products are on the way", "New products for this area are being prepared. Ask the assistant to tell you when they arrive, or browse another area.", `<a class="btn btn-line" href="#categories">Browse other areas</a>`)}</div>
    ${id === "partners" ? `<div class="notice" style="margin-top:22px">Want your product here? <a href="#partners"><b>Register as a partner</b></a>.</div>` : ""}
    ${IMPACT_FORM[id] ? `<div class="cta-band" style="margin-top:26px;--c:${c.color}"><div><h2 style="font-size:1.5rem">Not sure which option fits?</h2><p>Tell us what you have in mind and we'll reply on WhatsApp or email within three working days.</p></div><div class="row" style="justify-content:flex-end"><a class="btn btn-gold" href="#get-involved" data-act="enq" data-v="${IMPACT_FORM[id][0]}">${IMPACT_FORM[id][1]}</a></div></div>` : ""}
  </section>`;
}
function sortList(list, by){
  const l = [...list];
  if (by === "low") l.sort((a,b) => a.price - b.price);
  else if (by === "high") l.sort((a,b) => b.price - a.price);
  else if (by === "az") l.sort((a,b) => a.title.localeCompare(b.title));
  else l.sort((a,b) => (b.featured?1:0) - (a.featured?1:0));
  return l;
}

function viewProduct(id){
  const p = prod(id);
  if (!p || p.status === "hidden") return viewNotFound();
  const c = cat(p.cat);
  const inCart = S.cart.includes(p.id);
  const related = visibleProducts().filter(x => x.id !== p.id && ((p.subs||[]).some(sid => inSub(x, sid)) || x.cat === p.cat)).sort((a, b) => ((b.subs||[]).some(sid => inSub(p, sid)) - (a.subs||[]).some(sid => inSub(p, sid))) || availFirst(a, b)).slice(0,4);
  const soon = p.status === "soon";
  return `<div class="wrap pgrid">
    <div class="stack" style="gap:14px">${cover(p, true)}${p.videoUrl ? `<div><p class="eyebrow" style="margin-bottom:6px">Watch a preview</p>${videoPlayer(p.videoUrl, p.title)}</div>` : ""}${opUnlocked ? `<button class="btn btn-line btn-sm" data-act="pquick" data-id="${esc(p.id)}">Edit this product</button>` : ""}</div>
    <div class="pinfo">
      <div class="crumbs muted"><a href="#home">Home</a> / <a href="#cat-${esc(c.id)}">${esc(c.name)}</a></div>
      <div class="row"><span class="cat-label" style="--c:${c.color}">${esc(c.name)}</span><span class="tag">${esc(p.type)}</span>${p.partner?`<span class="tag partner">Sold by ${esc(p.partner)}</span>`:""}${soon?`<span class="tag soon">Coming soon</span>`:""}</div>
      <h1 style="font-size:clamp(1.8rem,4vw,2.6rem)">${esc(p.title)}</h1>
      ${(p.subs||[]).length ? `<div class="chips" style="margin:0">${p.subs.map(sid => { const sc = subCat(sid); return sc ? `<a class="chip" href="#t-${esc(sc.id)}-${esc(sid)}" style="--c:${sc.color}"><span class="dot"></span>${esc(subName(sid))}</a>` : ""; }).join("")}</div>` : ""}
      <p style="font-size:1.08rem" class="muted">${esc(p.long || p.short)}</p>
      <div class="price" style="font-size:2rem">${priceOf(p.price)}</div>
      ${p.source ? `<p class="muted" style="font-size:.9rem">Built from ${esc(S.settings.owner)}'s own <b>${esc(p.source.replace(/\.pdf$/,"").replace(/-/g," "))}</b>.</p>` : ""}
      <div class="row">
        ${soon ? `<button class="btn btn-gold" data-act="ai-open" data-q="When will ${esc(p.title)} be available?">Ask when it's available</button>` :
          inCart ? `<a class="btn btn-ink" href="#cart">In your cart · View cart</a>` :
          `<button class="btn btn-gold" data-act="add" data-id="${esc(p.id)}">${actionLabel(p)}</button><button class="btn btn-ink" data-act="buy" data-id="${esc(p.id)}">${Number(p.price)===0?"Claim now":"Pay now"}</button>`}
        <button class="btn btn-line" data-act="ai-open" data-q="Tell me about ${esc(p.title)}">Ask AI</button>
      </div>
      <div class="panel stack"><h3>What you get</h3><ul class="checks">${includes(p).map(i => `<li>${esc(i)}</li>`).join("")}</ul></div>
      <dl class="meta-list"><dt>Format</dt><dd>${esc(p.type)}</dd><dt>Delivery</dt><dd>${["App","eBook","PDF Guide","Question Bank","Planner","Template","Audio","Sheet Music","Video Course","Slides","Document","Design Pack","Bundle"].includes(p.type) ? "Digital, "+esc(S.settings.deliveryTime) : "We contact you to schedule, "+esc(S.settings.deliveryTime)}</dd><dt>Payment</dt><dd>Bank transfer${S.settings.momoNumber?" or mobile money":""}${S.settings.paystackLink?" or card (Paystack)":""}</dd><dt>Product code</dt><dd class="mono">${esc(p.id)}</dd></dl>
    </div>
  </div>
  ${related.length ? `<section class="wrap section" style="padding-top:8px"><div class="sec-head"><h2>More in ${esc(c.name)}</h2><a class="btn btn-line" href="#cat-${esc(c.id)}">View all</a></div><div class="grid">${related.map(card).join("")}</div></section>` : ""}`;
}

function viewCart(){
  const items = S.cart.map(prod).filter(Boolean);
  if (!items.length) return `<section class="wrap section">${emptyState("Your cart is empty","Pick an area of life and add the products you want.", `<a class="btn btn-gold" href="#categories">Start shopping</a>`)}</section>`;
  const total = items.reduce((a,p) => a + Number(p.price), 0);
  return `<div class="wrap two">
    <section><h1 style="font-size:2rem">Your cart</h1><p class="muted" style="margin-top:6px">${items.length} digital product${items.length===1?"":"s"}</p>
      <div>${items.map(p => { const c = cat(p.cat); return `<div class="line-item"><span class="sw" style="--c:${c.color}">${icon(c.icon)}</span>
        <div style="min-width:0"><a href="#p-${esc(p.id)}" style="font-weight:700;text-decoration:none">${esc(p.title)}</a><div class="muted" style="font-size:.85rem">${esc(c.name)} · ${esc(p.type)}</div><button class="btn btn-sm btn-danger" style="margin-top:6px" data-act="remove" data-id="${esc(p.id)}">Remove</button></div>
        <span class="price" style="font-size:1.05rem">${priceOf(p.price)}</span></div>`; }).join("")}</div>
    </section>
    <aside class="panel stack"><h3>Order summary</h3>
      ${items.map(p => `<div class="row" style="justify-content:space-between;font-size:.9rem"><span style="min-width:0;flex:1">${esc(p.title)}</span><span class="mono">${priceOf(p.price)}</span></div>`).join("")}
      <div class="totals" style="border-top:1px solid var(--line)"><span>Total</span><span>${money(total)}</span></div>
      <a class="btn btn-gold" href="#checkout">Go to checkout</a><a class="btn btn-line" href="#categories">Keep shopping</a>
    </aside></div>`;
}

function payDetails(ref, total){
  const s = S.settings;
  const r = (label, val) => `<div class="payrow"><span class="muted">${label}</span><span class="row" style="gap:8px"><b>${esc(val)}</b><button type="button" class="btn btn-line btn-sm" data-act="copy" data-v="${esc(val)}">Copy</button></span></div>`;
  if (payMethod === "momo") return `<div class="paybox">${r("Network", s.momoNetwork)}${r("Number", s.momoNumber)}${r("Name", s.momoName)}${r("Amount", money(total))}${r("Reference", ref)}</div>`;
  if (payMethod === "card") return `<div class="paybox"><p>Pay securely by card or mobile money through Paystack. Use your order reference <b class="mono">${esc(ref)}</b> in the note field.</p><a class="btn btn-ink" href="${esc(s.paystackLink)}" target="_blank" rel="noopener">Open Paystack payment page</a></div>`;
  return `<div class="paybox">${r("Bank", s.bankName)}${r("Account name", s.accountName)}${r("Account number", s.accountNumber)}${r("Branch", s.branch)}${r("Amount", money(total))}${r("Reference", ref)}</div>`;
}

let pendingRef = null;
function viewCheckout(){
  const items = S.cart.map(prod).filter(Boolean);
  if (!items.length) return viewCart();
  const total = items.reduce((a,p) => a + Number(p.price), 0);
  if (!pendingRef) pendingRef = makeRef("TBM");
  const s = S.settings;
  const methods = [["bank","Bank transfer"], ...(s.momoNumber ? [["momo","Mobile money"]] : []), ...(s.paystackLink ? [["card","Card (Paystack)"]] : [])];
  if (!methods.find(m => m[0] === payMethod)) payMethod = "bank";
  return `<form class="wrap two" data-form="checkout">
    <section class="stack" style="gap:20px">
      <div><h1 style="font-size:2rem">Checkout</h1><p class="muted" style="margin-top:6px">Your order reference is <b class="mono">${esc(pendingRef)}</b>. Include it in your payment note.</p></div>
      <div class="panel stack"><h3>1. Your details</h3>
        <div class="form-grid">
          <label class="f">Full name<input type="text" id="coName" name="name" required autocomplete="name"></label>
          <label class="f">Email<input type="email" id="coEmail" name="email" required autocomplete="email"></label>
          <label class="f">WhatsApp / phone<input type="tel" id="coPhone" name="phone" required autocomplete="tel"></label>
          <label class="f">Deliver files by<select id="coDeliver" name="deliver"><option>Email</option><option>WhatsApp</option><option>Both</option></select></label>
        </div></div>
      ${total > 0 ? `<div class="panel stack"><h3>2. Make payment</h3>
        <div class="tabs">${methods.map(([v,l]) => `<button type="button" class="tab ${v===payMethod?"on":""}" data-act="method" data-v="${v}">${l}</button>`).join("")}</div>
        ${payDetails(pendingRef, total)}
      </div>` : ""}
      <div class="panel stack"><h3>${total > 0 ? "3. Confirm your payment" : "2. Confirm"}</h3>
        ${total > 0 ? `<label class="f">Transaction ID or sender name<small>Shown on your bank or mobile money receipt. This helps us match your payment quickly.</small><input type="text" id="coTx" name="tx" required></label>` : `<p class="muted">Everything in your cart is free, so no payment is needed.</p>`}
        <label class="f">Note (optional)<textarea id="coNote" name="note" placeholder="Anything we should know"></textarea></label>
        <button class="btn btn-gold" type="submit">${total > 0 ? "I have paid · Submit order" : "Submit"}</button>
      </div>
    </section>
    <aside class="panel stack" style="position:sticky;top:90px"><h3>Order ${esc(pendingRef)}</h3>
      ${items.map(p => `<div class="row" style="justify-content:space-between;font-size:.9rem"><span style="min-width:0;flex:1">${esc(p.title)}</span><span class="mono">${priceOf(p.price)}</span></div>`).join("")}
      <div class="totals" style="border-top:1px solid var(--line)"><span>Total to pay</span><span>${money(total)}</span></div>
      <p class="muted" style="font-size:.85rem">Files are delivered ${esc(s.deliveryTime)}. Questions? WhatsApp ${esc(s.whatsapp)}.</p>
    </aside></form>`;
}

function viewOrder(ref){
  const o = S.orders.find(x => x.ref === ref);
  if (!o) return `<section class="wrap section">${emptyState("Order not found","This order may have been placed on another device. Keep your reference and contact us on WhatsApp.", `<a class="btn btn-line" href="#home">Back to the market</a>`)}</section>`;
  const s = S.settings;
  return `<section class="wrap section" style="max-width:760px"><div class="panel stack" style="gap:16px;padding:28px">
    <span class="pill ${o.status==="Awaiting confirmation"?"pending":"paid"}" style="align-self:flex-start">${esc(o.status)}</span>
    <h1 style="font-size:2rem">Thank you, ${esc(o.name.split(" ")[0])}. Your order is in.</h1>
    <div><p class="muted">Order reference</p><div class="row"><span class="ref">${esc(o.ref)}</span><button class="btn btn-line btn-sm" data-act="copy" data-v="${esc(o.ref)}">Copy</button></div></div>
    <p>We will check your payment of <b>${money(o.total)}</b> and send your download links by <b>${esc(o.deliver)}</b> ${esc(s.deliveryTime)}.</p>
    <div class="notice">To speed things up, send a screenshot of your payment receipt with your reference to WhatsApp <b>${esc(s.whatsapp)}</b> or email <b>${esc(s.email)}</b>.</div>
    <div>${o.items.map(i => `<div class="row" style="justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--line)"><span>${esc(i.title)}</span><span class="mono">${money(i.price)}</span></div>`).join("")}</div>
    <div class="row"><a class="btn btn-gold" href="#categories">Keep shopping</a></div>
  </div></section>`;
}

function viewPartners(){
  const s = S.settings;
  return `<section class="banner" style="--c:#151821"><div class="wrap"><span class="ic">${icon("store")}</span><div style="flex:1;min-width:0"><div class="crumbs"><a href="#home">Home</a></div><h1 style="font-size:clamp(1.9rem,4.5vw,3rem)">Sell with us</h1><p>List your ebooks, courses, apps or templates on ${esc(s.storeName)}. Pay a one-time registration fee for your plan, and a commission only on products that sell.</p></div></div></section>
  <section class="wrap section">
    <div class="tiers">${s.tiers.map((t,i) => `<div class="tier ${i===1?"hl":""}">${i===1?`<span class="ribbon">Most popular</span>`:""}
      <h3>${esc(t.name)}</h3><div><span class="big">${money(t.fee)}</span> <span class="muted">registration</span></div>
      <div><b style="font-size:1.2rem">${esc(t.commission)}%</b> <span class="muted">commission per product sold</span></div>
      <p class="muted">${esc(t.perks)}</p>
      <button class="btn ${i===1?"btn-gold":"btn-line"}" data-act="tier" data-v="${esc(t.id)}" style="margin-top:auto">Choose ${esc(t.name)}</button></div>`).join("")}</div>
  </section>
  <section class="wrap section" style="padding-top:0">
    <div class="steps">
      <div class="step"><span class="n">1</span><h3>Apply</h3><p class="muted">Fill in the form below with your business and product details.</p></div>
      <div class="step"><span class="n">2</span><h3>Pay the registration fee</h3><p class="muted">Pay your plan's fee to the account shown after you apply, with your application reference.</p></div>
      <div class="step"><span class="n">3</span><h3>Go live and earn</h3><p class="muted">After approval your products appear in Partner Picks and their own category. You are paid each sale minus the commission.</p></div>
    </div>
  </section>
  <section class="wrap section" style="padding-top:0" id="apply">
    <form class="panel stack" data-form="partner" style="gap:16px;padding:24px"><h2>Partner application</h2>
      <div class="form-grid">
        <label class="f">Business or brand name<input type="text" id="paBiz" name="biz" required></label>
        <label class="f">Contact person<input type="text" id="paName" name="name" required></label>
        <label class="f">Email<input type="email" id="paEmail" name="email" required></label>
        <label class="f">WhatsApp / phone<input type="tel" id="paPhone" name="phone" required></label>
        <label class="f">Category<select id="paCat" name="cat">${S.categories.map(c => `<option value="${esc(c.id)}">${esc(c.name)}</option>`).join("")}</select></label>
        <label class="f">Plan<select id="paTier" name="tier">${s.tiers.map(t => `<option value="${esc(t.id)}">${esc(t.name)} · ${money(t.fee)} + ${t.commission}%</option>`).join("")}</select></label>
        <label class="f full">Products you want to list<small>Titles, formats and prices</small><textarea id="paProducts" name="products" required></textarea></label>
        <label class="f full">Website or social link (optional)<input type="url" id="paLink" name="link" placeholder="https://"></label>
        <label class="row full" style="font-size:.9rem;gap:8px"><input type="checkbox" id="paAgree" required> I agree that ${esc(s.storeName)} keeps the plan commission on every sale of my products.</label>
      </div>
      <button class="btn btn-gold" type="submit" style="align-self:flex-start">Submit application</button>
    </form>
  </section>`;
}

function viewPartnerDone(ref){
  const a = S.partners.find(x => x.ref === ref);
  if (!a) return viewNotFound();
  const t = S.settings.tiers.find(x => x.id === a.tier) || S.settings.tiers[0];
  const keep = payMethod; payMethod = "bank";
  const html = `<section class="wrap section" style="max-width:760px"><div class="panel stack" style="gap:16px;padding:28px">
    <span class="pill pending" style="align-self:flex-start">Application received</span>
    <h1 style="font-size:2rem">Thanks, ${esc(a.biz)}.</h1>
    <div><p class="muted">Application reference</p><div class="row"><span class="ref">${esc(a.ref)}</span><button class="btn btn-line btn-sm" data-act="copy" data-v="${esc(a.ref)}">Copy</button></div></div>
    <p>To complete registration on the <b>${esc(t.name)}</b> plan, pay the <b>${money(t.fee)}</b> registration fee to this account, using your reference.</p>
    ${payDetails(a.ref, t.fee)}
    <div class="notice">After payment, send your receipt and product files to WhatsApp <b>${esc(S.settings.whatsapp)}</b>. Your listing goes live once approved.</div>
  </div></section>`;
  payMethod = keep; return html;
}

function viewSearch(){
  const q = searchQ.trim();
  const res = q ? searchProducts(q) : [];
  return `<section class="wrap section">
    <form class="searchbar" data-form="search" role="search" style="max-width:none"><input type="text" id="pageSearch" name="q" value="${esc(q)}" placeholder="Search products" aria-label="Search products"><button class="btn btn-gold" type="submit">Search</button></form>
    <h2 style="margin:24px 0 16px">${q ? `${res.length} result${res.length===1?"":"s"} for “${esc(q)}”` : "Search the marketplace"}</h2>
    <div class="grid">${res.map(card).join("")}</div>
    ${q && !res.length ? emptyState("No matches", "Try a shorter word, or ask the assistant to help you find something.", `<button class="btn btn-ink" data-act="ai-open" data-q="${esc(q)}">Ask AI</button>`) : ""}
  </section>`;
}
function searchProducts(q){
  const words = q.toLowerCase().split(/\s+/).filter(w => w.length > 1);
  return visibleProducts().map(p => {
    const c = cat(p.cat);
    const hay = `${p.title} ${p.short} ${p.type} ${c.name} ${c.keys||""} ${p.partner} ${(p.also||[]).map(x => cat(x).name).join(" ")} ${(p.subs||[]).map(subName).join(" ")}`.toLowerCase();
    let score = 0; words.forEach(w => { if (hay.includes(w)) score += p.title.toLowerCase().includes(w) ? 3 : 1; });
    return {p, score};
  }).filter(x => x.score > 0).sort((a,b) => b.score - a.score).map(x => x.p);
}

function viewAbout(){
  const s = S.settings;
  return `<section class="wrap section" style="max-width:860px"><div class="stack" style="gap:18px">
    <p class="eyebrow">About the market</p><h1 style="font-size:clamp(1.9rem,4.5vw,2.8rem)">One person's life work, shared as tools for yours.</h1>
    <p style="font-size:1.08rem">${esc(s.storeName)} is run by ${esc(s.owner)}: medical doctor, law student, pianist, writer and content creator. Most products here are built from the study apps, guides and tools he made for his own journey, from preparing for USMLE and the GRE to leading worship at the piano and building a daily prayer life. The market also runs mentorship, research opportunities, giving, sponsorship and health project partnerships.</p>
    <p class="muted">Partners who meet our standards can also sell here, so you will find trusted resources from other creators in Partner Picks.</p>
    <div class="panel"><dl class="meta-list"><dt>WhatsApp</dt><dd>${esc(s.whatsapp)}</dd><dt>Email</dt><dd>${esc(s.email)}</dd><dt>Payments</dt><dd>${esc(s.bankName)}${s.momoNumber?`, ${esc(s.momoNetwork)}`:""}</dd><dt>Delivery</dt><dd>Digital, ${esc(s.deliveryTime)}</dd><dt>Refunds</dt><dd>If a file is faulty or not delivered, contact us within 7 days for a replacement or refund.</dd></dl></div>
  </div></section>`;
}
let enqKind = "mentor";
const ENQ_KINDS = [["mentor","Mentorship","mentorship"],["research","Research collaboration","research"],["health","Health project partnership","health"],["sponsored","Apply to be sponsored","sponsorship"],["sponsor","Become a sponsor","sponsorship"],["give","Giving or a cause to support","philanthropy"],["other","Something else",""]];
function viewInvolved(){
  const k = ENQ_KINDS.find(x => x[0] === enqKind) || ENQ_KINDS[0];
  const help = { mentor:"Tell us your field, your goal and the kind of help you want.", research:"Tell us your background, the topic you're interested in and the time you can give.", health:"Tell us about your facility or organisation and the project you have in mind.", sponsored:"Tell us who you are, what you're working toward and what support would make the difference.", sponsor:"Tell us whom or what you'd like to sponsor and roughly how much.", give:"Tell us about the cause or how you'd like your gift used.", other:"Tell us what you have in mind." }[k[0]];
  return `<section class="banner" style="--c:#7E22CE"><div class="wrap"><span class="ic">${icon("mentor")}</span><div style="flex:1;min-width:0"><div class="crumbs"><a href="#home">Home</a></div><h1 style="font-size:clamp(1.9rem,4.5vw,3rem)">Get involved</h1><p>Apply for mentorship, join research, propose a health partnership, ask for sponsorship or find a cause to support. We reply within three working days.</p></div></div></section>
  <section class="wrap section">
    <div class="cat-grid" style="margin-bottom:28px">${S.categories.filter(c => c.group === "impact").map(catTile).join("")}</div>
    <form class="panel stack" data-form="enquiry" style="gap:16px;padding:24px" id="enqForm"><h2>Tell us how you'd like to take part</h2>
      <div class="tabs">${ENQ_KINDS.map(x => `<button type="button" class="tab ${x[0]===k[0]?"on":""}" data-act="enq" data-v="${x[0]}">${x[1]}</button>`).join("")}</div>
      <p class="muted">${help}</p>
      <div class="form-grid">
        <label class="f">Full name<input type="text" id="enName" name="name" required autocomplete="name"></label>
        <label class="f">Email<input type="email" id="enEmail" name="email" required autocomplete="email"></label>
        <label class="f">WhatsApp / phone<input type="tel" id="enPhone" name="phone" required autocomplete="tel"></label>
        <label class="f">Organisation, school or facility (optional)<input type="text" id="enOrg" name="org"></label>
        <label class="f full">Area<select id="enArea" name="area">${S.categories.map(c => `<option value="${esc(c.id)}" ${c.id===k[2]?"selected":""}>${esc(c.name)}</option>`).join("")}</select></label>
        <label class="f full">Details<textarea id="enMsg" name="msg" required></textarea></label>
      </div>
      <button class="btn btn-gold" type="submit" style="align-self:flex-start">Send</button>
    </form>
  </section>`;
}
function viewEnquiryDone(ref){
  const e = S.enquiries.find(x => x.ref === ref);
  if (!e) return viewNotFound();
  return `<section class="wrap section" style="max-width:760px"><div class="panel stack" style="gap:14px;padding:28px">
    <span class="pill paid" style="align-self:flex-start">Received</span><h1 style="font-size:2rem">Thank you, ${esc(e.name.split(" ")[0])}.</h1>
    <div><p class="muted">Reference</p><div class="row"><span class="ref">${esc(e.ref)}</span><button class="btn btn-line btn-sm" data-act="copy" data-v="${esc(e.ref)}">Copy</button></div></div>
    <p>We'll reply by WhatsApp or email within three working days. If it's urgent, message <b>${esc(S.settings.whatsapp)}</b> with your reference.</p>
    <div class="row"><a class="btn btn-gold" href="#cat-${esc(e.area)}">Browse ${esc(cat(e.area).name)}</a><a class="btn btn-line" href="#home">Back to the market</a></div></div></section>`;
}
function viewNotFound(){ return `<section class="wrap section">${emptyState("Page not found","That page or product may have moved.", `<a class="btn btn-gold" href="#home">Back to the market</a>`)}</section>`; }

/* =================== OPERATOR =================== */
function viewOperator(){
  if (!opUnlocked) return `<section class="wrap section" style="max-width:440px"><form class="panel stack" data-form="pin" style="padding:26px;gap:14px">
    <p class="eyebrow">Chief Operator</p><h2>Operator console</h2><p class="muted">Enter your PIN to manage products, orders, partners and payment details.</p>
    <label class="f">PIN<input type="password" id="opPin" name="pin" inputmode="numeric" required autocomplete="current-password"></label>
    <button class="btn btn-gold" type="submit">Unlock</button>
    <p class="muted" style="font-size:.82rem">First time? The PIN is 1234. Change it in Settings.</p></form></section>`;
  const tabs = [["overview","Overview"],["studio","Video Studio"],["trends","Trends & Learning"],["orders","Orders"],["leads","Leads"],["enquiries","Enquiries"],["products","Products"],["categories","Categories"],["partners","Partners"],["settings","Settings"],["data","Publish & app"]];
  const body = { overview:opOverview, studio:opStudio, trends:opTrends, orders:opOrders, leads:opLeads, enquiries:opEnquiries, products:opProducts, categories:opCategories, partners:opPartners, settings:opSettings, data:opData }[opTab]();
  return `<div class="wrap"><div class="op-head"><div><p class="eyebrow">Chief Operator</p><h1 style="font-size:2rem">${esc(S.settings.storeName)} console</h1></div><div class="row">${isOwnerDevice() ? `<span class="pill paid">Owner device</span>${S.custom ? `<button class="btn btn-gold btn-sm" data-act="publish" ${ownerBusy==="publish"?"disabled":""}>${ownerBusy==="publish"?"Publishing…":"Publish changes"}</button>` : ""}<button class="btn btn-line btn-sm" data-act="syncinbox">Sync inbox</button>` : `<button class="btn btn-line btn-sm" data-act="optab" data-v="data">Connect owner backend</button>`}<button class="btn btn-line btn-sm" data-act="lock">Lock console</button></div></div>
    <div class="tabs" style="margin-bottom:20px">${tabs.map(([v,l]) => `<button class="tab ${v===opTab?"on":""}" data-act="optab" data-v="${v}">${l}</button>`).join("")}</div>
    ${body}</div>`;
}
function commissionFor(p){
  if (!p || !p.partner) return 0;
  const pa = S.partners.find(x => x.biz === p.partner);
  const tier = S.settings.tiers.find(t => t.id === (pa ? pa.tier : "starter")) || S.settings.tiers[0];
  return Number(p.price) * tier.commission / 100;
}
function opOverview(){
  const paid = S.orders.filter(o => o.status === "Paid" || o.status === "Delivered");
  const revenue = paid.reduce((a,o) => a + o.total, 0);
  const comm = paid.reduce((a,o) => a + o.items.reduce((b,i) => b + commissionFor(prod(i.id)), 0), 0);
  const pending = S.orders.filter(o => o.status === "Awaiting confirmation").length;
  const fees = S.partners.filter(p => p.status === "Approved").reduce((a,p) => a + (S.settings.tiers.find(t => t.id === p.tier)?.fee || 0), 0);
  const byCat = S.categories.map(c => ({c, n: visibleProducts().filter(p => inCat(p, c.id)).length}));
  const max = Math.max(1, ...byCat.map(x => x.n));
  return `<div class="stats">
    <div class="stat" style="--c:var(--warn)"><div class="v">${pending}</div><div class="l">Orders to confirm</div></div>
    <div class="stat" style="--c:var(--ok)"><div class="v">${money(revenue)}</div><div class="l">Confirmed sales</div></div>
    <div class="stat" style="--c:var(--gold)"><div class="v">${money(fees + comm)}</div><div class="l">Partner fees + commissions</div></div>
    <div class="stat" style="--c:#7E22CE"><div class="v">${S.enquiries.filter(e => e.status === "New").length + (S.leads||[]).filter(l => l.status === "New").length}</div><div class="l">New leads and enquiries</div></div>
  </div>
  <div class="panel" style="margin-top:18px"><h3 style="margin-bottom:14px">${S.products.length} products · listings per category</h3><div class="stack" style="gap:8px">
    ${byCat.map(({c,n}) => `<div class="row" style="flex-wrap:nowrap;gap:12px"><span style="width:150px;flex:none;font-size:.88rem;font-weight:600">${esc(c.name)}</span><span style="flex:1;height:14px;background:var(--surface-2);border-radius:7px;overflow:hidden"><span style="display:block;height:100%;width:${n/max*100}%;background:${c.color};border-radius:7px"></span></span><span class="mono" style="width:24px;text-align:right">${n}</span></div>`).join("")}
  </div></div>
  <div class="notice" style="margin-top:18px">${isOwnerDevice() ? "Orders, leads, enquiries and partner applications from every customer arrive through your owner backend. Press <b>Sync inbox</b> to fetch the newest." : "Right now you only see orders placed on this device. Connect your owner backend in <b>Publish &amp; app</b> to receive every customer's orders on all your devices."}</div>`;
}
function opOrders(){
  if (!S.orders.length) return emptyState("No orders yet","New orders appear here with their payment reference. Confirm each payment, then send the files and mark it delivered.");
  return `<div class="tbl-wrap"><table><thead><tr><th>Ref</th><th>Date</th><th>Customer</th><th>Items</th><th>Paid via</th><th class="num">Total</th><th>Status</th><th></th></tr></thead><tbody>
  ${S.orders.slice().reverse().map(o => `<tr><td class="mono">${esc(o.ref)}</td><td>${new Date(o.date).toLocaleDateString("en-GB")}</td>
    <td><b>${esc(o.name)}</b><br><span class="muted">${esc(o.email)}<br>${esc(o.phone)}</span></td>
    <td>${o.items.map(i => esc(i.title)).join("<br>")}</td><td>${esc(o.method)}<br><span class="muted mono">${esc(o.tx)}</span></td>
    <td class="num">${money(o.total)}</td>
    <td><select data-act="ostatus" data-id="${esc(o.ref)}" style="width:auto">${["Awaiting confirmation","Paid","Delivered","Rejected"].map(s => `<option ${s===o.status?"selected":""}>${s}</option>`).join("")}</select></td>
    <td><button class="btn btn-sm btn-line" data-act="copy" data-v="${esc(deliveryMessage(o))}">Copy delivery message</button></td></tr>`).join("")}
  </tbody></table></div>`;
}
function deliveryMessage(o){
  const links = o.items.map(i => { const p = prod(i.id); return `${i.title}: ${p && /^https?:/.test(p.deliveryLink||"") ? p.deliveryLink : (p && !p.deliveryLink ? "[we will contact you to schedule]" : "[add link]")}`; }).join("\n");
  return `Hello ${o.name.split(" ")[0]}, thank you for your order ${o.ref} from ${S.settings.storeName}. Your payment is confirmed. Here are your downloads:\n${links}`;
}
function opEnquiries(){
  if (!S.enquiries.length) return emptyState("No enquiries yet","Mentorship requests, research interest, health partnership proposals and sponsorship applications from the Get involved page appear here.");
  return `<div class="tbl-wrap"><table><thead><tr><th>Ref</th><th>Date</th><th>Type</th><th>From</th><th>Area</th><th>Details</th><th>Status</th></tr></thead><tbody>
  ${S.enquiries.slice().reverse().map(e => `<tr><td class="mono">${esc(e.ref)}</td><td>${new Date(e.date).toLocaleDateString("en-GB")}</td><td><b>${esc(e.kindLabel)}</b></td>
    <td><b>${esc(e.name)}</b>${e.org?`<br>${esc(e.org)}`:""}<br><span class="muted">${esc(e.email)}<br>${esc(e.phone)}</span></td><td>${esc(cat(e.area).short)}</td><td style="max-width:300px">${esc(e.msg)}</td>
    <td><select data-act="enstatus" data-id="${esc(e.ref)}" style="width:auto">${["New","Replied","Accepted","Declined"].map(x => `<option ${x===e.status?"selected":""}>${x}</option>`).join("")}</select></td></tr>`).join("")}
  </tbody></table></div>`;
}
function opProducts(){
  const p = editProductId === "new" ? {id:"",cat:S.categories[0].id,title:"",type:"eBook",price:0,short:"",long:"",featured:false,status:"soon",partner:"",deliveryLink:"",also:[],source:"",...(productPrefill||{})} : (editProductId ? prod(editProductId) : null);
  const approved = S.partners.filter(x => x.status === "Approved").map(x => x.biz);
  const partnerOpts = [...new Set(["", ...approved, ...(p && p.partner ? [p.partner] : [])])];
  const form = p ? `<form class="panel stack" data-form="product" style="gap:14px;margin-bottom:20px"><h3>${editProductId==="new"?"Add a product":"Edit product"}</h3>
    <div class="form-grid">
      <label class="f full">Title<input type="text" id="prTitle" name="title" value="${esc(p.title)}" required></label>
      <label class="f">Category<select id="prCat" name="cat">${S.categories.map(c => `<option value="${esc(c.id)}" ${c.id===p.cat?"selected":""}>${esc(c.name)}</option>`).join("")}</select></label>
      <label class="f">Format<select id="prType" name="type">${TYPES.map(t => `<option ${t===p.type?"selected":""}>${t}</option>`).join("")}</select></label>
      <label class="f">Price (${esc(S.settings.currency)})<input type="number" id="prPrice" name="price" min="0" step="0.01" value="${esc(p.price)}" required></label>
      <label class="f">Status<select id="prStatus" name="status">${[["available","Available"],["soon","Coming soon"],["hidden","Hidden"]].map(([v,l]) => `<option value="${v}" ${v===p.status?"selected":""}>${l}</option>`).join("")}</select></label>
      <label class="f full">Short description<small>Shown on product cards</small><input type="text" id="prShort" name="short" value="${esc(p.short)}" required></label>
      <label class="f full">Full description (optional)<textarea id="prLong" name="long">${esc(p.long||"")}</textarea></label>
      <label class="f full">What's included (optional)<small>One item per line. Leave empty to use the default list for the format.</small><textarea id="prIncl" name="incl">${esc((p.includes||[]).join("\n"))}</textarea></label>
      <label class="f">Sold by partner<select id="prPartner" name="partner">${partnerOpts.map(x => `<option value="${esc(x)}" ${x===p.partner?"selected":""}>${x?esc(x):"Me (no partner)"}</option>`).join("")}</select></label>
      <label class="f">Delivery link<small>Google Drive, Dropbox or app link you send after payment</small><input type="text" id="prLink" name="link" value="${esc(p.deliveryLink||"")}" placeholder="https://"></label>
      <label class="f">Preview video link<small>Optional. A YouTube, Google Drive or Vimeo link shown free on the product page</small><input type="text" id="prVideo" name="video" value="${esc(p.videoUrl||"")}" placeholder="https://youtu.be/…"></label>
      <label class="f">Also show in<small>Other category ids, separated by commas (e.g. apps, mentorship)</small><input type="text" id="prAlso" name="also" value="${esc((p.also||[]).join(", "))}"></label>
      <label class="f full">Topics<small>Topic ids, separated by commas. Available: ${S.categories.filter(c => c.id === p.cat || (p.also||[]).includes(c.id)).flatMap(c => subsOf(c).map(x => x[0] + " (" + x[1] + ")")).join(", ") || "none"}</small><input type="text" id="prSubs" name="subs" value="${esc((p.subs||[]).join(", "))}"></label>
      <label class="f">Built from<small>Which of your websites this product comes from (optional)</small><input type="text" id="prSource" name="source" value="${esc(p.source||"")}"></label>
      <label class="row full" style="gap:8px;font-weight:600"><input type="checkbox" id="prFeat" name="featured" ${p.featured?"checked":""}> Feature on the homepage</label>
    </div>
    <div class="row"><button class="btn btn-gold" type="submit">Save product</button><button type="button" class="btn btn-line" data-act="pcancel">Cancel</button></div></form>` : "";
  const plist = opCatFilter === "all" ? S.products : S.products.filter(x => inCat(x, opCatFilter));
  return `${form}<div class="row" style="justify-content:space-between;margin-bottom:12px"><div class="row"><select id="opCatFilter" style="width:auto"><option value="all">All categories (${S.products.length})</option>${S.categories.map(c => `<option value="${esc(c.id)}" ${c.id===opCatFilter?"selected":""}>${esc(c.name)} (${S.products.filter(x => inCat(x,c.id)).length})</option>`).join("")}</select></div><button class="btn btn-gold btn-sm" data-act="padd">Add product</button></div>
  <div class="tbl-wrap"><table><thead><tr><th>Product</th><th>Category</th><th>Format</th><th class="num">Price</th><th>Status</th><th>Delivery</th><th></th></tr></thead><tbody>
  ${plist.map(x => { const c = cat(x.cat); return `<tr><td><b>${esc(x.title)}</b>${x.featured?` <span class="tag">Featured</span>`:""}${x.partner?` <span class="tag partner">${esc(x.partner)}</span>`:""}</td><td><span class="swatch" style="--c:${c.color}"></span>${esc(c.short)}</td><td>${esc(x.type)}</td><td class="num">${priceOf(x.price)}</td>
    <td><span class="pill ${x.status==="available"?"paid":x.status==="soon"?"pending":"done"}">${x.status==="available"?"Available":x.status==="soon"?"Coming soon":"Hidden"}</span></td>
    <td style="max-width:220px;font-size:.8rem">${x.deliveryLink ? (/^https?:/.test(x.deliveryLink) ? `<span class="mono" style="word-break:break-all">${esc(x.deliveryLink.replace("https://claude.ai/artifact/","artifact/"))}</span>` : `<span style="color:var(--warn)">${esc(x.deliveryLink)}</span>`) : `<span class="muted">${x.source ? esc(x.source) : "Personal service"}</span>`}</td>
    <td class="row" style="flex-wrap:nowrap"><button class="btn btn-sm btn-line" data-act="pedit" data-id="${esc(x.id)}">Edit</button><button class="btn btn-sm btn-danger" data-act="pdel" data-id="${esc(x.id)}">Delete</button></td></tr>`; }).join("")}
  </tbody></table></div>`;
}
let confirmDelete = null, opCatFilter = "all", productPrefill = null;
function opCategories(){
  const c = editCatId === "new" ? {id:"",name:"",short:"",icon:"star",color:"#7C3AED",desc:"",keys:""} : (editCatId ? S.categories.find(x => x.id === editCatId) : null);
  const form = c ? `<form class="panel stack" data-form="category" style="gap:14px;margin-bottom:20px"><h3>${editCatId==="new"?"Add an area of life":"Edit category"}</h3>
    <div class="form-grid">
      <label class="f">Name<input type="text" id="caName" name="name" value="${esc(c.name)}" required></label>
      <label class="f">Short label<input type="text" id="caShort" name="short" value="${esc(c.short)}" required maxlength="12"></label>
      <label class="f">Colour<input type="color" id="caColor" name="color" value="${esc(c.color)}" style="height:44px;padding:4px"></label>
      <label class="f">Icon<select id="caIcon" name="icon">${Object.keys(ICONS).map(k => `<option ${k===c.icon?"selected":""}>${k}</option>`).join("")}</select></label>
      <label class="f full">Description<input type="text" id="caDesc" name="desc" value="${esc(c.desc)}" required></label>
      <label class="f full">Topics<small>One topic per line. Renaming keeps its products; a new line adds a topic.</small><textarea id="caSubs" name="subs">${esc(subsOf(c).map(x => x[1]).join("\n"))}</textarea></label>
      <label class="f">Section<select id="caGroup" name="group">${[["study","Study"],["life","Life"],["impact","Impact"]].map(([v,l]) => `<option value="${v}" ${v===(c.group||"life")?"selected":""}>${l}</option>`).join("")}</select></label>
      <label class="f">Search keywords<small>Help search and the assistant find this area</small><input type="text" id="caKeys" name="keys" value="${esc(c.keys||"")}"></label>
    </div><div class="row"><button class="btn btn-gold" type="submit">Save category</button><button type="button" class="btn btn-line" data-act="ccancel">Cancel</button></div></form>` : "";
  return `${form}<div class="row" style="justify-content:space-between;margin-bottom:12px"><p class="muted">${S.categories.length} areas of life</p><button class="btn btn-gold btn-sm" data-act="cadd">Add category</button></div>
  <div class="cat-grid">${S.categories.map(x => `<div class="stack" style="gap:8px">${catTile(x)}<div class="row"><button class="btn btn-sm btn-line" data-act="cedit" data-id="${esc(x.id)}">Edit</button><button class="btn btn-sm btn-danger" data-act="cdel" data-id="${esc(x.id)}">Delete</button></div></div>`).join("")}</div>`;
}
function opPartners(){
  if (!S.partners.length) return emptyState("No partner applications yet","Applications from the Sell with us page appear here. Approve a partner after their registration fee arrives, then add their products.");
  return `<div class="tbl-wrap"><table><thead><tr><th>Ref</th><th>Business</th><th>Contact</th><th>Plan</th><th>Products</th><th>Status</th><th>Sales owed to partner</th></tr></thead><tbody>
  ${S.partners.slice().reverse().map(a => {
    const t = S.settings.tiers.find(x => x.id === a.tier) || S.settings.tiers[0];
    const sold = S.orders.filter(o => o.status === "Paid" || o.status === "Delivered").flatMap(o => o.items).map(i => prod(i.id)).filter(p => p && p.partner === a.biz);
    const gross = sold.reduce((s,p) => s + Number(p.price), 0), owed = gross * (1 - t.commission/100);
    return `<tr><td class="mono">${esc(a.ref)}</td><td><b>${esc(a.biz)}</b><br><span class="muted">${esc(cat(a.cat).name)}</span></td><td>${esc(a.name)}<br><span class="muted">${esc(a.email)}<br>${esc(a.phone)}</span></td>
    <td>${esc(t.name)}<br><span class="muted">${money(t.fee)} + ${t.commission}%</span></td><td style="max-width:260px">${esc(a.products)}</td>
    <td><select data-act="pastatus" data-id="${esc(a.ref)}" style="width:auto">${["Pending payment","Approved","Suspended","Rejected"].map(s => `<option ${s===a.status?"selected":""}>${s}</option>`).join("")}</select></td>
    <td class="num">${sold.length} sold<br>${money(owed)}</td></tr>`; }).join("")}
  </tbody></table></div>`;
}
function opSettings(){
  const s = S.settings;
  const f = (id, label, val, help="", type="text") => `<label class="f">${label}${help?`<small>${help}</small>`:""}<input type="${type}" id="st_${id}" name="${id}" value="${esc(val)}"></label>`;
  return `<form class="stack" data-form="settings" style="gap:18px">
    <div class="panel stack"><h3>Store</h3><div class="form-grid">${f("storeName","Store name",s.storeName)}${f("owner","Owner name",s.owner)}<div class="full">${f("tagline","Tagline",s.tagline)}</div>${f("currency","Currency symbol",s.currency)}${f("deliveryTime","Delivery promise",s.deliveryTime)}${f("whatsapp","WhatsApp number",s.whatsapp)}${f("email","Contact email",s.email,"","email")}</div></div>
    <div class="panel stack"><h3>Bank account</h3><div class="form-grid">${f("bankName","Bank name",s.bankName)}${f("accountName","Account name",s.accountName)}${f("accountNumber","Account number",s.accountNumber)}${f("branch","Branch",s.branch)}</div></div>
    <div class="panel stack"><h3>Mobile money and card</h3><div class="form-grid">${f("momoNetwork","Network",s.momoNetwork)}${f("momoNumber","MoMo number",s.momoNumber,"Leave empty to hide mobile money")}${f("momoName","MoMo name",s.momoName)}${f("paystackLink","Paystack payment page link",s.paystackLink,"Optional. Adds a card option at checkout","url")}</div></div>
    <div class="panel stack"><h3>Partner plans</h3><div class="form-grid">${s.tiers.map((t,i) => `<div class="full row" style="gap:10px;align-items:end;flex-wrap:wrap">
      <label class="f" style="flex:1 1 120px">Plan<input type="text" id="tn${i}" name="tn${i}" value="${esc(t.name)}"></label>
      <label class="f" style="flex:1 1 110px">Fee<input type="number" id="tf${i}" name="tf${i}" value="${esc(t.fee)}"></label>
      <label class="f" style="flex:1 1 100px">Commission %<input type="number" id="tc${i}" name="tc${i}" value="${esc(t.commission)}"></label>
      <label class="f" style="flex:3 1 240px">Perks<input type="text" id="tp${i}" name="tp${i}" value="${esc(t.perks)}"></label></div>`).join("")}</div></div>
    <div class="panel stack"><h3>Connections</h3><div class="form-grid">${f("backendUrl","Owner backend URL",s.backendUrl||"","The Web app URL from your Google Apps Script setup. Orders, leads and your published catalog go through it","url")}${f("formEndpoint","Extra email endpoint (optional)",s.formEndpoint,"A Formspree URL if you also want each order by email from Formspree","url")}${f("aiEndpoint","AI assistant endpoint",s.aiEndpoint,"Your server URL for a real AI model. Empty = built-in assistant","url")}${f("gaId","Google Analytics ID",s.gaId||"","Optional, e.g. G-XXXXXXX. Counts every visitor once the site is on your own domain")}${f("pin","Operator PIN",s.pin,"","password")}</div></div>
    <button class="btn btn-gold" type="submit" style="align-self:flex-start">Save settings</button></form>`;
}
/* opData (the "Publish & app" tab) lives in owner.js */

/* =================== AI ASSISTANT =================== */
const aiMsgs = [];
function aiPush(role, html){ aiMsgs.push({role, html}); renderAI(); }
function renderAI(){
  $("#aiMsgs").innerHTML = aiMsgs.map(m => `<div class="msg ${m.role}">${m.html}</div>`).join("");
  $("#aiMsgs").scrollTop = 1e6;
  $("#aiChips").innerHTML = ["Free USMLE mock","USMLE Step 1 resources","How do I pay?","I need a mentor","Sponsor a student"].map(q => `<button type="button" data-act="ai-q" data-q="${esc(q)}">${esc(q)}</button>`).join("");
}
function openAI(q){
  $("#aiPanel").hidden = false; $("#aiFab").setAttribute("aria-expanded","true");
  if (!aiMsgs.length) aiPush("bot", `Hello! I can help you find the right product in any area of life, or explain payment, delivery and partnering. What are you looking for?`);
  if (q) askAI(q); else setTimeout(() => $("#aiInput").focus(), 50);
}
async function askAI(q){
  aiPush("me", esc(q));
  if (S.settings.aiEndpoint){
    try {
      const catalog = visibleProducts().map(p => ({id:p.id, title:p.title, category:cat(p.cat).name, type:p.type, price:p.price, about:p.short}));
      const r = await fetch(S.settings.aiEndpoint, {method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({message:q, store:S.settings.storeName, catalog})});
      const d = await r.json();
      if (d && d.reply) { aiPush("bot", esc(d.reply).replace(/\n/g,"<br>")); return; }
    } catch(e) { /* fall back to built-in assistant */ }
  }
  aiPush("bot", localAnswer(q));
}
function localAnswer(q){
  const t = q.toLowerCase(), s = S.settings;
  const has = (...w) => w.some(x => t.includes(x));
  if (/^(hi|hello|hey|good (morning|afternoon|evening))\b/.test(t)) return `Hello! Tell me what you're studying, practising or working on, and I'll point you to the right products.`;
  if (has("partner","sponsor","sell my","vendor","advertis","list my","register")) {
    return `Creators and businesses can sell here. Choose a plan:<ul>${s.tiers.map(x => `<li><b>${esc(x.name)}</b>: ${money(x.fee)} registration + ${x.commission}% per sale</li>`).join("")}</ul><a href="#partners">Open the partner page and apply →</a>`;
  }
  if (has("pay","bank","momo","mobile money","transfer","account","paystack","card")) {
    return `You pay at checkout by bank transfer${s.momoNumber?", mobile money":""}${s.paystackLink?" or card through Paystack":""}.<ul><li>Bank: ${esc(s.bankName)}, ${esc(s.accountName)}, ${esc(s.accountNumber)}</li>${s.momoNumber?`<li>${esc(s.momoNetwork)}: ${esc(s.momoNumber)} (${esc(s.momoName)})</li>`:""}</ul>Use your order reference as the payment note. <a href="#cart">Go to your cart →</a>`;
  }
  if (has("deliver","receive","download","get my","when will i","files","link")) return `After you pay and submit your order, payment is checked and your download links are sent by email or WhatsApp ${esc(s.deliveryTime)}. Keep your order reference handy.`;
  if (has("mock","free test","practice test","free question")) return `Try the free 20-question USMLE Step 1 mock: about 25 minutes, with your score by subject and every explanation. <a href="#free-mock">Start the free mock →</a>`;
  if (has("mentor","mentorship","coach","guidance")) return `Mentorship is available in medicine, USMLE, law, GRE, music ministry, writing, content creation and business. <a href="#cat-mentorship">See mentorship options →</a><br><a href="#get-involved">Or apply and tell us your goal →</a>`;
  if (has("research","publication","thesis","dissertation","abstract")) return `Research opportunities include a 3-month research mentorship, research assistant placements, paper review and data analysis support. <a href="#cat-research">See research opportunities →</a>`;
  if (has("donate","donation","give","charity","philanthrop")) return `You can give to exam materials for students, health screening days, school books, meals and scholarships. Every gift is receipted. <a href="#cat-philanthropy">See ways to give →</a>`;
  if (has("sponsor")) return `You can sponsor a USMLE candidate, GRE test-taker, law student, young pianist, author or creator, or become a corporate sponsor. Need sponsorship yourself? <a href="#get-involved">Apply here</a>. <a href="#cat-sponsorship">See sponsorship options →</a>`;
  if (has("hospital","health project","clinic","ngo","his","emr","outreach")) return `We partner with hospitals, clinics, churches and NGOs on digital records, screening outreach, health education and training. <a href="#cat-health">See health partnerships →</a><br><a href="#get-involved">Propose a partnership →</a>`;
  if (has("refund","money back","faulty","not working")) return `If a file is faulty or never arrives, contact us within 7 days on WhatsApp ${esc(s.whatsapp)} for a replacement or refund.`;
  if (has("contact","whatsapp","email","call","phone number","reach")) return `WhatsApp: <b>${esc(s.whatsapp)}</b><br>Email: <b>${esc(s.email)}</b>`;
  if (has("available","coming soon","when will")) return `New products are added regularly. Message WhatsApp ${esc(s.whatsapp)} and we'll tell you when it launches.`;
  const res = searchProducts(q).slice(0,4);
  const cats = S.categories.filter(c => `${c.name} ${c.keys}`.toLowerCase().split(/\s+/).some(w => w.length > 2 && t.includes(w))).slice(0,2);
  if (res.length || cats.length) {
    return `Here's what I found:${res.length?`<ul>${res.map(p => `<li><a href="#p-${esc(p.id)}">${esc(p.title)}</a>, ${esc(p.type)}, ${priceOf(p.price)}</li>`).join("")}</ul>`:""}${cats.map(c => `<a href="#cat-${esc(c.id)}">Browse all of ${esc(c.name)} →</a>`).join("<br>")}`;
  }
  return `I couldn't find a match for that. Our areas are: ${S.categories.map(c => `<a href="#cat-${esc(c.id)}">${esc(c.short)}</a>`).join(", ")}. You can also ask how to pay, how delivery works, or how to sell here.`;
}

