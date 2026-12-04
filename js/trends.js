/* Trending page, research snapshot and the Learning Lab.
   Part of Theo Bampoe Market. Scripts load in this order: config.js, catalog.js, app.js, trends.js, mock.js, main.js.
   They share one global scope, so names defined in an earlier file can be used in a later one. */
/* =================== TRENDS & LEARNING =================== */
/* Research snapshot, October 2026. Demand and fit scores (1–5) are judgements from the evidence listed, not measurements. */
const RESEARCH_DATE = "October 2026";
const OPPS = [
  { id:"ai", name:"AI skills courses and prompt packs", color:"#7E22CE", demand:5, ghana:4, fit:5, horizon:"Rising through 2031",
    why:"AI is the most-searched learning topic on edX (Jul 2025–Jul 2026), and searches are shifting to applied skills: AI automation, AI agents and tools like Claude. Statista puts generative AI at about $395B in 2026.",
    sell:"AI for doctors, nurses, lawyers and students; prompt libraries for studying and writing; 'build your own study app with AI' course.",
    keys:["AI course","ChatGPT prompts","Claude AI"], cats:["apps","growth","writing"],
    steps:[
      ["Learn the basics of AI","Finish Elements of AI (free, about 30 hours, self-paced).","https://www.elementsofai.com"],
      ["Learn prompt design properly","Read Anthropic's prompt engineering guide and practise each technique on one of your study topics.","https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview"],
      ["Take two short applied courses","Pick two free short courses on AI agents or automation.","https://www.deeplearning.ai/short-courses/"],
      ["Write 50 tested prompts for one audience","For example 'AI prompts for medical students'. Test every prompt and keep the best output as an example.",""],
      ["Package and price it","Turn the prompts into a PDF prompt pack (GH₵ 50–120) and list it in Apps & Tools or Personal Development.",""],
      ["Record a short course","Five 10-minute videos: 'How I use AI to study medicine and law'. Sell as a Video Course.",""]] },
  { id:"exam", name:"Exam prep: question banks, notes, mock tests", color:"#DC2626", demand:5, ghana:5, fit:5, horizon:"Steady through 2031",
    why:"Online education is projected at about $475B by 2030 (9.1% a year), with the academic segment growing fastest. Africa EdTech is forecast to grow from $7.3B (2025) to $19.2B (2034), 11.3% a year. Non-US IMG residency matches hit a record 6,733 in 2026.",
    sell:"USMLE, GRE and LLB banks you already have; add WASSCE/BECE science, nursing and midwifery licensure, and Ghana Medical and Dental Council exam packs.",
    keys:["USMLE","WASSCE past questions","nursing licensure exam Ghana"], cats:["usmle1","usmle2","usmle3","gre","law"],
    steps:[
      ["Learn to write good exam questions","Read the NBME item-writing guide: vignette structure, one best answer, plausible distractors.","https://www.nbme.org/item-writing-guide"],
      ["Map the official syllabus","Download the official content outline for the exam you'll target and list every topic.","https://www.usmle.org/prepare-your-exam"],
      ["Write 100 questions in one subject","Use your apps to draft, then check every answer against a standard textbook.",""],
      ["Add one Ghana exam","Collect the WAEC syllabus for one WASSCE science subject and plan a 300-question pack.","https://www.waecgh.org"],
      ["Run a free mock test","Offer one free mock on the market to collect emails and feedback.",""],
      ["Sell a monthly access pass","Price a 30-day bank access pass and promote it before each exam season.",""]] },
  { id:"apps", name:"Web apps and micro-SaaS tools", color:"#0E7490", demand:5, ghana:4, fit:5, horizon:"Rising through 2031",
    why:"Mobile apps were estimated at about $331B in 2025 with roughly 14% yearly growth (industry estimate). You already own 20+ working apps, so this is your fastest route to new products.",
    sell:"Study planners, shift schedulers for clinics, school fee trackers, small-business stock and sales apps, church attendance and giving apps.",
    keys:["study planner app","school management software Ghana","shift scheduling app"], cats:["apps","health"],
    steps:[
      ["Learn HTML, CSS and JavaScript basics","Work through the first three certifications at freeCodeCamp.","https://www.freecodecamp.org"],
      ["Understand how the web works","Read MDN's beginner guides so you can edit your apps with confidence.","https://developer.mozilla.org/en-US/docs/Learn"],
      ["Host an app on your own domain","Deploy one of your apps on Netlify so buyers don't need a Claude link.","https://docs.netlify.com"],
      ["Take payments inside an app","Read the Paystack docs and add a pay link or subscription to one app.","https://paystack.com/docs"],
      ["Build one app for businesses","Pick one: school fees, clinic shifts or shop sales. Interview three owners first.",""],
      ["Charge monthly","Sell it as a GH₵ 50–150 per month subscription with setup support.",""]] },
  { id:"courses", name:"Video courses and cohort classes", color:"#2563EB", demand:4, ghana:4, fit:5, horizon:"Steady through 2031",
    why:"Statista values online courses and tutorials at about $204B. Video products are 16% of sales on Sellfy, and mobile learning leads growth in online education.",
    sell:"Piano from Zero, USMLE strategy for Ghanaian doctors, how to study law while working, AI for professionals.",
    keys:["online course","piano lessons online","how to pass USMLE"], cats:["piano","usmle1","growth"],
    steps:[
      ["Set up simple recording","Install OBS Studio and record a 5-minute test lesson with your screen and voice.","https://obsproject.com"],
      ["Learn editing","Use CapCut or DaVinci Resolve's free training to cut and caption one lesson.","https://www.blackmagicdesign.com/products/davinciresolve/training"],
      ["Plan a 6-lesson mini course","One outcome, six 10-minute lessons, one worksheet each.",""],
      ["Use YouTube as your shop window","Post one lesson free and link to the full course on your market.","https://www.youtube.com/creators/"],
      ["Run a live cohort","Teach the course live over 3 weeks for a small group, then sell the recordings.",""]] },
  { id:"templates", name:"Templates, planners and printables", color:"#C2410C", demand:4, ghana:3, fit:4, horizon:"Steady through 2031",
    why:"Design assets and templates are 21% of Sellfy sales; Canva has 220M+ monthly users who look for ready-made designs.",
    sell:"Study planners, CV and cover letter templates for doctors and nurses, church programme templates, business plan templates for schools and restaurants.",
    keys:["study planner template","CV template","Canva templates"], cats:["growth","usmle1","writing"],
    steps:[
      ["Learn Canva properly","Finish Canva Design School's beginner courses.","https://www.canva.com/designschool/"],
      ["Study what already sells","Browse the Notion template gallery and note the top 10 by category.","https://www.notion.com/templates"],
      ["Make a 5-template pack","One audience, five related templates, consistent style.",""],
      ["Write a clear product page","Show every page, say who it's for and how to edit it.",""],
      ["Make a bundle","Combine 3 packs into one bundle at a lower combined price.",""]] },
  { id:"ebooks", name:"Short nonfiction ebooks", color:"#DB2777", demand:3, ghana:3, fit:5, horizon:"Steady",
    why:"Statista puts the ebook market at about $14.9B. Short, practical books sell best when tied to a clear problem and a YouTube or social audience.",
    sell:"Mnemonics books, revision summaries in your own words, prayer books, 'How I balance medicine, law and music'.",
    keys:["ebook","self publishing","devotional book"], cats:["writing","prayer","usmle1"],
    steps:[
      ["Learn self-publishing basics","Read the Amazon KDP help pages on formatting, pricing and royalties.","https://kdp.amazon.com/en_US/help"],
      ["Learn the craft","Read Reedsy's guides on outlining and editing nonfiction.","https://blog.reedsy.com"],
      ["Write one 40-page book in 30 days","Use Inkwell Studio's daily word goal: 500 words a day.",""],
      ["Publish in two places","Sell the PDF on your market and the ebook on Google Play Books or KDP.","https://play.google.com/books/publish/"],
      ["Turn it into a series","Write book 2 on the next problem your readers ask about.",""]] },
  { id:"services", name:"Mentorship, coaching and done-for-you services", color:"#4338CA", demand:4, ghana:5, fit:5, horizon:"Steady through 2031",
    why:"Digital services are the largest share of Sellfy sales at 25%, and services earn the most per customer. Your experience across medicine, law, music and tech is rare.",
    sell:"USMLE pathway mentorship, study-system setup, CV review for health workers, app building for small businesses.",
    keys:["USMLE mentorship","career coaching Ghana","CV review"], cats:["mentorship","research"],
    steps:[
      ["Set up booking","Create a free booking page so clients can pick a time.","https://calendly.com"],
      ["Write three clear offers","One small (GH₵ 150), one medium (GH₵ 300), one 3-month programme.",""],
      ["Run five sessions at a discount","Collect written testimonials and permission to use them.",""],
      ["Turn your notes into a product","Each repeated question becomes a guide or video you can sell.",""]] },
  { id:"creator", name:"Creator products: YouTube, scripts, editing", color:"#BE123C", demand:4, ghana:4, fit:4, horizon:"Rising to 2027, then steady",
    why:"Goldman Sachs projects the creator economy at about $480B by 2027, with creators growing 10–20% a year.",
    sell:"Script templates, content calendars, thumbnail packs, a 'start your channel' course, your Cue Card Prompter.",
    keys:["YouTube channel ideas","content calendar","video editing"], cats:["growth","writing"],
    steps:[
      ["Learn YouTube's own guidance","Work through YouTube Creators' guides on growth and monetisation.","https://www.youtube.com/creators/"],
      ["Post weekly for 8 weeks","Use your Content Year Planner and Cue Card Prompter.",""],
      ["Learn quick editing","Edit with CapCut and add captions to every video.","https://www.capcut.com"],
      ["Sell what you used","Package your scripts, calendar and prompter as a creator kit.",""]] },
  { id:"skills", name:"Workplace digital skills: Excel, data, project management", color:"#047857", demand:4, ghana:5, fit:3, horizon:"Steady through 2031",
    why:"Finance, project management (up 7 places), Excel and data analysis (up 5 places) are top-10 searches on edX. The WEF lists analytical thinking, AI and tech literacy among the fastest-growing skills to 2030.",
    sell:"Excel for health workers, data analysis for research students, project management for small business owners.",
    keys:["Excel training","data analysis course","project management course"], cats:["research","growth"],
    steps:[
      ["Take Microsoft's free Excel and data paths","Complete one Microsoft Learn path on Excel or Power BI.","https://learn.microsoft.com/en-us/training/"],
      ["Take Google's free career courses","Browse Grow with Google for data and project management.","https://grow.google"],
      ["Build 10 real spreadsheets","Use clinic, school or shop examples people in Ghana recognise.",""],
      ["Sell a workbook plus videos","Spreadsheet templates with short how-to videos.",""]] },
  { id:"subs", name:"Memberships and subscriptions", color:"#A16207", demand:4, ghana:3, fit:4, horizon:"Rising through 2031",
    why:"The global subscription economy is projected at about $2.3T by 2028. Recurring payments turn one-off buyers into steady monthly income, and over 80% of adults in Ghana already use mobile money.",
    sell:"Monthly USMLE question drops, weekly piano lesson club, daily devotional membership, all-apps pass.",
    keys:["membership site","monthly subscription"], cats:["usmle1","piano","prayer","apps"],
    steps:[
      ["Learn recurring payments","Read the Paystack docs on plans and subscriptions.","https://paystack.com/docs"],
      ["Choose one membership","Pick what you can deliver weekly without strain.",""],
      ["Launch to 20 founding members","Offer a founding price for the first month.",""],
      ["Deliver on a fixed day","Same day every week builds trust and keeps members.",""]] },
  { id:"wellness", name:"Health and wellness plans", color:"#15803D", demand:3, ghana:4, fit:4, horizon:"Steady",
    why:"43% of internet users get meal ideas from recipe sites (Statista). Local food guides are rare, which makes Ghanaian meal plans a good niche.",
    sell:"Ghanaian weight-loss meal plans, fitness for shift workers, diabetes-friendly local recipes reviewed by a doctor.",
    keys:["weight loss meal plan","Ghana food","home workout"], cats:["fitness"],
    steps:[
      ["Ground it in guidance","Read WHO's healthy diet fact sheet and base plans on it.","https://www.who.int/news-room/fact-sheets/detail/healthy-diet"],
      ["Build a 4-week plan","Local foods, portions, shopping list and a workout per day.",""],
      ["Test it on yourself","Use your Home Fitness Tracker and share honest results.",""],
      ["Sell plan plus tracker","Bundle the plan with the tracker app.",""]] },
  { id:"music", name:"Sheet music and music lessons", color:"#A21CAF", demand:3, ghana:3, fit:5, horizon:"Steady",
    why:"IMARC sizes digital music content at $23.7B (2024), rising to $48.6B by 2033. Church musicians look for local gospel arrangements that are hard to find.",
    sell:"Ghanaian gospel and hymn arrangements, chord charts, play-along videos.",
    keys:["gospel piano chords","hymn sheet music","piano tutorial"], cats:["piano"],
    steps:[
      ["Learn notation software","Install MuseScore (free) and notate one hymn.","https://musescore.org"],
      ["Arrange 10 songs","Pick songs churches sing most; include chord symbols.",""],
      ["Record play-along videos","One slow, one full speed for each arrangement.",""],
      ["Sell as a volume","Release as Volume 1 and announce Volume 2.",""]] }
];
const TREND_RANGES = [["now 1-d","Today"],["now 7-d","This week"],["today 1-m","This month"],["today 12-m","12 months"],["today 5-y","5 years"]];
const gtUrl = (q, date, geo) => `https://trends.google.com/trends/explore?date=${encodeURIComponent(date)}${geo ? "&geo=" + geo : ""}&q=${encodeURIComponent(q)}`;

