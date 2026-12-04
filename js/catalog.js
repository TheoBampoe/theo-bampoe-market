/* Catalog data: icons, categories, topics and every product.
   Part of Theo Bampoe Market. Scripts load in this order: config.js, catalog.js, app.js, trends.js, mock.js, main.js.
   They share one global scope, so names defined in an earlier file can be used in a later one. */
const ICONS = {
  piano:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8 4v16M13 4v16M18 4v16"/><path d="M6 4h4v8H6zM11 4h4v8h-4zM16 4h4v8h-4z" fill="currentColor"/></svg>',
  pencil:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/><path d="M4 20h16" opacity=".6"/></svg>',
  scales:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M7 21h10M5 7h14"/><path d="M5 7l-3 6a3 3 0 0 0 6 0zM19 7l-3 6a3 3 0 0 0 6 0z"/></svg>',
  pulse:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/><path d="M3 12h4l2-3 3 6 2-3h7"/></svg>',
  steth:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3v6a4 4 0 0 0 8 0V3"/><path d="M10 13v2a5 5 0 0 0 10 0v-2"/><circle cx="20" cy="11" r="2"/></svg>',
  clipboard:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 11h6M12 8v6M9 17h6"/></svg>',
  book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5M9 7h6M9 11h6"/></svg>',
  cross:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 6c3-1.5 6-1.5 10 0 4-1.5 7-1.5 10 0v13c-3-1.5-6-1.5-10 0-4-1.5-7-1.5-10 0z"/><path d="M12 6v13"/><path d="M17 8v6M15 10h4"/></svg>',
  dumbbell:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7v10M4 9v6M17 7v10M20 9v6M7 12h10"/></svg>',
  phone:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/><rect x="9" y="6" width="2.5" height="2.5"/><rect x="12.5" y="6" width="2.5" height="2.5"/><rect x="9" y="9.5" width="2.5" height="2.5"/></svg>',
  growth:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20h18"/><path d="M4 16l5-5 4 3 7-8"/><path d="M15 6h5v5"/></svg>',
  store:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l2-5h14l2 5"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M5 12v8h14v-8M10 20v-5h4v5"/></svg>',
  mentor:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="7" r="3"/><circle cx="17" cy="9" r="2.4"/><path d="M2 20c0-3.3 2.7-6 6-6s6 2.7 6 6M14 14.5c2.8-.6 6 1.2 6 5"/></svg>',
  flask:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6M10 3v6L4.5 18.5A1.6 1.6 0 0 0 6 21h12a1.6 1.6 0 0 0 1.5-2.5L14 9V3"/><path d="M7 15h10"/></svg>',
  hospital:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="15" rx="2"/><path d="M9 6V3h6v3M12 10v6M9 13h6"/></svg>',
  heart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-8-4.6-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.4 12 20 12 20z"/><path d="M4 21h5l2-2" opacity=".6"/></svg>',
  gift:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13"/><path d="M12 8c-2-4-6-4-6-1.5S10 8 12 8zM12 8c2-4 6-4 6-1.5S14 8 12 8z"/></svg>',
  star:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>'
};

const TYPE_INCLUDES = {
  "Video Course":["Lifetime access to every video lesson","Downloadable notes for each lesson","Certificate of completion"],
  "eBook":["PDF and EPUB editions","Read on phone, tablet or computer","Free updates to this edition"],
  "PDF Guide":["Printable, high-resolution PDF","Quick-reference layout","Free updates"],
  "App":["Web app that works on any phone or computer","Personal access link","Free updates for 12 months"],
  "Question Bank":["Detailed explanation for every question","Timed and tutor modes","Performance tracking by topic"],
  "Planner":["Printable and fillable PDF","Week-by-week targets","Progress checklist"],
  "Template":["Editable Word and Google Docs versions","Worked examples","Instructions for use"],
  "Audio":["MP3 downloads","Listen offline","Track list with notes"],
  "Sheet Music":["Printable PDF scores","Chord symbols included","Practice tips for each piece"],
  "Coaching Session":["One-to-one online session","Personal action plan","Follow-up message support"],
  "Bundle":["Every item listed in the bundle","One payment, one order reference","Lower price than buying each item"],
  "Slides":["Teaching slides you can view on any device","Key facts on every slide","Ready to revise from"],
  "Document":["Full written document","Sources and references","Updates when the law changes"],
  "Design Pack":["Ready-to-print designs","Editable text","Formats for print and social media"],
  "Mentorship":["Live one-to-one online session","Written action plan afterwards","Follow-up message support for a week"],
  "Program":["Scheduled sessions over the programme","Personal plan and check-ins","Certificate or letter on completion"],
  "Service":["Delivered by Theo personally","Agreed turnaround time","Written summary of the work"],
  "Workshop":["Live session for your team","Slides and handouts","Follow-up questions answered"],
  "Partnership":["Planning meeting to agree scope","Written partnership agreement","Progress and impact reports"],
  "Donation":["Official receipt by email","Impact update on what your gift did","Option to give in someone's name"],
  "Sponsorship":["Your sponsored person is told of your support","Progress update on how they are doing","Receipt by email"],
  "Corporate Sponsorship":["Logo and name on the sponsors page","Recognition on our channels","Impact report for your records"]
};
const TYPES = Object.keys(TYPE_INCLUDES);

const DEFAULT_CATEGORIES = [
  { id:"piano",       name:"Piano & Music",           short:"Piano",      icon:"piano",    color:"#A21CAF", group:"life",  desc:"Video courses, chord tools, practice apps and one-to-one lessons for church and gospel pianists.", keys:"piano music keyboard chords hymn gospel theory sheet worship scale voicing" },
  { id:"gre",         name:"GRE Prep",                short:"GRE",        icon:"pencil",   color:"#B45309", group:"study", desc:"Vocabulary, full practice tests, verbal and quant drills and essay guides for the GRE General Test.", keys:"gre graduate exam vocabulary quant verbal writing essay awa" },
  { id:"law",         name:"Law School",              short:"Law",        icon:"scales",   color:"#1E3A8A", group:"study", desc:"Revision summaries, case briefs, problem simulators and past questions for LLB students in Ghana.", keys:"law legal llb contract constitutional tort case brief irac bar ghana latin" },
  { id:"usmle1",      name:"USMLE Step 1",            short:"Step 1",     icon:"pulse",    color:"#DC2626", group:"study", desc:"Question banks, mnemonics, lab values, flashcards and study apps for Step 1.", keys:"usmle step 1 one basic science pharmacology physiology pathology medical mnemonics labs" },
  { id:"usmle2",      name:"USMLE Step 2 CK",         short:"Step 2",     icon:"steth",    color:"#2563EB", group:"study", desc:"Clinical case practice, next-best-step drills, flashcards and final-exam trackers for Step 2 CK.", keys:"usmle step 2 two ck clinical medicine surgery management finals" },
  { id:"usmle3",      name:"USMLE Step 3",            short:"Step 3",     icon:"clipboard",color:"#0F766E", group:"study", desc:"CCS-style cases, biostatistics, ethics and study plans that fit around work shifts.", keys:"usmle step 3 three ccs biostatistics ethics residency" },
  { id:"writing",     name:"Book Writing",            short:"Writing",    icon:"book",     color:"#DB2777", group:"life",  desc:"Apps, tools and mentorship to write, publish and sell your book.", keys:"book writing author publish epub outline ai write sell" },
  { id:"prayer",      name:"Prayer & Devotion",       short:"Prayer",     icon:"cross",    color:"#A16207", group:"life",  desc:"Prayer trackers, Bible reading plans, journals and devotional books.", keys:"prayer bible devotion faith scripture christian god church journal" },
  { id:"growth",      name:"Personal Development",    short:"Growth",     icon:"growth",   color:"#C2410C", group:"life",  desc:"Planners, habit trackers, leadership, grooming and business tools for a disciplined life.", keys:"leadership growth personal development grooming time goals planner habits business venture" },
  { id:"mentorship",  name:"Mentorship",              short:"Mentorship", icon:"mentor",   color:"#7E22CE", group:"impact",desc:"One-to-one and group mentorship in medicine, law, exams, music, writing, content and business.", keys:"mentor mentorship coaching guidance career session" },
  { id:"research",    name:"Research Opportunities",  short:"Research",   icon:"flask",    color:"#4338CA", group:"impact",desc:"Research mentorship, collaboration slots, analysis support and tools for students and clinicians.", keys:"research study paper publication abstract proposal data statistics collaboration" },
  { id:"health",      name:"Health Project Partners", short:"Health",     icon:"hospital", color:"#047857", group:"impact",desc:"Partner on hospital digital records, outreach, health education and training projects.", keys:"health partnership hospital his emr outreach community clinic ngo project" },
  { id:"philanthropy",name:"Philanthropy",            short:"Giving",     icon:"heart",    color:"#BE123C", group:"impact",desc:"Give to education, health and community projects. Every gift is receipted and reported on.", keys:"donate donation give charity philanthropy support fund" },
  { id:"sponsorship", name:"Sponsor Someone",         short:"Sponsor",    icon:"gift",     color:"#0369A1", group:"impact",desc:"Sponsor a student, musician, author or creator, or become a corporate sponsor.", keys:"sponsor sponsorship scholarship support student corporate" },
  { id:"fitness",     name:"Fitness & Wellness",      short:"Fitness",    icon:"dumbbell", color:"#15803D", group:"life",  desc:"Home workout tracking, Ghanaian meal guides and weight-loss milestones.", keys:"fitness weight loss workout exercise diet meal health gym" },
  { id:"apps",        name:"Apps & Tools",            short:"Apps",       icon:"phone",    color:"#0E7490", group:"life",  desc:"Every web app in the market in one place. They open on any phone or computer.", keys:"app apps tool software planner tracker timer" },
  { id:"partners",    name:"Partner Picks",           short:"Partners",   icon:"store",    color:"#4D7C0F", group:"life",  desc:"Digital products from approved partners who sell on this marketplace.", keys:"partner vendor seller" }
];

