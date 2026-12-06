/* Video Studio (owner console) and public Lessons.
   Part of Theo Bampoe Market. Loaded after owner.js and before main.js; shares the global scope.

   - The plan of 1,000+ video concepts per area lives in js/videos.js (VIDEO_PLAN). It is large, so it is
     loaded only when needed (ensurePlan).
   - Theo's changes (renamed topics, status, video link, notes, free-preview flag, added and deleted
     concepts, timetable settings) live in S.studio on his device (localStorage STUDIO_KEY). He can download
     a backup file and restore it on another device.
   - Concepts marked Published + Free preview + with a video link become public lessons. They are sent with
     "Publish changes" (catalog.lessons) and shown on #lessons and on product pages. */

const STUDIO_KEY = "tbm_studio_v1";
const STUDIO_VER = "2026.12.06";
const ST_STATUSES = ["Not started", "Scripting", "Recorded", "Edited", "Published"];
const ST_RANK = { "Edited": 3, "Recorded": 2, "Scripting": 1, "Not started": 0 };
const ST_AREAS = ["piano", "usmle1", "usmle2", "usmle3", "gre", "law", "prayer", "writing", "growth", "fitness"];
let stArea = "piano", stGroup = 0, stQ = "", stStatus = "all", stEdit = null, stLimit = 80, stConfirm = null, lsArea = "all";
let planLoading = false, planCache = {};

function todayISO(){ const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); }
function loadStudio(){
  let d = {};
  try { d = JSON.parse(localStorage.getItem(STUDIO_KEY)) || {}; } catch(e) {}
  return { edits: d.edits || {}, adds: d.adds || [], tt: Object.assign({ perDay: 2, days: [1, 2, 3, 4, 5, 6], start: todayISO(), areas: ST_AREAS.slice() }, d.tt || {}) };
}
S.studio = loadStudio();
S.lessons = S.lessons || ((typeof SAVED_CATALOG !== "undefined" && SAVED_CATALOG && SAVED_CATALOG.lessons) || []);
function saveStudio(){ try { localStorage.setItem(STUDIO_KEY, JSON.stringify(S.studio)); } catch(e) { toast("Your device storage is full. Download a backup."); } }

/* ---------- plan data ---------- */
function ensurePlan(){
  if (typeof VIDEO_PLAN !== "undefined") return true;
  if (!planLoading) {
    planLoading = true;
    const sc = document.createElement("script");
    sc.src = "js/videos.js?v=" + STUDIO_VER;
    sc.onload = () => { planLoading = false; render(); };
    sc.onerror = () => { planLoading = false; toast("Couldn't load the video plan. Check your connection."); };
    document.head.appendChild(sc);
  }
  return false;
}
const vslug = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 80);
const areaName = a => cat(a).name;
function stAreas(){ return ST_AREAS.filter(a => VIDEO_PLAN[a]).concat([...new Set(S.studio.adds.map(x => x.area))].filter(a => !VIDEO_PLAN[a])); }
/* One area's groups and concepts, with stable ids. Cached; cleared when concepts are added. */
function planArea(area){
  if (planCache[area]) return planCache[area];
  const seen = new Set();
  const groups = (VIDEO_PLAN[area] || []).map(([g, s]) => ({ g, items: s.split("|").map(t => {
    let id = area + ":" + vslug(g) + ":" + vslug(t); while (seen.has(id)) id += "-2"; seen.add(id);
    return { id, t0: t, area, g };
  }) }));
  S.studio.adds.filter(x => x.area === area).forEach(x => {
    let grp = groups.find(gr => gr.g === x.g); if (!grp) { grp = { g: x.g, items: [] }; groups.push(grp); }
    grp.items.push({ id: x.id, t0: x.t, area, g: x.g, added: true });
  });
  return planCache[area] = groups;
}
function concept(it){
  const e = S.studio.edits[it.id] || {};
  return { ...it, t: e.t || it.t0, s: e.s || "Not started", u: e.u || "", n: e.n || "", f: !!e.f, d: !!e.d };
}
const liveConcepts = area => planArea(area).flatMap(gr => gr.items).map(concept).filter(c => !c.d);
function setEdit(it, patch){
  const before = JSON.stringify(publicLessons());
  const e = Object.assign(S.studio.edits[it.id] || {}, patch, { area: it.area, g: it.g });
  e.title = e.t || it.t0;
  S.studio.edits[it.id] = e; saveStudio();
  if (JSON.stringify(publicLessons()) !== before) save(true); /* shows "Publish changes" */
}
function findItem(id){ const area = id.split(":")[0]; for (const gr of planArea(area)) { const it = gr.items.find(x => x.id === id); if (it) return it; } return null; }
function publicLessons(){
  return Object.entries(S.studio.edits).filter(([id, e]) => e.s === "Published" && e.f && e.u && !e.d)
    .map(([id, e]) => ({ id, area: e.area, g: e.g, t: e.title || e.t, u: e.u }));
}
function allLessons(){
  const map = new Map((S.lessons || []).map(l => [l.id, l]));
  if (isOwnerDevice() || opUnlocked) publicLessons().forEach(l => map.set(l.id, l));
  return [...map.values()];
}