/* Store activity, recorded on this device */
const dayKey = d => { const x = d || new Date(); return x.getFullYear() + "-" + String(x.getMonth()+1).padStart(2,"0") + "-" + String(x.getDate()).padStart(2,"0"); };
function track(kind, id){
  S.stats = S.stats || {};
  const k = dayKey(), d = S.stats[k] = S.stats[k] || { v:{}, c:{} };
  d[kind][id] = (d[kind][id] || 0) + 1;
  const keys = Object.keys(S.stats).sort(); while (keys.length > 400) delete S.stats[keys.shift()];
  save();
}
function periodDays(per){ return per === "day" ? 1 : per === "week" ? 7 : 30; }
function activity(per){
  const n = periodDays(per), since = new Date(); since.setDate(since.getDate() - (n - 1)); const from = dayKey(since);
  const score = {}, add = (id, pts) => { score[id] = (score[id] || 0) + pts; };
  Object.entries(S.stats || {}).forEach(([k, d]) => { if (k >= from) { Object.entries(d.v).forEach(([id, c]) => add(id, c)); Object.entries(d.c).forEach(([id, c]) => add(id, c * 3)); } });
  S.orders.filter(o => o.status !== "Rejected" && dayKey(new Date(o.date)) >= from).forEach(o => o.items.forEach(i => add(i.id, 10)));
  return Object.entries(score).map(([id, s]) => ({ p: prod(id), s })).filter(x => x.p && x.p.status !== "hidden").sort((a, b) => b.s - a.s);
}
function series(per){
  const out = [];
  if (per === "month") {
    for (let i = 5; i >= 0; i--) { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() - i); const pre = dayKey(d).slice(0,7);
      out.push({ label: d.toLocaleDateString("en-GB",{month:"short"}), ...sumWhere(k => k.startsWith(pre)) }); }
  } else if (per === "week") {
    for (let i = 7; i >= 0; i--) { const end = new Date(); end.setDate(end.getDate() - i*7); const st = new Date(end); st.setDate(st.getDate() - 6);
      const a = dayKey(st), b = dayKey(end); out.push({ label: st.toLocaleDateString("en-GB",{day:"numeric",month:"short"}), ...sumWhere(k => k >= a && k <= b) }); }
  } else {
    for (let i = 13; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); const k0 = dayKey(d);
      out.push({ label: d.toLocaleDateString("en-GB",{day:"numeric",month:"short"}), ...sumWhere(k => k === k0) }); }
  }
  return out;
}
function sumWhere(test){
  let views = 0, orders = 0;
  Object.entries(S.stats || {}).forEach(([k, d]) => { if (test(k)) views += Object.values(d.v).reduce((a, b) => a + b, 0); });
  S.orders.forEach(o => { if (o.status !== "Rejected" && test(dayKey(new Date(o.date)))) orders++; });
  return { views, orders };
}
function barChart(rows){
  const max = Math.max(1, ...rows.map(r => r.views));
  const maxO = Math.max(1, ...rows.map(r => r.orders));
  return `<div class="tchart" role="img" aria-label="Product views and orders over time">${rows.map(r => `<div class="tcol" title="${esc(r.label)}: ${r.views} views, ${r.orders} orders">
    <div class="tbars"><span class="tb v" style="height:${r.views/max*100}%"></span><span class="tb o" style="height:${r.orders/maxO*100}%"></span></div><span class="tl">${esc(r.label)}</span></div>`).join("")}</div>
    <div class="row" style="gap:16px;font-size:.82rem;margin-top:8px"><span class="row" style="gap:6px"><span class="lg v"></span>Product views</span><span class="row" style="gap:6px"><span class="lg o"></span>Orders (own scale)</span></div>`;
}