/* Your existing websites. These are the delivery links for products built from them.
   Share each one publicly (Share menu on the page) before sending it to a buyer. */
const SOURCES = {
  SF:   ["StepForge USMLE Study Desk", "https://claude.ai/artifact/KJRFkkDm2CvZLhKbjEFo5F"],
  UA:   ["Bampoe USMLE Academy", "https://claude.ai/artifact/URkpziyd5KpA17ZGaLqfHH"],
  GRE:  ["GRE Study Hall", "https://claude.ai/artifact/8Xq4zKeDeRhj9ZADf8sVuY"],
  LLB:  ["LLB 200 Study Desk", "https://claude.ai/artifact/AyGmLeqo28hhAyEEVP8Ccq"],
  PIANO:["Theo Bampoe Piano", "https://claude.ai/artifact/PGuMrtfavRN5UqSDHinAiY"],
  SELAH:["Selah Devotional", "https://claude.ai/artifact/Xt4cMR8WMuRXaTcRFrocuw"],
  STEW: ["Steward Planner", "https://claude.ai/artifact/7uJBFLCqQhxsHrAPCgyTeB"],
  INK:  ["Inkwell Studio", "https://claude.ai/artifact/8X9ZUJZRScDSYDEwuALup6"],
  VEN:  ["Venture Desk", "https://claude.ai/artifact/7qxbVKB5WAAHNjnpvEEjNj"],
  POISE:["Poise & Practice", "https://claude.ai/artifact/VifhXf5VfNTVqJYRDhjRfX"],
  FIT:  ["Home Fitness Tracker", "https://claude.ai/artifact/D8u9am8UpaDK1W2jAzy1XJ"],
  CONT: ["Content Year Planner", "https://claude.ai/artifact/XnjAEVPfP8YzwzxQyoZB4d"],
  CUE:  ["Cue Card Prompter", "https://claude.ai/artifact/Hqp1XxV8hH2PbjVqccg5Mu"],
  FIN:  ["Finals Tracker", "https://claude.ai/artifact/F1aaFiGAE4TYjPRyri2TmK"],
  HUB:  ["Theo's Daily Hub", "https://claude.ai/artifact/8WTc3GUABVKrmEMPoSKJHJ"],
  HISL: ["Ghana Legal Requirements for a Hospital HIS/EMR Vendor", "https://claude.ai/artifact/HJatquozEV4AGRjk7mf9xN"],
  HISF: ["HIS Roadmap Flyers", "https://claude.ai/artifact/Wdj3iL3CAuTnzahK5Xf2zr"],
  B9:   ["B9 vs B12 Deficiency", "https://claude.ai/artifact/E1WNrYjFkb6mRQwmGHCnfa"],
  APPG: ["Theo Bampoe Apps: Setup and Selling Guide", "https://claude.ai/artifact/Gui4ctPs9HgsGmP25GAhuE"],
  LCON: ["Constitutional Law Parts 1 & 2 summary", "https://claude.ai/artifact/NSGVnWXZ9SaAbYcSopeLaw"],
  LDEN: ["Constitutional Law summary", "https://claude.ai/artifact/52b2UHHn1S4pgcnD8ULZLw"],
  LREA: ["REAKOTO summary", "https://claude.ai/artifact/Nf9VPtBP2etmyVR5x9zELK"],
  LCTR: ["Law of Contract in Ghana summary", "https://claude.ai/artifact/REb1r7zvyF9dSqLVuNeUsW"],
  LGLS: ["Ghana's Legal System and Methods summary", "https://claude.ai/artifact/NY6EjrqKmNNrshdPx7idbY"],
  F_VOC:["GRE-Vocabulary-Book.pdf", ""], F_AWA:["GRE-Analytical-Writing-Guide.pdf", ""],
  F_LAB:["USMLE-Lab-Values-Pocket-Guide.pdf", ""], F_MNE:["USMLE-Mnemonics-Book.pdf", ""],
  F_CLN:["USMLE-Step2-Step3-Clinical-Checklist.pdf", ""],
  SERVICE:["Delivered by Theo in person or online", ""]
};

/* Row format: id, category, format, price (GH₵), source, flags, title, description
   flags: f = featured on homepage, s = coming soon (not yet produced), a:cat,cat = also show in those categories */