/* ---------- video links ---------- */
function videoEmbed(u){
  u = String(u || "").trim(); let m;
  if ((m = u.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/))) return { kind: "YouTube", src: `https://www.youtube-nocookie.com/embed/${m[1]}`, thumb: `https://i.ytimg.com/vi/${m[1]}/hqdefault.jpg` };
  if ((m = u.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:.*&)?id=)([\w-]{20,})/))) return { kind: "Google Drive", src: `https://drive.google.com/file/d/${m[1]}/preview` };
  if ((m = u.match(/vimeo\.com\/(?:video\/)?(\d+)/))) return { kind: "Vimeo", src: `https://player.vimeo.com/video/${m[1]}` };
  if (/^https?:\/\//.test(u)) return { kind: "Link", src: u };
  return null;
}
function videoPlayer(u, title){
  const v = videoEmbed(u); if (!v) return "";
  if (v.kind === "Link") return `<a class="btn btn-ink" href="${esc(v.src)}" target="_blank" rel="noopener">Watch: ${esc(title || "video")}</a>`;
  return `<div class="vplayer"><iframe src="${esc(v.src)}" title="${esc(title || "Video")}" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>`;
}

/* ---------- timetable ---------- */
function schedule(maxDays){
  const tt = S.studio.tt, days = [];
  const areas = tt.areas.filter(a => stAreas().includes(a));
  const queues = areas.map(a => liveConcepts(a).filter(c => c.s !== "Published").map((c, i) => [c, i]).sort((x, y) => (ST_RANK[y[0].s] - ST_RANK[x[0].s]) || x[1] - y[1]).map(x => x[0]));
  if (!queues.length || !tt.days.length || tt.perDay < 1) return days;
  const d = new Date((tt.start > todayISO() ? tt.start : todayISO()) + "T12:00:00");
  let r = 0;
  while (days.length < maxDays && queues.some(q => q.length)) {
    if (tt.days.includes(d.getDay())) {
      const items = [];
      while (items.length < tt.perDay && queues.some(q => q.length)) { const q = queues[r++ % queues.length]; if (q.length) items.push(q.shift()); }
      days.push({ date: new Date(d), items });
    }
    d.setDate(d.getDate() + 1);
  }
  return days;
}
const fmtDay = d => d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
const isoDay = d => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

