/* Free USMLE Step 1 mock test and the Leads tab.
   Part of Theo Bampoe Market. Scripts load in this order: config.js, catalog.js, app.js, trends.js, mock.js, main.js.
   They share one global scope, so names defined in an earlier file can be used in a later one. */
/* =================== FREE STEP 1 MOCK =================== */
/* Row: subject, stem, options (A–E), correct index, explanation */
const MOCK_Q = [
 ["Biochemistry","A 6-month-old boy has a protruding abdomen and hepatomegaly. Between feeds he develops hypoglycaemia. Laboratory studies show lactic acidosis, hyperuricaemia and hypertriglyceridaemia. A deficiency of which enzyme is most likely?",
  ["Glucose-6-phosphatase","Lysosomal acid alpha-glucosidase","Glycogen debranching enzyme","Muscle glycogen phosphorylase","Glucocerebrosidase"],0,
  "This is von Gierke disease (type I glycogen storage disease). Without glucose-6-phosphatase the liver cannot release free glucose, so fasting causes severe hypoglycaemia, with lactic acidosis, high uric acid and high triglycerides. Acid alpha-glucosidase deficiency (Pompe) causes cardiomegaly; debranching enzyme deficiency (Cori) gives milder hypoglycaemia with normal lactate."],
 ["Pharmacology","A 54-year-old woman on long-term warfarin for atrial fibrillation starts rifampin for latent tuberculosis. Two weeks later her INR has fallen from 2.6 to 1.4. What best explains this change?",
  ["Induction of hepatic cytochrome P450 enzymes","Inhibition of hepatic cytochrome P450 enzymes","Displacement of warfarin from albumin","Increased dietary vitamin K absorption","Reduced renal excretion of warfarin"],0,
  "Rifampin is a strong inducer of CYP450 enzymes (including CYP2C9, which clears warfarin). Faster metabolism lowers warfarin levels and the INR falls. Inhibitors such as fluconazole or amiodarone do the opposite and raise the INR."],
 ["Microbiology","A 24-year-old man had a splenectomy after a motorbike accident. He is most at risk of overwhelming sepsis from which organism?",
  ["Streptococcus pneumoniae","Staphylococcus aureus","Clostridioides difficile","Candida albicans","Pseudomonas aeruginosa"],0,
  "The spleen clears encapsulated bacteria through opsonisation and IgM production. After splenectomy, Streptococcus pneumoniae is the most common cause of overwhelming post-splenectomy infection; Haemophilus influenzae type b and Neisseria meningitidis are the others to vaccinate against."],
 ["Immunology","Extracellular antigens taken up by dendritic cells are processed and presented to which cells, on which molecule?",
  ["CD4+ T cells on MHC class II","CD8+ T cells on MHC class II","CD4+ T cells on MHC class I","CD8+ T cells on MHC class I","Natural killer cells on MHC class II"],0,
  "Rule of 8: MHC II × CD4 = 8, MHC I × CD8 = 8. Antigen-presenting cells load extracellular (endocytosed) antigen onto MHC class II for CD4+ helper T cells. Intracellular antigen goes on MHC class I to CD8+ cytotoxic T cells."],
 ["Genetics","A newborn girl has a small jaw, low-set ears, clenched fists with overlapping fingers, rocker-bottom feet and a ventricular septal defect. Which karyotype is most likely?",
  ["47,XX,+18","47,XX,+21","47,XX,+13","45,X","47,XXX"],0,
  "Clenched fists with overlapping fingers, rocker-bottom feet and micrognathia point to Edwards syndrome (trisomy 18). Trisomy 13 (Patau) features cleft lip and palate, holoprosencephaly and polydactyly; trisomy 21 features a flat face, single palmar crease and duodenal atresia."],
 ["Renal & acid–base","A 3-year-old is brought in confused after drinking from a bottle in the garage. Labs show a high anion gap metabolic acidosis, a high osmolar gap and calcium oxalate crystals in the urine. Which treatment acts on the enzyme that produces the toxic metabolites?",
  ["Fomepizole","N-acetylcysteine","Sodium bicarbonate alone","Activated charcoal","Naloxone"],0,
  "Ethylene glycol (antifreeze) is metabolised by alcohol dehydrogenase to glycolic and oxalic acids, which cause the acidosis and oxalate crystals that injure the kidney. Fomepizole inhibits alcohol dehydrogenase. Bicarbonate treats acidosis but not its cause; N-acetylcysteine is for paracetamol."],
 ["Physiology","A dehydrated patient receives a 1 L bolus of normal saline, and her stroke volume rises. Which change is mainly responsible?",
  ["Increased left ventricular end-diastolic volume","Decreased afterload","Increased myocardial contractility","Decreased heart rate","Increased systemic vascular resistance"],0,
  "By the Frank–Starling mechanism, more venous return raises end-diastolic volume (preload), stretches the sarcomeres towards their optimal length and increases the force of contraction, so stroke volume rises. Contractility is a property independent of preload."],
 ["Pathology","A 62-year-old man dies 2 days after a myocardial infarction. Histology of the infarcted area would show which pattern of necrosis?",
  ["Coagulative necrosis","Liquefactive necrosis","Caseous necrosis","Fat necrosis","Fibrinoid necrosis"],0,
  "Ischaemic injury in most solid organs, including the heart and kidney, causes coagulative necrosis: cell outlines are preserved while nuclei disappear. The brain is the exception, where infarcts undergo liquefactive necrosis. Caseous necrosis is typical of tuberculosis."],
 ["Haematology","A 45-year-old strict vegan has fatigue, numbness of both feet and reduced vibration sense. Blood count shows a macrocytic anaemia with hypersegmented neutrophils. Which pair of results is expected?",
  ["Raised methylmalonic acid and raised homocysteine","Normal methylmalonic acid and raised homocysteine","Raised methylmalonic acid and normal homocysteine","Normal methylmalonic acid and normal homocysteine","Low methylmalonic acid and low homocysteine"],0,
  "Vitamin B12 deficiency raises both methylmalonic acid and homocysteine, and causes neurological damage to the dorsal columns. Folate deficiency raises homocysteine only, with normal methylmalonic acid and no neurological signs. Vegans lack dietary B12 because it comes from animal foods."],
 ["Pharmacology","A patient with heart failure is started on furosemide. Which effect on calcium is expected?",
  ["Increased urinary calcium excretion","Decreased urinary calcium excretion","Increased intestinal calcium absorption","No change in calcium handling","Increased calcium reabsorption in the distal tubule"],0,
  "Loops lose calcium: furosemide blocks the Na-K-2Cl cotransporter in the thick ascending limb, which removes the positive luminal charge that drives paracellular calcium and magnesium reabsorption. Thiazides do the opposite and decrease urinary calcium."],
 ["Endocrine","A 19-year-old with type 1 diabetes presents in diabetic ketoacidosis. Before treatment, which potassium finding is most typical?",
  ["Normal or high serum potassium despite low total body potassium","Low serum potassium and low total body potassium","High serum potassium and high total body potassium","Low serum potassium and high total body potassium","Potassium is unaffected in ketoacidosis"],0,
  "Insulin deficiency and acidosis shift potassium out of cells, so serum potassium is often normal or high, while osmotic diuresis has drained total body potassium. Insulin drives potassium back into cells, so it must be monitored and replaced during treatment."],
 ["Neurology","A 35-year-old woman wakes with weakness of the whole right side of her face. She cannot wrinkle her right forehead or close her right eye. Where is the lesion?",
  ["Right facial nerve, lower motor neuron","Left motor cortex","Right motor cortex","Left internal capsule","Right trigeminal nerve"],0,
  "Weakness of the whole half of the face, forehead included, means a lower motor neuron lesion of the facial nerve on the same side, as in Bell's palsy. An upper motor neuron lesion (cortex or internal capsule) on the opposite side spares the forehead, which has input from both hemispheres."],
 ["Biostatistics","A new test is tried on 100 people with a disease and 200 without. It is positive in 90 of those with the disease and in 40 of those without. What is its sensitivity?",
  ["90%","80%","69%","94%","10%"],0,
  "Sensitivity = true positives ÷ all with disease = 90 ÷ 100 = 90%. Specificity = 160 ÷ 200 = 80%. Positive predictive value = 90 ÷ 130 ≈ 69%. Negative predictive value = 160 ÷ 170 ≈ 94%."],
 ["Microbiology","A 70-year-old woman develops profuse watery diarrhoea and fever 6 days after starting clindamycin. Stool tests are positive for Clostridioides difficile toxin. Which treatment is most appropriate?",
  ["Oral vancomycin","Intravenous vancomycin","Ciprofloxacin","Loperamide","Continuing clindamycin"],0,
  "C. difficile infection is treated with oral vancomycin (or fidaxomicin). Intravenous vancomycin does not reach the colon lumen. Stop the offending antibiotic when possible; antimotility drugs such as loperamide should be avoided."],
 ["Pharmacology","A farmer collapses after spraying an organophosphate pesticide. He has pinpoint pupils, sweating, salivation and muscle twitching. Besides atropine, he receives pralidoxime. How does pralidoxime work?",
  ["It regenerates acetylcholinesterase","It blocks muscarinic receptors","It blocks nicotinic receptors at the neuromuscular junction","It inhibits acetylcholine release","It increases acetylcholine synthesis"],0,
  "Organophosphates irreversibly inhibit acetylcholinesterase. Pralidoxime regenerates the enzyme if given before 'ageing' occurs, which helps reverse both muscarinic and nicotinic effects. Atropine blocks muscarinic receptors only, so it does not fix muscle weakness."],
 ["Biochemistry","A man who eats almost no fruit or vegetables has bleeding gums, poor wound healing and corkscrew hairs. The deficient vitamin is a cofactor for which step of collagen synthesis?",
  ["Hydroxylation of proline and lysine","Glycosylation of hydroxylysine","Cleavage of procollagen peptides","Cross-linking by lysyl oxidase","Formation of the triple helix"],0,
  "This is scurvy. Vitamin C is needed by prolyl and lysyl hydroxylases to hydroxylate proline and lysine residues in the rough endoplasmic reticulum. Without it, collagen is unstable. Lysyl oxidase needs copper, which is deficient in Menkes disease."],
 ["Physiology","A patient is found unresponsive after an opioid overdose. Arterial blood gas shows a low PaO2 and a high PaCO2 with a normal alveolar–arterial (A–a) gradient. What is the cause of the hypoxaemia?",
  ["Hypoventilation","Ventilation–perfusion mismatch","Right-to-left shunt","Diffusion limitation","Pulmonary embolism"],0,
  "When the A–a gradient is normal, the lung itself is working: hypoxaemia comes from low alveolar oxygen, as with hypoventilation (opioids) or high altitude. V/Q mismatch, shunt and diffusion limitation all widen the A–a gradient."],
 ["Immunology","Two days after clearing bush, a man develops an itchy, blistering rash where plants touched his arms. Which type of hypersensitivity is this?",
  ["Type IV, delayed (T-cell mediated)","Type I, immediate (IgE mediated)","Type II, cytotoxic (antibody mediated)","Type III, immune complex","None; it is an irritant reaction"],0,
  "Allergic contact dermatitis, as with poison ivy, is a type IV delayed hypersensitivity reaction driven by sensitised T cells, appearing 48–72 hours after exposure. Type I is immediate (minutes), as in anaphylaxis or hay fever."],
 ["Renal & acid–base","A 4-year-old boy has generalised oedema and heavy proteinuria. Kidney biopsy looks normal on light microscopy, but electron microscopy shows effacement of podocyte foot processes. What is the diagnosis?",
  ["Minimal change disease","Membranous nephropathy","Post-streptococcal glomerulonephritis","IgA nephropathy","Focal segmental glomerulosclerosis"],0,
  "Minimal change disease is the commonest cause of nephrotic syndrome in children: normal light microscopy, effaced foot processes on electron microscopy, and a good response to steroids. FSGS shows segmental scarring on light microscopy and is commoner in adults."],
 ["Pharmacology","A 58-year-old woman started lisinopril for hypertension. Six weeks later she has a persistent dry cough. What causes it?",
  ["Accumulation of bradykinin","Increased angiotensin II","Aldosterone excess","Beta-2 receptor blockade","Hyperkalaemia"],0,
  "ACE also breaks down bradykinin. Blocking ACE lets bradykinin build up, causing dry cough and, rarely, angioedema. Switching to an angiotensin II receptor blocker such as losartan usually stops the cough, because ARBs don't affect bradykinin."]
];
const MOCK_RECO = { "Biochemistry":"s1-mnem", "Pharmacology":"s1-mnem", "Microbiology":"s1-mnem", "Immunology":"s1-mnem", "Genetics":"s1-mnem", "Renal & acid–base":"s1-labs", "Physiology":"s1-qbank", "Pathology":"s1-qbank", "Haematology":"s1-b9b12", "Endocrine":"s1-labs", "Neurology":"s1-qbank", "Biostatistics":"s3-abstracts" };
/* Options are shuffled per visitor (same order for the whole sitting); answers are checked by text */
let MOCK = null;
function mockNew(){
  const order = MOCK_Q.map((q, i) => { const idx = q[2].map((_, j) => j); for (let k = idx.length - 1; k > 0; k--) { const r = Math.floor(Math.random() * (k + 1)); [idx[k], idx[r]] = [idx[r], idx[k]]; } return idx; });
  MOCK = { stage:"intro", i:0, ans:{}, order, start:null, lead:null };
}
function mockScore(){
  let ok = 0; const by = {};
  MOCK_Q.forEach((q, i) => { const s = q[0]; by[s] = by[s] || [0, 0]; by[s][1]++; if (MOCK.ans[i] === q[3]) { ok++; by[s][0]++; } });
  const weak = Object.entries(by).sort((a, b) => a[1][0]/a[1][1] - b[1][0]/b[1][1]).filter(([, v]) => v[0] < v[1]).map(([s]) => s);
  return { ok, total: MOCK_Q.length, pct: Math.round(ok / MOCK_Q.length * 100), by, weak };
}
function viewMock(){
  if (!MOCK) mockNew();
  const L = String.fromCharCode;
  const head = `<section class="banner" style="--c:#DC2626"><div class="wrap"><span class="ic">${icon("pulse")}</span><div style="flex:1;min-width:0"><div class="crumbs"><a href="#home">Home</a> / <a href="#cat-usmle1">USMLE Step 1</a></div><h1 style="font-size:clamp(1.9rem,4.5vw,3rem)">Free USMLE Step 1 Mock</h1><p>20 single-best-answer questions across 12 subjects. About 25 minutes. Get your score by subject and an explanation for every answer.</p></div></div></section>`;
  if (MOCK.stage === "intro") return head + `<section class="wrap section" style="max-width:820px"><div class="panel stack" style="gap:14px;padding:26px">
    <h2>Before you start</h2><ul class="checks"><li>One question at a time. You can go back and change answers before you finish.</li><li>Aim for about 75 seconds per question, as in the real exam.</li><li>At the end, leave your WhatsApp number to see your score, your weakest subjects and all 20 explanations.</li></ul>
    <p class="muted" style="font-size:.85rem">Written by ${esc(S.settings.owner)} for practice. Not affiliated with the USMLE, NBME or FSMB.</p>
    <button class="btn btn-gold" data-act="mstart" style="align-self:flex-start">Start the mock</button></div></section>`;
  if (MOCK.stage === "q") {
    const i = MOCK.i, q = MOCK_Q[i], ord = MOCK.order[i], answered = Object.keys(MOCK.ans).length;
    return head + `<section class="wrap section" style="max-width:820px"><div class="row" style="justify-content:space-between;margin-bottom:12px"><span class="eyebrow">Question ${i+1} of ${MOCK_Q.length} · ${esc(q[0])}</span><span class="mono">${answered}/${MOCK_Q.length} answered</span></div>
      <div class="prog" style="max-width:none;--c:#DC2626;margin-bottom:18px"><span style="width:${(i+1)/MOCK_Q.length*100}%"></span></div>
      <div class="panel stack" style="gap:14px;padding:24px"><p style="font-size:1.05rem;line-height:1.6">${esc(q[1])}</p>
        <div class="stack" style="gap:8px">${ord.map((oi, pos) => `<button class="mopt ${MOCK.ans[i]===oi?"on":""}" data-act="mans" data-v="${oi}"><b>${L(65+pos)}.</b> ${esc(q[2][oi])}</button>`).join("")}</div>
        <div class="row" style="justify-content:space-between;margin-top:6px"><button class="btn btn-line btn-sm" data-act="mprev" ${i===0?"disabled":""}>Previous</button>
          ${i < MOCK_Q.length - 1 ? `<button class="btn btn-ink btn-sm" data-act="mnext">Next</button>` : `<button class="btn btn-gold" data-act="mfinish">Finish and see my score</button>`}</div>
      </div>
      <div class="row" style="gap:6px;margin-top:16px">${MOCK_Q.map((_, j) => `<button class="mdot ${j===i?"cur":""} ${MOCK.ans[j]!==undefined?"done":""}" data-act="mgo" data-v="${j}" aria-label="Question ${j+1}">${j+1}</button>`).join("")}</div></section>`;
  }
  if (MOCK.stage === "lead") {
    const left = MOCK_Q.length - Object.keys(MOCK.ans).length;
    return head + `<section class="wrap section" style="max-width:640px"><form class="panel stack" data-form="mlead" style="gap:14px;padding:26px">
      <h2>Your score is ready</h2><p class="muted">${left ? `You left ${left} question${left===1?"":"s"} blank; they count as wrong. ` : ""}Enter your details to see your score by subject and every explanation. We'll also send study tips on WhatsApp; reply STOP any time.</p>
      <div class="form-grid">
        <label class="f">First name<input type="text" id="mlName" name="name" required autocomplete="given-name"></label>
        <label class="f">WhatsApp number<input type="tel" id="mlPhone" name="phone" required autocomplete="tel"></label>
        <label class="f">Email (optional)<input type="email" id="mlEmail" name="email" autocomplete="email"></label>
        <label class="f">Preparing for<select id="mlStep" name="step"><option>Step 1</option><option>Step 2 CK</option><option>Step 3</option><option>Not started yet</option><option>Medical school exams</option></select></label>
      </div>
      <button class="btn btn-gold" type="submit">Show my score</button>
      <button type="button" class="btn btn-line btn-sm" data-act="mback" style="align-self:flex-start">Go back to the questions</button></form></section>`;
  }
  const r = mockScore();
  const recIds = [...new Set(r.weak.slice(0, 3).map(s => MOCK_RECO[s]).filter(Boolean).concat(["sf-desk"]))];
  const band = r.pct >= 80 ? ["Strong start","You're answering at a strong level. Timed blocks and a full question bank will sharpen you further."] : r.pct >= 60 ? ["Good base","You know most core concepts. Focus your next two weeks on your weakest subjects below."] : ["Room to grow","That's normal before dedicated study. A structured plan and memory tricks will lift this score quickly."];
  return head + `<section class="wrap section" style="max-width:900px"><div class="stack" style="gap:20px">
    <div class="cta-band"><div><p class="eyebrow" style="color:var(--gold)">${esc(MOCK.lead ? MOCK.lead.name : "")}, your result</p><h2 style="font-size:2.6rem;margin-top:6px">${r.ok} / ${r.total} · ${r.pct}%</h2><p><b>${band[0]}.</b> ${band[1]}</p></div>
      <div class="row" style="justify-content:flex-end"><button class="btn btn-gold" data-act="mretake">Retake</button><button class="btn btn-line" style="color:var(--ink)" data-act="copy" data-v="I scored ${r.pct}% on the free USMLE Step 1 mock. Try it: ${location.href.split("#")[0]}#free-mock">Share my score</button></div></div>
    <div class="panel stack"><h3>Score by subject</h3>${Object.entries(r.by).sort((a,b) => a[1][0]/a[1][1] - b[1][0]/b[1][1]).map(([s, [a, t]]) => `<div class="row" style="flex-wrap:nowrap;gap:12px"><span style="width:150px;flex:none;font-size:.9rem;font-weight:600">${esc(s)}</span><span class="prog" style="max-width:none;--c:${a===t?"var(--ok)":a===0?"var(--bad)":"var(--warn)"}"><span style="width:${a/t*100}%"></span></span><span class="mono" style="width:40px;text-align:right">${a}/${t}</span></div>`).join("")}</div>
    ${r.weak.length ? `<div><h2 style="font-size:1.4rem;margin-bottom:12px">Recommended for your weakest subjects</h2><div class="grid">${recIds.map(prod).filter(Boolean).map(card).join("")}</div></div>` : ""}
    <div class="panel stack" style="gap:16px"><h3>All 20 answers explained</h3>${MOCK_Q.map((q, i) => { const mine = MOCK.ans[i], right = mine === q[3]; return `<div class="stack" style="gap:6px;padding-bottom:14px;border-bottom:1px solid var(--line)">
      <div class="row" style="justify-content:space-between"><span class="eyebrow">${i+1}. ${esc(q[0])}</span><span class="pill ${right?"paid":"rejected"}">${right?"Correct":mine===undefined?"Not answered":"Incorrect"}</span></div>
      <p>${esc(q[1])}</p><p><b>Answer:</b> ${esc(q[2][q[3]])}${!right && mine !== undefined ? ` <span class="muted">(you chose: ${esc(q[2][mine])})</span>` : ""}</p><p class="muted">${esc(q[4])}</p></div>`; }).join("")}</div>
    <div class="cta-band"><div><h2 style="font-size:1.5rem">Want a plan built around your weak subjects?</h2><p>Book a one-hour USMLE mentorship session and leave with a study plan that fits your shifts.</p></div><div class="row" style="justify-content:flex-end"><a class="btn btn-gold" href="#p-m-usmle">See mentorship</a></div></div>
  </div></section>`;
}
function opLeads(){
  const leads = S.leads || [];
  if (!leads.length) return emptyState("No leads yet","People who finish the free Step 1 mock and leave their WhatsApp number appear here, with their score and weakest subject.");
  const msg = l => `Hi ${l.name}, thanks for taking the free Step 1 mock! You scored ${l.pct}%. Your weakest area looked like ${l.weak || "a few mixed topics"}. The USMLE Mnemonics Book covers the high-yield facts with memory tricks you can learn in a week, GH₵ 80. Happy to answer any questions.`;
  return `<p class="muted" style="margin-bottom:12px">${leads.length} leads · ${leads.filter(l => l.status === "Bought").length} bought. Send each one Message 2 from your launch plan within a day.</p>
  <div class="tbl-wrap"><table><thead><tr><th>Date</th><th>Name</th><th>WhatsApp</th><th>Preparing for</th><th class="num">Score</th><th>Weakest</th><th>Status</th><th></th></tr></thead><tbody>
  ${leads.slice().reverse().map(l => `<tr><td>${new Date(l.date).toLocaleDateString("en-GB")}</td><td><b>${esc(l.name)}</b>${l.email?`<br><span class="muted">${esc(l.email)}</span>`:""}</td><td class="mono">${esc(l.phone)}</td><td>${esc(l.step)}</td><td class="num">${l.pct}%</td><td>${esc(l.weak||"")}</td>
    <td><select data-act="leadstatus" data-id="${esc(l.ref)}" style="width:auto">${["New","Messaged","Bought","Not interested"].map(x => `<option ${x===l.status?"selected":""}>${x}</option>`).join("")}</select></td>
    <td><button class="btn btn-sm btn-line" data-act="copy" data-v="${esc(msg(l))}">Copy follow-up</button></td></tr>`).join("")}
  </tbody></table></div>`;
}