const CATALOG_ROWS = [
 // PIANO & MUSIC
 ["piano-zero","piano","Video Course",450,"PIANO","f","Piano from Zero","From finding middle C to playing songs with both hands, in short video lessons with notes."],
 ["piano-chords-style","piano","Video Course",500,"PIANO","","Chords, Rhythm and Style","Build chords in every key, keep steady rhythm and play in gospel, highlife and worship styles."],
 ["piano-voicings","piano","Video Course",550,"PIANO","","Voicings, Improvising and Arranging","Rich voicings, simple improvising and arranging a song for church from a lead sheet."],
 ["piano-major-scale","piano","Video Course",50,"PIANO","","The Major Scale in One Formula","One whole-whole-half pattern that unlocks all twelve major scales. A single focused lesson."],
 ["piano-any-chord","piano","Video Course",50,"PIANO","","Build Any Chord from Three Notes","Use 1-3-5 to build major, minor, diminished and seventh chords anywhere on the keyboard."],
 ["piano-four-chords","piano","Video Course",60,"PIANO","","Four Chords That Open Up Many Songs","The I–V–vi–IV progression in every key, with songs you can play today."],
 ["piano-chord-builder","piano","App",80,"PIANO","a:apps","Interactive Chord Builder","Pick a root and quality to see and hear the chord on a keyboard, with its formula. All 12 keys."],
 ["piano-one-to-one","piano","Coaching Session",200,"PIANO","a:mentorship","One-to-One Piano Session","A live online lesson shaped around your level, your songs and your church repertoire."],
 ["piano-practice-log","piano","App",60,"POISE","a:apps","Piano Practice Timer and Repertoire Log","Time scales, chords, improvisation and sight-reading, set a weekly goal and track your repertoire."],
 ["piano-worship-sets","piano","App",60,"SELAH","a:apps,prayer","Worship Set Builder","Plan worship sets with each song's key so you can play straight from the list at the piano."],
 ["piano-gospel-12","piano","PDF Guide",120,"PIANO","s","Gospel Chord Progressions in All 12 Keys","Praise and worship progressions written out in every key with voicings for both hands."],
 ["piano-bundle","piano","Bundle",1200,"PIANO","","Complete Piano Bundle","All three video courses, the three single lessons, the chord builder and the practice log."],
 // GRE
 ["gre-hall","gre","App",300,"GRE","f,a:apps","GRE Study Hall","The full GRE app: practice tests, verbal and quant drills, vocabulary, writing practice and progress tracking."],
 ["gre-vocab-book","gre","eBook",120,"F_VOC","f","GRE Vocabulary Book: 1,663 Words","Every word with part of speech, definition, synonyms, an example sentence and a priority tier. 72 pages."],
 ["gre-vocab-app","gre","App",150,"GRE","a:apps","GRE Vocabulary Trainer","1,663 words in High-frequency, Core and Advanced tiers with quizzes and review."],
 ["gre-tests","gre","Question Bank",250,"GRE","","Three Full-Length GRE Practice Tests","Timed Verbal and Quant sections in the current shorter format, with section-adaptive second sections."],
 ["gre-verbal","gre","Question Bank",150,"GRE","","Verbal Reasoning Drills","Text Completion, Sentence Equivalence and Reading Comprehension sets with explanations."],
 ["gre-quant","gre","Question Bank",150,"GRE","","Quantitative Reasoning Drills","Quantitative Comparison and Multiple Choice drills with a built-in on-screen calculator."],
 ["gre-awa-guide","gre","PDF Guide",90,"F_AWA","","GRE Analytical Writing Guide","The six Issue instruction types, 24 practice prompts, the 0–6 scoring scale and a worked outline."],
 ["gre-ai-tutor","gre","App",120,"GRE","","GRE AI Tutor and Essay Feedback","Ask a patient GRE tutor about any question and get feedback on your Issue essays."],
 ["gre-mistakes","gre","App",60,"GRE","","GRE Mistake Review Journal","Log every miss, see which question types cost you most and review them before test day."],
 ["gre-docs","gre","App",80,"GRE","","Explain-Simply Reader for Prep Books","Open your PDF prep books and get plain-English summaries, explanations and page questions."],
 ["gre-bundle","gre","Bundle",600,"GRE","","Complete GRE Bundle","The Study Hall app, the Vocabulary Book and the Analytical Writing Guide together."],
 // LAW
 ["law-desk","law","App",350,"LLB","f,a:apps","LLB 200 Study Desk","Timetable, cases, definitions, past questions, problem simulator, Socratic tutor and spaced repetition for five courses."],
 ["law-const12","law","eBook",120,"LCON","","Constitutional Law of Ghana: Revision Summary, Parts 1 & 2","A condensed revision summary of constitutional law topics for LLB examinations."],
 ["law-const-short","law","eBook",100,"LDEN","","Constitutional Law: Quick Revision Summary","A shorter constitutional law summary for last-week revision."],
 ["law-contract","law","eBook",120,"LCTR","","Law of Contract in Ghana: Revision Summary","Offer, acceptance, consideration, terms, vitiating factors and remedies, summarised for exams."],
 ["law-gls","law","eBook",100,"LGLS","","Ghana's Legal System and Methods: Revision Summary","Sources of law, the courts, statutory interpretation and judicial precedent in Ghana."],
 ["law-briefs","law","eBook",200,"LLB","","Case Briefs for Five Core Courses","Background, facts, issue, rule, holding and ratio for leading cases across the five courses."],
 ["law-sim","law","App",150,"LLB","","Law Problem-Question Simulator","Timed problem questions with marking against the Ghana grading scale and feedback on your answer."],
 ["law-latin","law","App",80,"LLB","","Latin and Legal Terms Flashcards","Spaced-repetition cards for Latin maxims, legal terms and definitions."],
 ["law-pastq","law","Question Bank",180,"LLB","","Law Past Questions and Mark-Me","Past examination questions with a marking assistant that grades your written answers."],
 ["law-tutor","law","App",120,"LLB","","Socratic Law Tutor","A tutor that asks one question at a time and leads you to the rule, the elements and the cases."],
 ["law-games","law","App",80,"LLB","","Case Recall Games","Speed rounds, case ladders and fill-the-blank games that make case names and holdings stick."],
 ["law-bundle","law","Bundle",700,"LLB","","Complete LLB Bundle","The Study Desk app plus all four revision summaries."],
 // USMLE STEP 1
 ["sf-desk","usmle1","App",400,"SF","f,a:apps,usmle2,usmle3","StepForge USMLE Study Desk","The complete Step 1–3 study system: question banks, study plan, spaced repetition, games, tutor and book reader."],
 ["ua-step1","usmle1","Video Course",500,"UA","","Bampoe USMLE Academy: Step 1 Membership","Courses, question bank and flashcards for Step 1, with levels and badges as you progress."],
 ["s1-qbank","usmle1","Question Bank",350,"SF","","Step 1 Question Bank","Single-best-answer vignettes by organ system with explanations, timed and tutor modes."],
 ["s1-labs","usmle1","PDF Guide",60,"F_LAB","a:usmle2,usmle3","USMLE Lab Values Pocket Guide","Ten tables of reference ranges plus memory tricks for lab questions. 6 pages."],
 ["s1-mnem","usmle1","eBook",80,"F_MNE","f","USMLE Mnemonics Book","51 memory tricks across biochemistry, genetics, immunology, microbiology, pharmacology and more."],
 ["s1-cards","usmle1","App",150,"UA","","Step 1 Spaced-Repetition Flashcards","Daily review cards that resurface what you are about to forget, with your own decks."],
 ["s1-plan","usmle1","Planner",70,"SF","","Step 1 Study Plan by Exam Weight","A plan that gives each subject time in proportion to how often it appears on Step 1."],
 ["s1-games","usmle1","App",100,"SF","","USMLE Learning Games","Millionaire ladder, lab value speed round and memory flip, built from the question bank."],
 ["s1-b9b12","usmle1","Slides",40,"B9","","B9 vs B12 Deficiency","A short teaching deck that separates folate and B12 deficiency by labs, signs and treatment."],
 ["s1-explain","usmle1","App",150,"SF","","Explain-Simply Medical Reader","Open First Aid, Pathoma or your lecture notes and get plain-English explanations page by page."],
 ["s1-gym","usmle1","App",100,"SF","","Memory Palace and Blurting Gym","Build memory palaces, run timed blurting sessions and quiz yourself on any list."],
 ["s1-bundle","usmle1","Bundle",900,"SF","","Complete Step 1 Bundle","StepForge, the Academy Step 1 membership, the Mnemonics Book and the Lab Values Guide."],
 // USMLE STEP 2 CK
 ["s2-qbank","usmle2","Question Bank",350,"SF","f","Step 2 CK Question Bank","Clinical vignettes focused on diagnosis and the next best step in management."],
 ["ua-step2","usmle2","Video Course",500,"UA","","Bampoe USMLE Academy: Step 2 CK Membership","Clinical courses, Step 2 CK questions and flashcards in the Academy."],
 ["s2-cases","usmle2","App",120,"SF","","Clinical Case Builder","Turn any presentation into a one-liner, differential, workup and management plan."],
 ["s2-cards","usmle2","App",150,"UA","","Step 2 CK Flashcards","Spaced-repetition cards for management steps, drug choices and classic presentations."],
 ["s2-nbs","usmle2","Question Bank",150,"SF","","Next-Best-Step Drills","Short drills on what to do next across internal medicine, surgery, paediatrics, OB/GYN and psychiatry."],
 ["s2-plan","usmle2","Planner",70,"SF","","Step 2 CK Study Plan","A clinical-rotation-friendly plan with question targets and review days."],
 ["s2-tutor","usmle2","App",120,"SF","a:usmle3","AI USMLE Tutor","A patient tutor for Steps 1–3 that answers in plain English and quizzes you back."],
 ["s2-finals","usmle2","App",80,"FIN","a:apps","Final MB ChB Exam Tracker","A seven-week countdown for Community Health, Medicine and Surgery finals, station by station."],
 ["s2-im-video","usmle2","Video Course",400,"SF","s","Internal Medicine High-Yield Videos","Short videos on the internal medicine presentations Step 2 CK tests most."],
 ["s2-bundle","usmle2","Bundle",900,"SF","","Complete Step 2 CK Bundle","StepForge, the Academy Step 2 CK membership and the Clinical Checklist."],
 // USMLE STEP 3
 ["s3-checklist","usmle3","PDF Guide",70,"F_CLN","f,a:usmle2","Step 2 CK & Step 3 Clinical Checklist","High-yield presentations by specialty with Read, Questions and Mastered boxes, plus Step 3 extras."],
 ["s3-qbank","usmle3","Question Bank",350,"SF","","Step 3 Question Bank","Questions across both exam days, including chronic care, safety and research interpretation."],
 ["ua-step3","usmle3","Video Course",500,"UA","","Bampoe USMLE Academy: Step 3 Membership","Step 3 courses, questions and flashcards in the Academy."],
 ["s3-ccs","usmle3","App",150,"SF","","CCS-Style Case Practice","Work through simulated patients: orders, timing, location of care and follow-up."],
 ["s3-abstracts","usmle3","Question Bank",120,"SF","a:research","Research Abstract and Biostatistics Drills","Read abstracts and answer questions on study design, bias, sensitivity, specificity and NNT."],
 ["s3-drug-ads","usmle3","Question Bank",80,"SF","","Drug Advertisement Interpretation Drills","Practise the Step 3 drug-ad item: claims, study population, outcomes and what you can conclude."],
 ["s3-cards","usmle3","App",150,"UA","","Step 3 Flashcards","Spaced-repetition cards for outpatient management, screening and safety."],
 ["s3-shifts","usmle3","Planner",80,"STEW","","Step 3 Plan Around Work Shifts","A weekly planner with Full, Light and Minimum days so study fits around shifts."],
 ["s3-ethics","usmle3","Question Bank",100,"SF","","Ethics and Communication Cases","Consent, capacity, confidentiality, disclosure and difficult conversations in exam format."],
 ["s3-strategy","usmle3","PDF Guide",60,"SF","s","Step 3 Two-Day Exam Strategy","How to pace both days, handle CCS and protect your score when tired."],
 ["s3-bundle","usmle3","Bundle",900,"SF","","Complete Step 3 Bundle","StepForge, the Academy Step 3 membership and the Clinical Checklist."],
 // BOOK WRITING
 ["ink-studio","writing","App",120,"INK","f,a:apps","Inkwell Studio","Write chapter by chapter with daily word goals, a writing streak, a reading shelf and a commonplace book."],
 ["book-builder","writing","App",300,"SF","f","AI Book Builder","Plan, draft and export a full book as EPUB and PDF: audience, tone, chapters, glossary and front matter."],
 ["ink-shelf","writing","App",60,"INK","","Reading Shelf and Commonplace Book","Track what you read and keep the lines and ideas worth returning to."],
 ["ink-goals","writing","App",50,"INK","","Daily Word-Goal Tracker","Set a daily word count, log progress and keep your writing streak alive."],
 ["book-sales-kit","writing","App",100,"SF","","Book Sales Kit Generator","Write your blurb, author bio, launch posts and sales page copy from your manuscript."],
 ["book-plain","writing","App",80,"SF","","Plain-Language Rewriter","Rewrite hard passages simpler, add examples, analogies and 'in plain words' boxes."],
 ["sell-digital","writing","eBook",100,"APPG","a:growth","How to Sell Digital Products in Ghana","Set up Paystack, price your products, take MoMo and card payments and deliver files."],
 ["book-launch-plan","writing","Planner",80,"CONT","","Book Launch Content Calendar","Plan a year of posts and videos around your book from idea to published."],
 ["book-prompter","writing","App",50,"CUE","","Author Video Prompter","Read your book trailer or launch video script from a scrolling on-screen prompter."],
 ["book-90","writing","Video Course",500,"INK","s","Write Your First Book in 90 Days","Weekly lessons and targets from idea to finished manuscript."],
 ["book-bundle","writing","Bundle",450,"INK","","Complete Author Bundle","Inkwell Studio, the AI Book Builder, the Sales Kit Generator and the selling guide."],
 // PRAYER & DEVOTION
 ["selah-app","prayer","App",80,"SELAH","f,a:apps","Selah Devotional","Bible reading plans, three-watch prayer tracker, prayer journal, study notes and worship sets."],
 ["selah-watches","prayer","App",50,"SELAH","","Three Watches of Prayer Tracker","Keep morning, afternoon and evening prayer with a streak and a 14-day heat map."],
 ["selah-journal","prayer","App",50,"SELAH","","Prayer Journal with Answered Requests","Record requests, mark them answered and look back on God's faithfulness."],
 ["selah-plans","prayer","Planner",40,"SELAH","","Bible Reading Plans","Daily readings with catch-up for missed days and a restart button."],
 ["selah-notes","prayer","Template",50,"SELAH","","Bible Study Notes System","Organise notes by theology, sermon, devotional, character study and apologetics."],
 ["steward-faith","prayer","App",120,"STEW","a:growth,apps","Steward Planner","A faith-centred daily planner with routines, levels, weekly review and a verse for each day."],
 ["pray-daily","prayer","eBook",60,"SELAH","s","Morning, Afternoon and Evening Prayers","A prayer for each watch of the day for 31 days, each with a scripture."],
 ["pray-students","prayer","eBook",50,"SELAH","s","Prayers for Students and Exams","Prayers and scriptures for study, focus, exam days and waiting for results."],
 ["pray-diligent","prayer","eBook",40,"STEW","s","Scripture for the Diligent","Verses and short reflections on diligence, stewardship and finishing well."],
 ["pray-audio","prayer","Audio",70,"SELAH","s","Scripture Meditation Audio","Calm readings of key passages for quiet time and before sleep."],
 ["prayer-bundle","prayer","Bundle",250,"SELAH","","Prayer and Devotion Bundle","Selah Devotional and the Steward Planner together."],
 // PERSONAL DEVELOPMENT
 ["poise-app","growth","App",80,"POISE","f,a:apps","Poise & Practice","Piano practice, grooming routine with haircut reminders and daily leadership habits in one app."],
 ["lead-habits","growth","App",50,"POISE","","Daily Leadership Habits","Keep a short list of leadership habits each day and write tonight's reflection."],
 ["groom-routine","growth","App",50,"POISE","","Grooming Routine and Haircut Reminders","Morning and evening routines with a reminder when your next cut or line-up is due."],
 ["daily-hub","growth","App",60,"HUB","a:apps","Daily Hub","One launch page for your day: planner, study, health and channel, all a tap away."],
 ["steward-coach","growth","App",60,"STEW","","Weekly Review and Big 3 Coach","See why tasks slipped, pick your Big 3 and get tips that fit your patterns."],
 ["steward-year","growth","Planner",60,"STEW","","Year Goals Planner","Set yearly goals and break them into monthly and weekly actions you can tick."],
 ["venture-desk","growth","App",150,"VEN","f,a:apps,mentorship","Venture Desk","Cost out a school, hotel, food business or clothing brand in cedis: profit, break-even and payback."],
 ["content-year","growth","App",100,"CONT","a:apps","Content Year Planner","Plan a full year of YouTube and social content from idea to published."],
 ["cue-prompter","growth","App",50,"CUE","a:apps","Cue Card Prompter","A scrolling prompter with voice follow and recording, so you never lose your place on camera."],
 ["lead-course","growth","Video Course",350,"POISE","s","Leadership Foundations","Lead teams, run meetings and motivate people, with real workplace scenarios."],
 ["growth-bundle","growth","Bundle",400,"STEW","","Personal Development Bundle","Steward Planner, Poise & Practice, Daily Hub and Venture Desk."],
 // MENTORSHIP
 ["m-medical","mentorship","Mentorship",300,"SERVICE","f","Medical Career Mentorship Session","One hour on rotations, finals, specialty choice and building a career as a young doctor."],
 ["m-usmle","mentorship","Mentorship",1200,"SF","","USMLE Pathway Mentorship (3 Months)","Monthly calls, a personal study plan in StepForge and weekly check-ins from Step 1 to Step 3."],
 ["m-law","mentorship","Mentorship",250,"LLB","","Law Student Mentorship Session","Study methods, exam technique and balancing an LLB with work."],
 ["m-gre","mentorship","Mentorship",300,"GRE","","GRE and Graduate School Mentorship","Plan your GRE prep, choose programmes and shape your application."],
 ["m-music","mentorship","Mentorship",250,"PIANO","","Worship Ministry Mentorship","For church pianists and music leaders: growing skill, leading a team and serving well."],
 ["m-content","mentorship","Mentorship",250,"CONT","","Content Creator Mentorship","Plan your channel, script your first videos and build a posting rhythm."],
 ["m-author","mentorship","Mentorship",900,"INK","","90-Day Book Accountability Mentorship","Weekly check-ins and chapter feedback until your manuscript is finished."],
 ["m-circle","mentorship","Program",100,"SERVICE","","Monthly Group Mentorship Circle","A monthly online circle on discipline, faith, study and career. Priced per month."],
 ["m-systems","mentorship","Mentorship",350,"SF","","Build Your Own Study System","A session to set up your study apps, plan and routines so you can study consistently."],
 ["m-venture","mentorship","Mentorship",300,"VEN","","Entrepreneurship Mentorship","Test your school, hotel, food or clothing idea with real numbers before you invest."],
 ["m-exam","mentorship","Mentorship",200,"FIN","","Exam-Season Accountability Partner","Daily check-ins for the final weeks before a big exam."],
 ["m-clarity","mentorship","Mentorship",150,"SERVICE","","Career Clarity Session","Sort out your next step when you are torn between paths."],
 // RESEARCH OPPORTUNITIES
 ["r-mentor","research","Program",1500,"SERVICE","f","Research Mentorship Program (3 Months)","From question to proposal to analysis plan, with fortnightly supervision."],
 ["r-slot","research","Program",200,"SERVICE","","Student Research Assistant Placement","Join an ongoing project as a research assistant. The fee covers onboarding and training."],
 ["r-abstracts","research","Question Bank",80,"SF","","Interpreting Research Abstracts","Practice reading abstracts for design, bias and what the results really show."],
 ["r-reader","research","App",120,"SF","","AI Literature Reader","Open papers and get plain summaries, key findings and questions to check your understanding."],
 ["r-his-brief","research","Document",150,"HISL","a:health","Health Informatics in Ghana: HIS/EMR Legal Brief","The laws and requirements that apply to a company handling hospital records in Ghana."],
 ["r-review","research","Service",250,"SERVICE","","Paper and Thesis Review","Written feedback on a draft paper, thesis chapter or dissertation."],
 ["r-analysis","research","Service",300,"SERVICE","","Data Analysis Support Session","Help choosing and running the right statistical tests for your data."],
 ["r-abstract-sub","research","Service",400,"SERVICE","","Conference Abstract and Publication Support","Shape your abstract or manuscript for submission and respond to reviewers."],
 ["r-proposal","research","Template",100,"SERVICE","s","Research Proposal Template","A fill-in proposal with background, objectives, methods, ethics and budget sections."],
 ["r-audit","research","PDF Guide",100,"SERVICE","s","Clinical Audit and Quality Improvement Guide","Plan, run and report an audit cycle in a Ghanaian hospital."],
 ["r-biostat","research","Video Course",300,"SF","s","Biostatistics for Clinical Research","Study designs, measures of association and the tests clinicians use most."],
 ["r-news","research","Program",0,"SERVICE","","Research Opportunities Updates (Free)","Get notified when research slots, collaborations and calls for students open."],
 // HEALTH PROJECT PARTNERS
 ["h-legal","health","Document",250,"HISL","f","Ghana Legal Requirements for a Hospital HIS/EMR Vendor","Data protection, health records, licensing and contract requirements for health software vendors."],
 ["h-roadmap","health","Design Pack",150,"HISF","","HIS Rollout Roadmap and Flyers","Ready-made flyers that explain an HIS/EMR rollout to hospital management and staff."],
 ["h-his-consult","health","Service",500,"SERVICE","","Hospital Digital Records Consultation","Assess your facility's records workflow and plan a move to electronic records."],
 ["h-his-pilot","health","Partnership",5000,"SERVICE","","HIS/EMR Pilot Partnership","Partner on a pilot of electronic records at your private hospital or clinic."],
 ["h-outreach","health","Partnership",3000,"SERVICE","","Community Health Screening Outreach","Co-run a screening day: blood pressure, blood sugar, BMI and health talks."],
 ["h-education","health","Partnership",1500,"CUE","","Health Education Video Series","Short patient-education videos made for your facility's waiting room or social pages."],
 ["h-shift-training","health","Workshop",800,"STEW","","Shift Planning and Digital Tools Workshop","Train staff to plan shifts, avoid double bookings and use simple digital tools."],
 ["h-church-day","health","Partnership",2000,"SERVICE","","Church and NGO Health Day","A health day for your congregation or community, planned and delivered with you."],
 ["h-audit","health","Partnership",1000,"SERVICE","","Clinical Audit Partnership","Run an audit on a priority area at your facility and get a report with recommendations."],
 ["h-placement","health","Partnership",1000,"SERVICE","","Medical Student Placement Partnership","Host supervised student placements that support your clinical team."],
 ["h-cosponsor","health","Partnership",5000,"SERVICE","","Community Health Project Co-Sponsorship","Co-fund a community health project and receive impact reports and recognition."],
 // PHILANTHROPY
 ["g-exam-materials","philanthropy","Donation",200,"SERVICE","f","Give Exam Study Materials to a Student","Pays for a student's study app and guides for one exam."],
 ["g-screening","philanthropy","Donation",500,"SERVICE","","Fund a Free Health Screening Day","Covers testing supplies for a community screening day."],
 ["g-books","philanthropy","Donation",150,"SERVICE","","Donate Books to a School Library","Buys books for a school library in an underserved community."],
 ["g-meals","philanthropy","Donation",100,"SERVICE","","Feed a Child for a Month","Provides school meals for one child for a month."],
 ["g-scholarship","philanthropy","Donation",1000,"SERVICE","","Scholarship Fund Gift","Supports school fees for a brilliant student who cannot afford them."],
 ["g-app-gift","philanthropy","Donation",100,"SERVICE","","Gift a Study App to a Student in Need","Gives a student a year of access to one of the study apps."],
 ["g-youth-piano","philanthropy","Donation",300,"PIANO","","Youth Piano Lessons for Church Musicians","Sponsors free piano lessons for young church musicians."],
 ["g-hygiene","philanthropy","Donation",120,"SERVICE","","Hygiene Kits for a Family","Soap, sanitary items and water purification for a family."],
 ["g-health-ed","philanthropy","Donation",250,"SERVICE","","Community Health Education","Funds health talks and printed materials for a community."],
 ["g-monthly","philanthropy","Donation",50,"SERVICE","","Monthly Giving: General Fund","A regular gift that goes where the need is greatest each month."],
 // SPONSORSHIP
 ["sp-usmle","sponsorship","Sponsorship",600,"SF","f","Sponsor a USMLE Candidate","Covers a candidate's StepForge access, question bank and mentorship check-ins."],
 ["sp-gre","sponsorship","Sponsorship",400,"GRE","","Sponsor a GRE Test-Taker","Covers the GRE Study Hall app, the Vocabulary Book and the Writing Guide."],
 ["sp-law","sponsorship","Sponsorship",350,"LLB","","Sponsor a Law Student","Covers the LLB Study Desk and revision summaries for a year."],
 ["sp-pianist","sponsorship","Sponsorship",1200,"PIANO","","Sponsor a Young Pianist (3 Months)","Covers three months of lessons and the complete piano course."],
 ["sp-author","sponsorship","Sponsorship",800,"INK","","Sponsor a First-Time Author","Covers writing tools, mentorship and launch support for a new author."],
 ["sp-creator","sponsorship","Sponsorship",500,"CONT","","Sponsor a Content Creator","Covers planning tools and mentorship for a young creator starting a channel."],
 ["sp-exam-fee","sponsorship","Sponsorship",1000,"SERVICE","","Contribute to an Exam Registration Fee","Goes toward a deserving candidate's exam registration."],
 ["sp-bronze","sponsorship","Corporate Sponsorship",2000,"SERVICE","","Corporate Sponsor: Bronze","Your logo on the sponsors page and a thank-you post on our channels."],
 ["sp-silver","sponsorship","Corporate Sponsorship",5000,"SERVICE","","Corporate Sponsor: Silver","Bronze benefits plus a featured spot in one category and a quarterly impact report."],
 ["sp-gold","sponsorship","Corporate Sponsorship",10000,"SERVICE","","Corporate Sponsor: Gold","Silver benefits plus homepage placement and naming of one scholarship or outreach."],
 // FITNESS
 ["fit-app","fitness","App",100,"FIT","f,a:apps","Home Fitness Tracker","Daily workouts, ground rules, meals, water and measurements with a streak and milestones."],
 ["fit-rotation","fitness","PDF Guide",60,"FIT","","Weekly Home Workout Rotation","Treadmill, walking and bodyweight sessions arranged across the week."],
 ["fit-moves","fitness","PDF Guide",50,"FIT","","How to Do Each Move","Step-by-step form guides for every exercise in the rotation."],
 ["fit-food","fitness","eBook",70,"FIT","f","Ghanaian Food Guide","Healthier choices from local dishes and the half-quarter-quarter plate rule."],
 ["fit-belly","fitness","PDF Guide",40,"FIT","","The Truth About Belly Fat","Why crunches don't spot-reduce, and how to track your waist instead."],
 ["fit-milestones","fitness","Planner",80,"FIT","","Weight Milestone Plan","Set realistic milestones from your height and track weekly weigh-ins."],
 ["fit-water","fitness","App",40,"FIT","","Water and Ground Rules Tracker","Hit about ten glasses a day and keep your five daily ground rules."],
 ["fit-measure","fitness","Planner",40,"FIT","","Measurements Log","Weekly weight and waist log with a four-week view."],
 ["fit-shift","fitness","Video Course",200,"FIT","s","Fitness for Shift Workers","Short workouts and eating tips for nurses, doctors and anyone on rotating shifts."],
 ["fit-walk","fitness","PDF Guide",50,"FIT","s","Beginner Walking Plan","Twelve weeks from short walks to brisk 45-minute sessions."],
 ["fit-bundle","fitness","Bundle",250,"FIT","","Fitness Bundle","The tracker app, food guide, workout rotation and move guides."],
 // APPS (most apps also appear here through their other categories)
 ["apps-all","apps","Bundle",1500,"APPG","f","All-Access App Bundle","Every app in the market, plus each new app released this year."],
 ["apps-shift","apps","App",200,"STEW","","Shift Planner for Health Workers","Plan shifts across several facilities and fit study and rest around them."],
 // PARTNER PICKS
 ["partner-sample","partners","Question Bank",200,"SERVICE","","Nursing Licensure Exam Pack (sample partner listing)","An example of how a partner's product appears. Replace or delete it in the Operator console.",]
];