/* ---------- operator tab ---------- */
function opStudio(){
  if (!ensurePlan()) return `<div class="panel"><p>Loading your video plan…</p></div>`;
  const areas = stAreas();
  if (!areas.includes(stArea)) stArea = areas[0];
  const stats = areas.map(a => { const cs = liveConcepts(a); return { a, total: cs.length, pub: cs.filter(c => c.s === "Published").length, wip: cs.filter(c => ST_RANK[c.s] > 0).length }; });
  const totalAll = stats.reduce((x, s) => x + s.total, 0), pubAll = stats.reduce((x, s) => x + s.pub, 0);
  const plan = schedule(8), tt = S.studio.tt, today = todayISO();
  const todayPlan = plan[0] && isoDay(plan[0].date) === today ? plan[0] : null;
  const groups = planArea(stArea);
  if (stGroup >= groups.length) stGroup = 0;
  let rows;
  if (stQ || stStatus !== "all") {
    const q = stQ.toLowerCase();
    rows = liveConcepts(stArea).filter(c => (!q || (c.t + " " + c.g + " " + c.n).toLowerCase().includes(q)) && (stStatus === "all" || c.s === stStatus));
  } else rows = groups[stGroup] ? groups[stGroup].items.map(concept).filter(c => !c.d) : [];
  const shown = rows.slice(0, stLimit);
  const statusSel = c => `<select class="vstat s${ST_STATUSES.indexOf(c.s)}" data-act="st-status" data-id="${esc(c.id)}" aria-label="Status">${ST_STATUSES.map(s => `<option ${s === c.s ? "selected" : ""}>${s}</option>`).join("")}</select>`;
  const row = (c, i) => `<div class="vrow ${stEdit === c.id ? "open" : ""}">
      <span class="vnum">${i + 1}</span>
      <div class="vt"><b>${esc(c.t)}</b>${c.t !== c.t0 ? `<small class="muted">Was: ${esc(c.t0)}</small>` : ""}${(stQ || stStatus !== "all") ? `<small class="muted">${esc(c.g)}</small>` : ""}${c.n ? `<small class="muted">Note: ${esc(c.n.slice(0, 90))}</small>` : ""}</div>
      <div class="vact">${c.u ? `<span class="pill paid" title="${esc(c.u)}">Video${c.f ? " · free" : ""}</span>` : ""}${statusSel(c)}<button class="btn btn-line btn-sm" data-act="st-edit" data-id="${esc(c.id)}">${stEdit === c.id ? "Close" : "Edit"}</button></div>
      ${stEdit === c.id ? editor(c) : ""}
    </div>`;
  const editor = c => `<form class="veditor" data-form="st-save" data-id="${esc(c.id)}">
      <label class="f">Topic or title<input type="text" name="t" value="${esc(c.t)}" required></label>
      <div class="row"><label class="f" style="flex:1;min-width:160px">Status<select name="s">${ST_STATUSES.map(s => `<option ${s === c.s ? "selected" : ""}>${s}</option>`).join("")}</select></label>
        <label class="f" style="flex:3;min-width:220px">Video link<small>Paste the YouTube, Google Drive or Vimeo link after you upload</small><input type="url" name="u" value="${esc(c.u)}" placeholder="https://youtu.be/…"></label></div>
      <div class="row"><a class="btn btn-line btn-sm" href="https://studio.youtube.com/" target="_blank" rel="noopener">Upload on YouTube ↗</a><a class="btn btn-line btn-sm" href="https://drive.google.com/drive/my-drive" target="_blank" rel="noopener">Upload to Google Drive ↗</a></div>
      <label class="f">Notes and script points<textarea name="n" rows="3" placeholder="Key points, references, filming notes">${esc(c.n)}</textarea></label>
      <label class="check"><input type="checkbox" name="f" ${c.f ? "checked" : ""}> Free preview: show this video to visitors on the Lessons page once it's Published</label>
      ${c.u ? videoPlayer(c.u, c.t) : ""}
      <div class="row"><button class="btn btn-gold" type="submit">Save</button>${c.t !== c.t0 ? `<button class="btn btn-line" type="button" data-act="st-reset" data-id="${esc(c.id)}">Use original title</button>` : ""}<button class="btn btn-line" type="button" data-act="st-del" data-id="${esc(c.id)}">Delete topic</button></div>
    </form>`;
  const deleted = planArea(stArea).flatMap(g => g.items).map(concept).filter(c => c.d);
  return `<div class="stack" style="gap:18px">
    <div class="panel stack">
      <div class="row" style="justify-content:space-between"><h3>Video Studio</h3><span class="muted">${pubAll.toLocaleString()} of ${totalAll.toLocaleString()} videos published</span></div>
      <p class="muted">Every topic you can film, 1,000+ per area. Rename any topic, set its status as you go, paste the video link after you upload, and tick <b>Free preview</b> to show it to visitors.</p>
      <div class="vareas">${stats.map(s => `<button class="varea ${s.a === stArea ? "on" : ""}" data-act="st-area" data-v="${esc(s.a)}" style="--c:${cat(s.a).color}"><b>${esc(areaName(s.a))}</b><span>${s.pub} / ${s.total.toLocaleString()}${s.wip ? ` · ${s.wip} in progress` : ""}</span><i style="width:${s.total ? Math.max(2, Math.round(s.pub / s.total * 100)) : 0}%"></i></button>`).join("")}</div>
    </div>

    <div class="panel stack">
      <div class="row" style="justify-content:space-between"><h3>${todayPlan ? "Today's videos" : plan.length ? "Next filming day: " + fmtDay(plan[0].date) : "Timetable"}</h3><span class="muted">${tt.perDay} a day · ${tt.days.length} days a week</span></div>
      ${plan.length ? `<ol class="vtoday">${plan[0].items.map(c => `<li><span class="cat-label" style="--c:${cat(c.area).color}">${esc(areaName(c.area))}</span> <b>${esc(c.t)}</b> <span class="muted">${esc(c.s)}</span> <button class="btn btn-line btn-sm" data-act="st-jump" data-id="${esc(c.id)}">Open</button></li>`).join("")}</ol>
        <details><summary>Next 7 filming days</summary><div class="vweek">${plan.slice(1).map(day => `<div><b>${fmtDay(day.date)}</b>${day.items.map(c => `<span>${esc(areaName(c.area))}: ${esc(c.t)}</span>`).join("")}</div>`).join("")}</div></details>` : `<p class="muted">Pick at least one area and one day below.</p>`}
      <details><summary>Change the timetable</summary>
        <form class="stack" data-form="st-tt" style="margin-top:10px">
          <div class="row"><label class="f">Videos per day<input type="number" name="perDay" min="1" max="20" value="${tt.perDay}"></label><label class="f">Start date<input type="date" name="start" value="${esc(tt.start)}"></label></div>
          <div><b>Filming days</b><div class="row">${["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((n, i) => `<label class="check"><input type="checkbox" name="day${i}" ${tt.days.includes(i) ? "checked" : ""}> ${n}</label>`).join("")}</div></div>
          <div><b>Areas in the rotation</b><div class="row">${areas.map(a => `<label class="check"><input type="checkbox" name="area_${esc(a)}" ${tt.areas.includes(a) ? "checked" : ""}> ${esc(areaName(a))}</label>`).join("")}</div></div>
          <p class="muted" style="font-size:.9rem">Topics you've started (Scripting, Recorded, Edited) come first. Published ones drop off, so the plan moves forward as you work.</p>
          <div><button class="btn btn-gold" type="submit">Save timetable</button></div>
        </form></details>
    </div>

    <div class="panel stack">
      <div class="row" style="justify-content:space-between"><h3>${esc(areaName(stArea))} topics</h3>
        <div class="row"><button class="btn btn-line btn-sm" data-act="st-csv" data-v="area">Download this area (CSV)</button><button class="btn btn-line btn-sm" data-act="st-csv" data-v="all">Download all (CSV)</button></div></div>
      <form class="row" data-form="st-find" style="align-items:end">
        <label class="f" style="flex:2;min-width:180px">Search this area<input type="text" name="q" value="${esc(stQ)}" placeholder="e.g. heart, comma, D major"></label>
        <label class="f" style="flex:1;min-width:140px">Status<select name="status"><option value="all">All</option>${ST_STATUSES.map(s => `<option ${s === stStatus ? "selected" : ""}>${s}</option>`).join("")}</select></label>
        <button class="btn btn-ink" type="submit">Find</button>${stQ || stStatus !== "all" ? `<button class="btn btn-line" type="button" data-act="st-clear">Clear</button>` : ""}
      </form>
      ${stQ || stStatus !== "all" ? `<p class="muted">${rows.length} match${rows.length === 1 ? "" : "es"}</p>` : `<label class="f">Topic group<select id="stGroupSel">${groups.map((g, i) => `<option value="${i}" ${i === stGroup ? "selected" : ""}>${esc(g.g)} (${g.items.map(concept).filter(c => !c.d).length})</option>`).join("")}</select></label>`}
      <div class="vlist">${shown.map(row).join("") || `<p class="muted">Nothing here yet.</p>`}</div>
      ${rows.length > shown.length ? `<button class="btn btn-line" data-act="st-more">Show more (${rows.length - shown.length} left)</button>` : ""}
      <form class="row" data-form="st-add" style="align-items:end;border-top:1px solid var(--line);padding-top:14px">
        <label class="f" style="flex:3;min-width:200px">Add your own topic<input type="text" name="t" required placeholder="New video topic"></label>
        <label class="f" style="flex:2;min-width:160px">Group<input type="text" name="g" list="stGroupList" value="${esc(groups[stGroup] ? groups[stGroup].g : "My topics")}"></label>
        <datalist id="stGroupList">${groups.map(g => `<option value="${esc(g.g)}">`).join("")}</datalist>
        <button class="btn btn-gold" type="submit">Add</button>
      </form>
      ${deleted.length ? `<details><summary>Deleted topics in this area (${deleted.length})</summary><div class="stack" style="gap:6px;margin-top:8px">${deleted.map(c => `<div class="row" style="justify-content:space-between"><span>${esc(c.t)}</span><button class="btn btn-line btn-sm" data-act="st-undel" data-id="${esc(c.id)}">Restore</button></div>`).join("")}</div></details>` : ""}
    </div>

    <div class="panel stack">
      <h3>Back up and move devices</h3>
      <p class="muted">Your studio work is saved on this device. Download a backup now and then, and restore it on your phone or another computer. Free-preview videos reach visitors when you press <b>Publish changes</b> (owner backend), and you can always see them on <a href="#lessons">Lessons</a>.</p>
      <div class="row"><button class="btn btn-ink" data-act="st-backup">Download backup</button><label class="btn btn-line" style="cursor:pointer">Restore from backup<input type="file" id="stRestore" accept=".json,application/json" hidden></label></div>
    </div>
  </div>`;
}