let trendPer = "week";
function viewTrending(){
  const list = activity(trendPer);
  const has = list.length > 0;
  const shown = has ? list.slice(0, 12).map(x => x.p) : visibleProducts().filter(p => p.featured && p.status === "available").slice(0, 12);
  const per = { day:"today", week:"this week", month:"this month" }[trendPer];
  const byCat = {}; list.forEach(x => { byCat[x.p.cat] = (byCat[x.p.cat] || 0) + x.s; });
  const topCats = Object.entries(byCat).sort((a, b) => b[1] - a[1]).slice(0, 5);
  return `<section class="banner" style="--c:#C2410C"><div class="wrap"><span class="ic">${icon("growth")}</span><div style="flex:1;min-width:0"><div class="crumbs"><a href="#home">Home</a></div><h1 style="font-size:clamp(1.9rem,4.5vw,3rem)">Trending</h1><p>What people are viewing, adding to cart and buying on the market, ${esc(per)}.</p></div></div></section>
  <section class="wrap section">
    <div class="toolbar"><div class="tabs">${[["day","Today"],["week","This week"],["month","This month"]].map(([v,l]) => `<button class="tab ${v===trendPer?"on":""}" data-act="tper" data-v="${v}">${l}</button>`).join("")}</div>
    <span class="muted" style="font-size:.85rem">${has ? "Ranked by orders, cart adds and views" : "No activity yet in this period, so these are our most popular picks"}</span></div>
    ${topCats.length ? `<div class="chips" style="margin-bottom:18px">${topCats.map(([id]) => { const c = cat(id); return `<a class="chip" href="#cat-${esc(id)}" style="--c:${c.color}"><span class="dot"></span>${esc(c.name)} is hot</a>`; }).join("")}</div>` : ""}
    <div class="grid">${shown.map((p, i) => `<div style="position:relative">${has ? `<span class="rank">#${i+1}</span>` : ""}${card(p)}</div>`).join("")}</div>
  </section>`;
}