function buildCatalog(){
  return CATALOG_ROWS.map(r => {
    const [id,cat,type,price,src,flags,title,short] = r;
    const fl = String(flags||"").split(",").map(x => x.trim());
    const also = (fl.find(x => x.startsWith("a:")) || "").slice(2).split(",").concat(fl.filter(x => !x.startsWith("a:") && !["f","s",""].includes(x))).filter(Boolean);
    const s = SOURCES[src] || ["",""];
    return { id, cat, type, price, title, short, also,
      featured: fl.includes("f"), status: fl.includes("s") ? "soon" : "available",
      partner: id === "partner-sample" ? "Sample Partner Ltd" : "",
      source: src === "SERVICE" ? "" : s[0],
      deliveryLink: s[1] || (src.startsWith("F_") ? "Upload " + s[0] + " to Google Drive and paste its link here" : "") };
  });
}
const DEFAULT_PRODUCTS = buildCatalog();

/* =================== TOPICS (SUB-THEMES) =================== */
/* Each area's topic columns: [id, name]. Edit names in Operator → Categories. */
const SUBS = {
  gre: [["gre-verbal","Verbal Reasoning"],["gre-quant","Quantitative Reasoning"],["gre-awa","Analytical Writing"],["gre-vocab","Vocabulary"],["gre-strategy","Test Strategy & Planning"]],
  law: [["law-contract","Law of Contract"],["law-torts","Law of Torts"],["law-const","Constitutional Law"],["law-company","Company Law"],["law-writing","Legal Writing & Research"],["law-evidence","Law of Evidence"],["law-criminal","Criminal Law"],["law-gls","Ghana Legal System & Methods"],["law-land","Land Law"],["law-equity","Equity & Trusts"],["law-family","Family Law"],["law-admin","Administrative Law"],["law-juris","Jurisprudence"],["law-intl","Public International Law"]],
  usmle1: [["u1-tools","Study Plans & Tools"],["u1-biochem","Biochemistry & Nutrition"],["u1-genetics","Genetics"],["u1-immuno","Immunology"],["u1-micro","Microbiology"],["u1-path","General Pathology"],["u1-pharm","Pharmacology"],["u1-phys","Physiology"],["u1-anat","Anatomy & Embryology"],["u1-behav","Behavioral Science & Ethics"],["u1-biostat","Biostatistics & Epidemiology"],["u1-cardio","Cardiovascular"],["u1-resp","Respiratory"],["u1-renal","Renal & Acid–Base"],["u1-gi","Gastrointestinal"],["u1-heme","Hematology & Oncology"],["u1-endo","Endocrine"],["u1-repro","Reproductive"],["u1-neuro","Neurology & Psychiatry"],["u1-msk","Musculoskeletal & Skin"]],
  usmle2: [["u2-tools","Study Plans & Tools"],["u2-im","Internal Medicine"],["u2-surg","Surgery"],["u2-peds","Pediatrics"],["u2-obgyn","Obstetrics & Gynecology"],["u2-psych","Psychiatry"],["u2-neuro","Neurology"],["u2-em","Emergency Medicine"],["u2-fm","Family Medicine & Preventive Care"],["u2-ethics","Ethics & Communication"],["u2-biostat","Biostatistics"]],
  usmle3: [["u3-tools","Study Plans & Tools"],["u3-amb","Ambulatory & Chronic Care"],["u3-acute","Emergency & Acute Care"],["u3-ccs","CCS Cases"],["u3-biostat","Biostatistics & Research"],["u3-ethics","Ethics, Safety & Quality"],["u3-women","Pediatrics & Women's Health"],["u3-mental","Mental Health"]],
  piano: [["p-begin","Beginner Foundations"],["p-chords","Chords & Harmony"],["p-gospel","Gospel & Worship"],["p-hymns","Hymns & Classics"],["p-theory","Music Theory"],["p-tech","Technique & Sight-Reading"],["p-improv","Improvisation & Arranging"],["p-afro","Highlife & Afro Styles"]],
  writing: [["w-plan","Planning & Outlining"],["w-draft","Drafting Your Book"],["w-edit","Editing & Rewriting"],["w-publish","Publishing (KDP & Print)"],["w-market","Marketing & Selling Books"],["w-ai","Writing with AI"],["w-read","Reading & Research"]],
  prayer: [["pr-daily","Daily Prayer"],["pr-bible","Bible Reading & Study"],["pr-worship","Worship & Praise"],["pr-fast","Fasting & Consecration"],["pr-students","Students & Careers"],["pr-family","Family & Marriage"],["pr-purpose","Purpose & Guidance"],["pr-journal","Journaling & Reflection"]],
  growth: [["g-lead","Leadership"],["g-prod","Productivity & Time"],["g-groom","Grooming & Presentation"],["g-goals","Goals & Habits"],["g-speak","Public Speaking"],["g-biz","Business & Ventures"],["g-content","Content Creation"],["g-money","Personal Finance"]],
  mentorship: [["m-med","Medical Careers"],["m-exams","Exams (USMLE, GRE)"],["m-lawsub","Law Students"],["m-musicsub","Music & Ministry"],["m-writing","Writing & Publishing"],["m-business","Business & Entrepreneurship"],["m-contentsub","Content Creation"],["m-life","Life & Career Direction"]],
  research: [["r-design","Proposal & Study Design"],["r-lit","Literature Review"],["r-stats","Data Analysis & Statistics"],["r-pub","Writing & Publishing"],["r-qi","Clinical Audit & Quality"],["r-informatics","Health Informatics"]],
  health: [["h-digital","Digital Health Records"],["h-outreachsub","Community Outreach"],["h-edu","Health Education"],["h-train","Staff Training"],["h-quality","Clinical Audit & Quality"],["h-placesub","Placements & Partnerships"]],
  philanthropy: [["ph-edu","Education"],["ph-health","Health"],["ph-food","Food, Water & Hygiene"],["ph-faith","Faith & Community"],["ph-monthly","Monthly Giving"]],
  sponsorship: [["sp-students","Students & Exam Candidates"],["sp-creatives","Musicians, Authors & Creators"],["sp-corp","Corporate Sponsors"]],
  fitness: [["f-workout","Home Workouts"],["f-food","Nutrition & Ghanaian Meals"],["f-weight","Weight Loss"],["f-shift","Fitness for Shift Workers"],["f-track","Tracking & Habits"]],
  apps: [["a-study","Study Apps"],["a-faith","Faith Apps"],["a-biz","Business & Productivity"],["a-health","Health & Fitness"],["a-creator","Creator Tools"],["a-music","Music Apps"]]
};
/* Where the existing products sit */
const SUB_MAP = {
  "gre-hall":"gre-strategy,gre-verbal,gre-quant,a-study","gre-vocab-book":"gre-vocab","gre-vocab-app":"gre-vocab","gre-tests":"gre-strategy,gre-verbal,gre-quant","gre-verbal":"gre-verbal","gre-quant":"gre-quant","gre-awa-guide":"gre-awa","gre-ai-tutor":"gre-awa,gre-strategy","gre-mistakes":"gre-strategy","gre-docs":"gre-strategy","gre-bundle":"gre-strategy",
  "law-desk":"law-const,law-gls,law-contract,law-torts,law-writing,a-study","law-const12":"law-const","law-const-short":"law-const","law-contract":"law-contract","law-gls":"law-gls","law-briefs":"law-const,law-gls,law-contract,law-torts","law-sim":"law-writing","law-latin":"law-gls,law-juris","law-pastq":"law-const,law-contract,law-torts,law-gls","law-tutor":"law-writing","law-games":"law-contract,law-torts","law-bundle":"law-const,law-contract,law-gls",
  "sf-desk":"u1-tools,u2-tools,u3-tools,a-study","ua-step1":"u1-tools","s1-qbank":"u1-tools","s1-labs":"u1-tools,u1-heme,u1-renal,u2-tools,u3-tools","s1-mnem":"u1-biochem,u1-micro,u1-pharm,u1-immuno,u1-genetics","s1-cards":"u1-tools","s1-plan":"u1-tools","s1-games":"u1-tools","s1-b9b12":"u1-heme,u1-biochem","s1-explain":"u1-tools","s1-gym":"u1-tools","s1-bundle":"u1-tools",
  "s2-qbank":"u2-tools","ua-step2":"u2-tools","s2-cases":"u2-im","s2-cards":"u2-tools","s2-nbs":"u2-im,u2-surg,u2-peds,u2-obgyn,u2-psych","s2-plan":"u2-tools","s2-tutor":"u2-tools,u3-tools","s2-finals":"u2-im,u2-surg,a-study","s2-im-video":"u2-im","s2-bundle":"u2-tools",
  "s3-checklist":"u3-amb,u3-acute,u2-im","s3-qbank":"u3-tools","ua-step3":"u3-tools","s3-ccs":"u3-ccs","s3-abstracts":"u3-biostat,r-stats","s3-drug-ads":"u3-biostat","s3-cards":"u3-tools","s3-shifts":"u3-tools","s3-ethics":"u3-ethics","s3-strategy":"u3-tools","s3-bundle":"u3-tools",
  "piano-zero":"p-begin","piano-chords-style":"p-chords,p-afro","piano-voicings":"p-improv","piano-major-scale":"p-theory","piano-any-chord":"p-chords,p-theory","piano-four-chords":"p-chords","piano-chord-builder":"p-chords,a-music","piano-one-to-one":"p-begin,m-musicsub","piano-practice-log":"p-tech,a-music","piano-worship-sets":"p-gospel,pr-worship,a-music","piano-gospel-12":"p-gospel","piano-bundle":"p-begin",
  "ink-studio":"w-draft,a-creator","book-builder":"w-ai","ink-shelf":"w-read","ink-goals":"w-draft","book-sales-kit":"w-market","book-plain":"w-edit","sell-digital":"w-market,g-biz","book-launch-plan":"w-market","book-prompter":"w-market","book-90":"w-draft","book-bundle":"w-draft",
  "selah-app":"pr-daily,a-faith","selah-watches":"pr-daily","selah-journal":"pr-journal","selah-plans":"pr-bible","selah-notes":"pr-bible","steward-faith":"pr-purpose,g-goals,a-faith","pray-daily":"pr-daily","pray-students":"pr-students","pray-diligent":"pr-purpose","pray-audio":"pr-bible","prayer-bundle":"pr-daily",
  "poise-app":"g-groom,g-lead,a-biz","lead-habits":"g-lead","groom-routine":"g-groom","daily-hub":"g-prod,a-biz","steward-coach":"g-prod","steward-year":"g-goals","venture-desk":"g-biz,m-business,a-biz","content-year":"g-content,a-creator","cue-prompter":"g-content,g-speak,a-creator","lead-course":"g-lead","growth-bundle":"g-prod",
  "m-medical":"m-med","m-usmle":"m-exams","m-law":"m-lawsub","m-gre":"m-exams","m-music":"m-musicsub","m-content":"m-contentsub","m-author":"m-writing","m-circle":"m-life","m-systems":"m-exams","m-venture":"m-business","m-exam":"m-exams","m-clarity":"m-life",
  "r-mentor":"r-design","r-slot":"r-design","r-abstracts":"r-lit","r-reader":"r-lit","r-his-brief":"r-informatics,h-digital","r-review":"r-pub","r-analysis":"r-stats","r-abstract-sub":"r-pub","r-proposal":"r-design","r-audit":"r-qi","r-biostat":"r-stats","r-news":"r-design",
  "h-legal":"h-digital","h-roadmap":"h-digital","h-his-consult":"h-digital","h-his-pilot":"h-digital","h-outreach":"h-outreachsub","h-education":"h-edu","h-shift-training":"h-train","h-church-day":"h-outreachsub","h-audit":"h-quality","h-placement":"h-placesub","h-cosponsor":"h-outreachsub",
  "g-exam-materials":"ph-edu","g-screening":"ph-health","g-books":"ph-edu","g-meals":"ph-food","g-scholarship":"ph-edu","g-app-gift":"ph-edu","g-youth-piano":"ph-faith","g-hygiene":"ph-food","g-health-ed":"ph-health","g-monthly":"ph-monthly",
  "sp-usmle":"sp-students","sp-gre":"sp-students","sp-law":"sp-students","sp-exam-fee":"sp-students","sp-pianist":"sp-creatives","sp-author":"sp-creatives","sp-creator":"sp-creatives","sp-bronze":"sp-corp","sp-silver":"sp-corp","sp-gold":"sp-corp",
  "fit-app":"f-track,a-health","fit-rotation":"f-workout","fit-moves":"f-workout","fit-food":"f-food","fit-belly":"f-weight","fit-milestones":"f-weight","fit-water":"f-track","fit-measure":"f-track","fit-shift":"f-shift","fit-walk":"f-workout","fit-bundle":"f-weight",
  "apps-all":"a-study,a-faith,a-biz","apps-shift":"a-biz,a-health"
};
/* New topic-level products: one set per topic. They start as "Coming soon" until you make them. */
const TOPIC_TEMPLATES = {
  study: [["notes","Revision Notes","eBook",80,t => `Concise, exam-focused notes on ${t}, with tables, summaries and memory tricks.`],
          ["qbank","Question Bank","Question Bank",120,t => `Exam-style questions on ${t} with a full explanation for every answer.`],
          ["video","Video Lessons","Video Course",200,t => `Short video lessons that explain ${t} step by step.`],
          ["cards","Flashcards","App",60,t => `Spaced-repetition cards for the ${t} facts you must recall fast.`]],
  law:   [["notes","Revision Notes","eBook",80,t => `Structured revision notes on ${t}: principles, statutes and leading cases.`],
          ["briefs","Case Briefs","eBook",100,t => `Leading ${t} cases briefed: facts, issue, holding and ratio.`],
          ["pastq","Past Questions & Model Answers","Question Bank",90,t => `Past examination questions in ${t} with model answers using IRAC.`],
          ["video","Video Lectures","Video Course",200,t => `Video lectures that walk through ${t} topic by topic.`]],
  piano: [["video","Video Lessons","Video Course",250,t => `Step-by-step video lessons on ${t} for church and gospel pianists.`],
          ["pack","Practice Pack","PDF Guide",80,t => `Printable exercises and charts for ${t}, with a weekly practice plan.`],
          ["audio","Play-Along Tracks","Audio",60,t => `Backing tracks at slow and full speed to practise ${t}.`]],
  writing:[["guide","Guide","eBook",80,t => `A practical guide to ${t} for first-time authors.`],
          ["tpl","Templates","Template",60,t => `Fill-in templates and checklists for ${t}.`],
          ["workshop","Workshop","Video Course",250,t => `A recorded workshop on ${t}, with exercises.`]],
  prayer:[["book","Prayer Book","eBook",50,t => `Prayers and scriptures on ${t} for 31 days.`],
          ["plan","Devotional Plan","Planner",40,t => `A guided devotional plan on ${t} with daily readings and reflection prompts.`],
          ["audio","Audio Devotions","Audio",60,t => `Short audio devotions on ${t} for quiet time.`]],
  growth:[["guide","Guide","eBook",70,t => `A practical guide to ${t} for busy professionals.`],
          ["workbook","Workbook","Template",50,t => `Exercises and trackers to build ${t} week by week.`],
          ["class","Masterclass","Video Course",250,t => `A video masterclass on ${t}, with real examples.`]],
  fitness:[["plan","Plan","PDF Guide",70,t => `A 4-week plan for ${t} using local foods and home routines.`],
          ["video","Video Guide","Video Course",150,t => `Follow-along videos for ${t}.`]],
  research:[["guide","Starter Guide","PDF Guide",80,t => `A step-by-step starter guide to ${t} for students and clinicians.`],
          ["workshop","Workshop","Workshop",300,t => `A live online workshop on ${t}, with templates.`]],
  mentorship:[["group","Group Mentorship Call","Program",80,t => `A monthly group call on ${t}: questions answered, plans reviewed.`]]
};
const TEMPLATE_FOR = { gre:"study", usmle1:"study", usmle2:"study", usmle3:"study", law:"law", piano:"piano", writing:"writing", prayer:"prayer", growth:"growth", fitness:"fitness", research:"research", mentorship:"mentorship" };
const TOPIC_PREFIX = { gre:"GRE ", usmle1:"Step 1 ", usmle2:"Step 2 CK ", usmle3:"Step 3 " };
function buildTopicProducts(){
  const out = [];
  Object.entries(TEMPLATE_FOR).forEach(([catId, tk]) => (SUBS[catId] || []).forEach(([sid, sname]) => {
    if (/tools$/.test(sid)) return;
    TOPIC_TEMPLATES[tk].forEach(([k, label, type, price, desc]) => out.push({
      id: sid + "-" + k, cat: catId, type, price, title: `${TOPIC_PREFIX[catId] || ""}${sname}: ${label}`, short: desc(sname),
      also: [], subs: [sid], featured: false, status: "soon", partner: "", source: "", deliveryLink: "", topicMade: true }));
  }));
  return out;
}
DEFAULT_CATEGORIES.forEach(c => { c.subs = (SUBS[c.id] || []).map(x => x.slice()); });
DEFAULT_PRODUCTS.forEach(p => { p.subs = (SUB_MAP[p.id] || "").split(",").filter(Boolean); });
buildTopicProducts().forEach(p => { if (!DEFAULT_PRODUCTS.find(x => x.id === p.id)) DEFAULT_PRODUCTS.push(p); });