/* ---------- public lessons page ---------- */
function viewLessons(){
  const ls = allLessons();
  const areas = [...new Set(ls.map(l => l.area))];
  const list = ls.filter(l => lsArea === "all" || l.area === lsArea);
  return `<div class="wrap section">
    <p class="eyebrow">Free lessons</p><h1>Watch and learn</h1>
    <p class="muted" style="max-width:62ch">Free video lessons from ${esc(S.settings.owner)}: piano and music, USMLE, GRE, law, writing, prayer, personal growth and fitness. New lessons are added every week.</p>
    ${areas.length > 1 ? `<div class="chips">${["all", ...areas].map(a => `<button class="chip ${a === lsArea ? "on" : ""}" data-act="ls-area" data-v="${esc(a)}" style="--c:${a === "all" ? "#151821" : cat(a).color}"><span class="dot"></span>${a === "all" ? "All" : esc(areaName(a))}</button>`).join("")}</div>` : ""}
    ${list.length ? `<div class="lgrid">${list.map(l => { const v = videoEmbed(l.u); return `<a class="lcard" href="#lesson-${encodeURIComponent(l.id)}">${v && v.thumb ? `<img src="${esc(v.thumb)}" alt="" loading="lazy">` : `<div class="lph" style="--c:${cat(l.area).color}">▶</div>`}<span class="cat-label" style="--c:${cat(l.area).color}">${esc(areaName(l.area))}</span><b>${esc(l.t)}</b><small class="muted">${esc(l.g || "")}</small></a>`; }).join("")}</div>`
      : `<div class="panel"><p>The first lessons are being recorded. Check back soon, or <a href="#categories">browse the shop</a>.</p></div>`}
  </div>`;
}
function viewLesson(id){
  const l = allLessons().find(x => x.id === decodeURIComponent(id));
  if (!l) return viewNotFound();
  const more = allLessons().filter(x => x.area === l.area && x.id !== l.id).slice(0, 6);
  const shop = visibleProducts().filter(p => inCat(p, l.area)).slice(0, 4);
  return `<div class="wrap section stack" style="gap:18px">
    <div class="crumbs muted"><a href="#lessons">Lessons</a> / ${esc(areaName(l.area))}</div>
    <h1 style="font-size:clamp(1.6rem,4vw,2.4rem)">${esc(l.t)}</h1>
    ${videoPlayer(l.u, l.t)}
    <div class="row"><button class="btn btn-line" data-act="ai-open" data-q="Explain ${esc(l.t)}">Ask AI about this</button><a class="btn btn-ink" href="#cat-${esc(l.area)}">More in ${esc(areaName(l.area))}</a></div>
    ${more.length ? `<h2>More lessons</h2><div class="lgrid">${more.map(m => `<a class="lcard" href="#lesson-${encodeURIComponent(m.id)}"><b>${esc(m.t)}</b><small class="muted">${esc(m.g || "")}</small></a>`).join("")}</div>` : ""}
    ${shop.length ? `<h2>Go deeper</h2><div class="grid">${shop.map(card).join("")}</div>` : ""}
  </div>`;
}