/* Operator: Trends & Learning */
let learnOpen = null, oppSort = "overall", trendGeo = "GH";
function learnState(){ S.learn = S.learn || { done:{}, focus:"" }; return S.learn; }
function oppProgress(o){ const L = learnState(); const n = o.steps.filter((s, i) => L.done[o.id + ":" + i]).length; return [n, o.steps.length]; }
function opTrends(){
  const L = learnState();
  const scoreOf = o => oppSort === "ghana" ? o.ghana * 2 + o.demand + o.fit : oppSort === "fit" ? o.fit * 2 + o.demand + o.ghana : o.demand * 2 + o.ghana + o.fit;
  const opps = OPPS.slice().sort((a, b) => scoreOf(b) - scoreOf(a));
  const focus = OPPS.find(o => o.id === L.focus);
  let today = "";
  if (focus) { const i = focus.steps.findIndex((s, j) => !L.done[focus.id + ":" + j]);
    today = i < 0 ? `<p>You've finished every step in <b>${esc(focus.name)}</b>. Pick a new focus below.</p>` :
      `<p class="eyebrow" style="color:var(--gold)">Today's learning task · ${esc(focus.name)}</p><h3 style="margin:6px 0">${esc(focus.steps[i][0])}</h3><p style="opacity:.85">${esc(focus.steps[i][1])}</p>
      <div class="row" style="margin-top:10px">${focus.steps[i][2] ? `<a class="btn btn-gold btn-sm" href="${esc(focus.steps[i][2])}" target="_blank" rel="noopener">Open resource</a>` : ""}<button class="btn btn-line btn-sm" style="color:var(--ink)" data-act="lstep" data-v="${focus.id}:${i}">Mark done</button></div>`; }
  const stars = n => "●".repeat(n) + `<span style="opacity:.25">${"●".repeat(5 - n)}</span>`;
  const rows = activity("month").slice(0, 8);
  return `<div class="stack" style="gap:20px">
    <div class="cta-band" style="grid-template-columns:1fr">${today || `<div><p class="eyebrow" style="color:var(--gold)">Learning Lab</p><h3 style="margin-top:6px">Pick one opportunity to focus on</h3><p>Choose "Focus on this" below and a small learning task will wait for you here every day.</p></div>`}</div>

    <div class="panel stack"><div class="row" style="justify-content:space-between"><h3>Your market's own trends</h3><div class="tabs">${[["day","Daily"],["week","Weekly"],["month","Monthly"]].map(([v,l]) => `<button class="tab ${v===trendPer?"on":""}" data-act="tper" data-v="${v}">${l}</button>`).join("")}</div></div>
      ${barChart(series(trendPer))}
      ${rows.length ? `<div><p class="eyebrow" style="margin:10px 0 6px">Top products in the last 30 days</p>${rows.map(x => `<div class="row" style="justify-content:space-between;padding:6px 0;border-bottom:1px solid var(--line)"><span>${esc(x.p.title)}</span><span class="mono">${x.s} pts</span></div>`).join("")}</div>` : `<p class="muted">No views or orders recorded on this device yet. To see every visitor's activity on your own domain, add a Google Analytics ID in Settings.</p>`}
    </div>

    <div class="row" style="justify-content:space-between"><div><h2 style="font-size:1.5rem">Products in demand to 2031</h2><p class="muted" style="font-size:.88rem;margin-top:4px">Research snapshot: ${RESEARCH_DATE}. Scores are judgements from the evidence shown. Check live demand with the trend buttons.</p></div>
      <div class="row"><select id="oppSort" style="width:auto">${[["overall","Sort: global demand"],["ghana","Sort: demand in Ghana"],["fit","Sort: fit for you"]].map(([v,l]) => `<option value="${v}" ${v===oppSort?"selected":""}>${l}</option>`).join("")}</select>
      <select id="trendGeo" style="width:auto"><option value="GH" ${trendGeo==="GH"?"selected":""}>Trends: Ghana</option><option value="" ${trendGeo===""?"selected":""}>Trends: Worldwide</option><option value="US" ${trendGeo==="US"?"selected":""}>Trends: United States</option><option value="NG" ${trendGeo==="NG"?"selected":""}>Trends: Nigeria</option></select></div></div>

    ${opps.map((o, idx) => { const [d, t] = oppProgress(o); const open = learnOpen === o.id; return `<article class="panel stack opp" style="--c:${o.color};gap:12px">
      <div class="row" style="justify-content:space-between;align-items:flex-start"><div style="flex:1;min-width:220px"><span class="eyebrow">#${idx+1} · ${esc(o.horizon)}</span><h3 style="font-size:1.25rem;margin-top:4px">${esc(o.name)}</h3></div>
        <div class="row" style="gap:14px;font-size:.82rem"><span>Global <span class="stars">${stars(o.demand)}</span></span><span>Ghana <span class="stars">${stars(o.ghana)}</span></span><span>Fit <span class="stars">${stars(o.fit)}</span></span></div></div>
      <p style="font-size:.92rem"><b>Evidence:</b> ${esc(o.why)}</p>
      <p style="font-size:.92rem"><b>What you could sell:</b> ${esc(o.sell)}</p>
      <div class="stack" style="gap:6px"><span class="eyebrow">Live search trends ${trendGeo ? "in " + ({GH:"Ghana",US:"the United States",NG:"Nigeria"}[trendGeo]) : "worldwide"}</span>
        ${o.keys.map(k => `<div class="row" style="gap:6px"><span style="min-width:170px;font-weight:600;font-size:.88rem">${esc(k)}</span>${TREND_RANGES.map(([r,l]) => `<a class="chip" href="${esc(gtUrl(k, r, trendGeo))}" target="_blank" rel="noopener" style="font-size:.76rem;padding:4px 10px">${l}</a>`).join("")}</div>`).join("")}</div>
      <div class="row" style="justify-content:space-between"><div class="row" style="gap:10px;flex:1;min-width:200px"><span class="prog"><span style="width:${d/t*100}%"></span></span><span class="mono">${d}/${t} steps</span></div>
        <div class="row"><button class="btn btn-line btn-sm" data-act="lopen" data-v="${o.id}">${open ? "Hide steps" : "Start learning"}</button>
        <button class="btn ${L.focus===o.id?"btn-ink":"btn-gold"} btn-sm" data-act="lfocus" data-v="${o.id}">${L.focus===o.id?"Current focus":"Focus on this"}</button>
        <button class="btn btn-line btn-sm" data-act="lmake" data-v="${o.id}">Create a product</button></div></div>
      ${open ? `<ol class="lsteps">${o.steps.map((s, i) => { const k = o.id + ":" + i; return `<li class="${L.done[k]?"done":""}"><label class="row" style="gap:10px;align-items:flex-start;flex-wrap:nowrap"><input type="checkbox" data-act="lcheck" data-v="${k}" ${L.done[k]?"checked":""} style="margin-top:4px;width:18px;height:18px"><span><b>${esc(s[0])}</b><br><span class="muted">${esc(s[1])}</span>${s[2] ? `<br><a href="${esc(s[2])}" target="_blank" rel="noopener" style="font-size:.85rem;font-weight:600">Open free resource ↗</a>` : ""}</span></label></li>`; }).join("")}</ol>` : ""}
    </article>`; }).join("")}

    <div class="panel stack"><h3>Sources for this research</h3><ul class="checks" style="font-size:.88rem">
      <li><a href="https://2u.com/newsroom/most-in-demand-skills-2026-ai/" target="_blank" rel="noopener">2U / edX: most in-demand skills, 2026</a></li>
      <li><a href="https://www.imarcgroup.com/africa-edtech-market" target="_blank" rel="noopener">IMARC: Africa EdTech market 2026–2034</a></li>
      <li><a href="https://prnewswire.co.uk/news-releases/revolutionary-growth-projected-for-online-education-market-expanding-to-usd-475-billion-by-2030-with-a-striking-cagr-of-9-1-unveiled-in-technology-industry-report-by-facts-and-factors-301876589.html" target="_blank" rel="noopener">Facts and Factors: online education to 2030</a></li>
      <li><a href="https://www.goldmansachs.com/insights/articles/the-creator-economy-could-approach-half-a-trillion-dollars-by-2027" target="_blank" rel="noopener">Goldman Sachs: creator economy to 2027</a></li>
      <li><a href="https://www.ecfmg.org/news/2026/03/23/imgs-continue-to-strengthen-u-s-health-care-in-2026-residency-match/" target="_blank" rel="noopener">Intealth ECFMG: IMGs in the 2026 Match</a></li>
      <li><a href="https://sellfy.com/sell/digital-products/" target="_blank" rel="noopener">Sellfy: digital products and sales shares, 2026</a></li>
      <li><a href="https://fungies.io/digital-seller-market-analysis-2026-3/" target="_blank" rel="noopener">Fungies: digital seller market 2026</a></li>
      <li><a href="https://thefintechtimes.com/the-fintech-ecosystem-of-ghana-in-2026/" target="_blank" rel="noopener">The Fintech Times: Ghana fintech in 2026</a></li>
    </ul></div>
  </div>`;
}