/* ---------- actions ---------- */
function download(name, text, type){
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name;
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}
function studioCSV(which){
  const dates = {}; schedule(100000).forEach(day => day.items.forEach(c => dates[c.id] = isoDay(day.date)));
  const q = s => `"${String(s ?? "").replace(/"/g, '""')}"`;
  const lines = [["Area", "#", "Group", "Topic", "Original topic", "Status", "Planned date", "Video link", "Free preview", "Notes"].map(q).join(",")];
  (which === "all" ? stAreas() : [stArea]).forEach(a => liveConcepts(a).forEach((c, i) => lines.push([areaName(a), i + 1, c.g, c.t, c.t0, c.s, dates[c.id] || "", c.u, c.f ? "Yes" : "", c.n].map(q).join(","))));
  download(`video-plan-${which === "all" ? "all-areas" : stArea}-${todayISO()}.csv`, "﻿" + lines.join("\r\n"), "text/csv");
}
function studioClick(a, id, v, el){
  if (a === "st-area") { stArea = v; stGroup = 0; stEdit = null; stLimit = 80; stQ = ""; stStatus = "all"; render(); }
  else if (a === "st-edit") { stEdit = stEdit === id ? null : id; render(); }
  else if (a === "st-more") { stLimit += 80; render(); }
  else if (a === "st-clear") { stQ = ""; stStatus = "all"; stLimit = 80; render(); }
  else if (a === "st-jump") { const it = findItem(id); if (!it) return; stArea = it.area; stQ = ""; stStatus = "all"; stGroup = Math.max(0, planArea(it.area).findIndex(g => g.g === it.g)); const idx = planArea(it.area)[stGroup].items.findIndex(x => x.id === id); stLimit = Math.max(80, idx + 1); stEdit = id; render(); setTimeout(() => { const o = document.querySelector(".vrow.open"); if (o) o.scrollIntoView({ behavior: "smooth", block: "center" }); }, 30); }
  else if (a === "st-reset") { const e = S.studio.edits[id]; if (e) { delete e.t; e.title = (findItem(id) || {}).t0; saveStudio(); } render(); }
  else if (a === "st-del") {
    if (stConfirm !== id) { stConfirm = id; el.textContent = "Tap again to delete"; return; }
    const it = findItem(id); stConfirm = null; stEdit = null;
    if (it && it.added) { S.studio.adds = S.studio.adds.filter(x => x.id !== id); delete S.studio.edits[id]; planCache = {}; }
    else if (it) setEdit(it, { d: true });
    saveStudio(); toast("Topic deleted"); render();
  }
  else if (a === "st-undel") { const it = findItem(id); if (it) setEdit(it, { d: false }); toast("Topic restored"); render(); }
  else if (a === "st-csv") studioCSV(v);
  else if (a === "st-backup") download(`video-studio-backup-${todayISO()}.json`, JSON.stringify({ kind: "tbm-video-studio", saved: new Date().toISOString(), studio: S.studio }, null, 1), "application/json");
  else if (a === "ls-area") { lsArea = v; render(); }
}
function studioChange(el){
  if (el.dataset.act === "st-status") { const it = findItem(el.dataset.id); if (it) { setEdit(it, { s: el.value }); toast(`${el.value}: ${concept(it).t}`); render(); } return true; }
  if (el.id === "stGroupSel") { stGroup = Number(el.value); stEdit = null; stLimit = 80; render(); return true; }
  if (el.id === "stRestore" && el.files && el.files[0]) {
    el.files[0].text().then(txt => {
      const d = JSON.parse(txt);
      if (!d || d.kind !== "tbm-video-studio" || !d.studio) throw new Error("bad");
      S.studio = { edits: d.studio.edits || {}, adds: d.studio.adds || [], tt: Object.assign(loadStudio().tt, d.studio.tt || {}) };
      planCache = {}; saveStudio(); toast("Backup restored"); render();
    }).catch(() => toast("That file isn't a Video Studio backup."));
    return true;
  }
  return false;
}
function studioSubmit(kind, d, f){
  if (kind === "st-save") {
    const it = findItem(f.dataset.id); if (!it) return;
    const u = (d.u || "").trim();
    if (u && !/^https?:\/\//.test(u)) { toast("Paste a full link starting with https://"); return; }
    setEdit(it, { t: d.t.trim() === it.t0 ? undefined : d.t.trim(), s: d.s, u, n: (d.n || "").trim(), f: !!d.f });
    if (d.f && d.s === "Published" && u) toast("Saved. Press Publish changes to show it to visitors."); else toast("Saved");
    stEdit = null; render();
  }
  else if (kind === "st-find") { stQ = (d.q || "").trim(); stStatus = d.status || "all"; stLimit = 80; stEdit = null; render(); }
  else if (kind === "st-add") {
    const t = d.t.trim(), g = (d.g || "").trim() || "My topics";
    const id = stArea + ":mine:" + Date.now().toString(36);
    S.studio.adds.push({ id, area: stArea, g, t }); planCache = {}; saveStudio();
    const groups = planArea(stArea); stGroup = groups.findIndex(x => x.g === g); stQ = ""; stStatus = "all"; stLimit = 100000;
    toast("Topic added"); render();
  }
  else if (kind === "st-tt") {
    const days = [0, 1, 2, 3, 4, 5, 6].filter(i => d["day" + i]);
    const areas = stAreas().filter(a => d["area_" + a]);
    S.studio.tt = { perDay: Math.max(1, Math.min(20, Number(d.perDay) || 1)), start: d.start || todayISO(), days, areas };
    saveStudio(); toast("Timetable saved"); render();
  }
}
