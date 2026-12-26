import type { RecordTopic } from "./record-light";

export const INSTALL_HREF = "https://app.lextutor.online/?install=1";
export const APP_HREF = "https://app.lextutor.online/";
export const PRIVACY_HREF = "https://app.lextutor.online/privacy";
export const TERMS_HREF = "https://app.lextutor.online/terms";
export const FOUNDER_EMAIL = "paul@lextutor.online";

export const HOME_HREF = "/";
export const WORKSPACES_HREF = "/workspaces";
export const ENGINE_HREF = "/engine";
export const LIBRARY_HREF = "/library";
export const QUESTIONS_HREF = "/questions";
export const POSITION_PAPER_HREF = "/research/The-Reliability-Gap-Position-Paper.pdf";

export const navItems = [
  { href: "/#workspaces", label: "Workspaces" },
  { href: ENGINE_HREF, label: "Engine" },
  { href: "/#courses", label: "Courses" },
] as const;

export const footerItems = [
  { href: "/#workspaces", label: "Workspaces" },
  { href: "/#courses", label: "Courses" },
  { href: ENGINE_HREF, label: "Engine" },
  { href: LIBRARY_HREF, label: "Library" },
  { href: QUESTIONS_HREF, label: "Questions" },
] as const;

export const detailItems = [
  { href: ENGINE_HREF, title: "How Lexa checks an answer", line: "Fixed rules, then typed decisions, then the note on your own words." },
  { href: LIBRARY_HREF, title: "The statutes, rules and cases it reads", line: "79 Nigerian enactments, and 415 cases read in the judgment or law report." },
  { href: QUESTIONS_HREF, title: "Questions and answers", line: "Legal grounding, coverage and installation." },
] as const;

export const heroCopy = {
  lines: ["Train the judgment", "the exam demands."],
  lede: "Build procedural fluency to Nigerian Law School examinable standards using past Bar examination papers, assemble court processes in strict sequence, and see every answer checked line by line against the Nigerian statutes and judicial precedents it answers to.",
  primary: "See Lexa read an answer",
  secondary: "Sign in",
} as const;

export const premiseCopy = {
  statement:
    "Law is structural and interpretive. LexTutor checks the structure with fixed rules, reads the interpretation with a model held to the record, and ties each finding to the rule or authority behind it.",
} as const;

// Lexa introduces herself, then reads one answer to a past question: one good point, then one to fix (founder, 26 December
// 2026: "one good point then one bad point is enough"). What she says of it is hers, from a live review of these words that
// day (Civil Litigation, 2025 Question 3(a)): Solid. The same answer with that fix made was Exam-ready (second, again, more):
// that second try is told in the Review demo on a computer, not here.
export const lexaCopy = {
  levels: ["Not quite", "Developing", "Solid", "Strong", "Exam-ready"],
  first: 2,
  second: 4,
  notes: [
    {
      kind: "Recognised",
      text: "You have correctly identified summary judgment as the expeditious procedure and cited Order 13 rule 1 of the High Court of Lagos State (Civil Procedure) Rules 2019 with precision.",
    },
    {
      kind: "Fix first",
      text: "State that delivery was confirmed and only payment remains outstanding, leaving nothing triable. Tie the “no defence” belief to those facts so the examiner sees you are not reciting the rule but applying it.",
    },
  ],
  again: { kind: "Recognised", text: "Your grounding facts nail the three essentials: supply, confirmed delivery, and the unpaid balance." },
  says: {
    open: ["Let me show you.", ""],
    end: ["Solid. Fix that and it’s Exam-ready.", "Now give me one of yours."],
  },
};
/** The answer, in its two sentences; `more` is what the second try adds, before the full stop. */
export const lexaAnswer = [
  { n: 1, text: "I will apply for summary judgment under Order 13 Rule 1 of the High Court of Lagos State (Civil Procedure) Rules 2019", more: "" },
  {
    n: 2,
    text: "The affidavit will state that the defendant has no defence to the action",
    more: ": Alhaji Shinkafa supplied all 6,000 bags, Mallam Mai Rogo confirmed delivery, and ₦202,000,000.00 is still owed",
  },
] as const;

// The authorities a learner keeps leaving out, as the app lists them (its Lexa Points). The sections are CAMA 2020's own
// words and the questions are the ones that need them; the counts and dates are one example learner's.
export const lexaPoints = [
  {
    pinpoint: "Section 18(2)",
    area: "Types of companies that can be registered",
    cited: 1,
    needed: 4,
    missed: "8 Dec",
    holds: "one person may form and incorporate a private company",
    answers: [
      { when: "8 Dec", what: "2023 Question 1(c)", cited: false },
      { when: "24 Nov", what: "2022 Question 1(a)", cited: false },
      { when: "9 Nov", what: "2012 Question 1(a)", cited: true },
    ],
  },
  {
    pinpoint: "Section 241(1)",
    area: "Increase and reduction in share capital and 1 more",
    cited: 1,
    needed: 3,
    missed: "1 Dec",
    holds: "The notice required for all types of general meetings is 21 days from the date on which the notice was sent out",
    answers: [
      { when: "1 Dec", what: "2017 Question 3(e)(i)", cited: false },
      { when: "18 Nov", what: "2010 Question 6(d)", cited: false },
      { when: "2 Nov", what: "2009 Question 4(c)", cited: true },
    ],
  },
  {
    pinpoint: "Section 258(2)",
    area: "Conversion and re-registration of companies",
    cited: 2,
    needed: 5,
    missed: "27 Nov",
    holds: "A resolution is a special resolution when it has been passed by at least three fourths of the votes cast by members of the company",
    answers: [
      { when: "27 Nov", what: "2023 Question 5(a)", cited: false },
      { when: "20 Nov", what: "2016 Question 3(a)", cited: true },
      { when: "6 Nov", what: "2009 Question 1(c)", cited: false },
    ],
  },
] as const;

export const workspaceIndex = [
  { id: "ws-answer", verb: "Answer", mode: "Paper Practice" },
  { id: "ws-trace", verb: "Trace", mode: "Topic Drilldown" },
  { id: "ws-build", verb: "Build", mode: "Draft Lab" },
  { id: "ws-review", verb: "Review", mode: "Lexa Points" },
] as const;

export interface SittingPoint {
  label: string;
  c: number;
  o: number;
  desc: string;
  kind: "Compulsory" | "Optional" | "Not set";
}

export const dtcData: SittingPoint[] = [
  { label: "2010", c: 1, o: 2, desc: "3 parts · Question 4 (compulsory, 1 part); Question 2 (optional, 2 parts)", kind: "Compulsory" },
  { label: "2011 May", c: 0, o: 1, desc: "1 part · Question 2 (optional, 1 part)", kind: "Optional" },
  { label: "2011 Aug", c: 0, o: 1, desc: "1 part · Question 2 (optional, 1 part)", kind: "Optional" },
  { label: "2012 May", c: 1, o: 4, desc: "5 parts · Question 1 (compulsory, 1 part); Questions 2 & 6 (optional, 4 parts)", kind: "Compulsory" },
  { label: "2012 Aug", c: 1, o: 3, desc: "4 parts · Question 4 (compulsory, 1 part); Question 6 (optional, 3 parts)", kind: "Compulsory" },
  { label: "2014 Aug", c: 1, o: 1, desc: "2 parts · Question 1 (compulsory, 1 part); Question 2 (optional, 1 part)", kind: "Compulsory" },
  { label: "2016 Sep", c: 1, o: 4, desc: "5 parts · Question 4 (compulsory, 1 part); Questions 2 & 3 (optional, 4 parts)", kind: "Compulsory" },
  { label: "2017 Aug", c: 0, o: 1, desc: "1 part · Question 6 (optional, 1 part)", kind: "Optional" },
  { label: "2018 Aug", c: 0, o: 0, desc: "Not set in this sitting", kind: "Not set" },
  { label: "2019", c: 2, o: 0, desc: "2 parts · Question 1 (compulsory, 2 parts)", kind: "Compulsory" },
  { label: "2020 Jan", c: 0, o: 1, desc: "1 part · Question 6 (optional, 1 part)", kind: "Optional" },
  { label: "2020 Dec resit", c: 1, o: 0, desc: "1 part · Question 4 (compulsory, 1 part)", kind: "Compulsory" },
  { label: "2021", c: 1, o: 2, desc: "3 parts · Question 1 (compulsory, 1 part); Questions 3 & 6 (optional, 2 parts)", kind: "Compulsory" },
  { label: "2022", c: 0, o: 1, desc: "1 part · Question 5 (optional, 1 part)", kind: "Optional" },
  { label: "2023", c: 0, o: 6, desc: "6 parts · Question 3 (optional, 6 parts)", kind: "Optional" },
  { label: "2023 Jul resit", c: 0, o: 0, desc: "Not set in this sitting", kind: "Not set" },
  { label: "2024", c: 0, o: 10, desc: "10 parts · Question 3 (4 parts); Question 6 (6 parts)", kind: "Optional" },
  { label: "2025", c: 0, o: 0, desc: "Not set in this sitting", kind: "Not set" },
  { label: "2026", c: 0, o: 3, desc: "3 parts · Question 5 (1 part); Question 6 (2 parts)", kind: "Optional" },
  { label: "2026 May resit", c: 5, o: 1, desc: "6 parts · Question 4 (compulsory, 5 parts); Question 5 (optional, 1 part)", kind: "Compulsory" },
];

export const spotlightSteps = [
  {
    el: "0",
    tagClass: "fix" as const,
    tagText: "Correction",
    step: "1 of 2",
    title: "Cite the enabling Rules of Court",
    why: "You brought the motion solely under inherent jurisdiction. In Lagos, a motion must state the specific Rule of Court that gives the judge power to enlarge time.",
    write:
      "BROUGHT PURSUANT TO ORDER 43 RULE 1(1) AND ORDER 48 RULE 4 OF THE HIGH COURT OF LAGOS STATE (CIVIL PROCEDURE) RULES 2019 AND UNDER THE INHERENT JURISDICTION OF THIS HONOURABLE COURT",
    rule: "Lagos CPR 2019 · Order 43 Rule 1(1) & Order 48 Rule 4",
  },
  {
    el: "1",
    tagClass: "develop" as const,
    tagText: "Strengthen",
    step: "2 of 2",
    title: "Pray for extension of time and a deeming order",
    why: "You asked only for leave to defend. Because Mallam Mai Rogo is already out of time, pray expressly for an extension of time to file the Memorandum of Appearance and Statement of Defence, plus a deeming order.",
    write:
      "AN ORDER extending the time within which the Defendant/Applicant may file his Memorandum of Appearance and Statement of Defence out of time, and deeming the processes already filed and served as properly filed and served.",
    rule: "Lagos CPR 2019 · Order 48 Rule 4",
  },
] as const;

export interface Course {
  title: string;
  short: string;
  /** The course's room: its dark, its colour and its glow. */
  deep: string;
  mid: string;
  glow: string;
  cardDeep: string;
  cardMid: string;
  hi: string;
  papers: number;
  questions: number;
  drafts: number;
  /** First and last sitting on the record. */
  years: [string, string];
  /** The compulsory questions: "14" is Questions 1 and 4. */
  compulsory: string;
  /** The three topics set most often, from the app's own record of its past papers. */
  topics: RecordTopic[];
}

export const coursesCopy = {
  intro:
    "The whole Nigerian Law School Bar Part II syllabus. Each course keeps its own colour, statutes, past papers and drafting forms.",
  ask: "What the papers keep asking",
};

export const courses: Course[] = [
  {
    title: "Civil Litigation",
    short: "Civil",
    deep: "#0b241d",
    mid: "#12493c",
    glow: "rgba(52, 168, 137, 0.24)",
    cardDeep: "#081c16",
    cardMid: "#145646",
    hi: "#a8f0c6",
    papers: 20,
    questions: 120,
    drafts: 173,
    years: ["2010", "2026"],
    compulsory: "14",
    topics: [
      {
        name: "Commencement of Actions in High Court",
        asked: ["13", "24", "156", "6", "4", "12", "13", "14", "146", "1236", "4", "125", "16", "5", "46", "", "24", "1345", "56", "146"],
      },
      {
        name: "Parties to a Civil Suit",
        asked: ["12", "3", "146", "46", "12356", "25", "134", "146", "4", "3", "", "2", "1", "2", "134", "3", "16", "1", "6", "24"],
      },
      {
        name: "Closing Address, Judgment and Enforcement of Judgment",
        asked: ["5", "5", "", "2", "3", "", "35", "45", "16", "1", "1", "45", "26", "16", "126", "1", "4", "13456", "2", "356"],
      },
    ],
  },
  {
    title: "Criminal Litigation",
    short: "Criminal",
    deep: "#2b0810",
    mid: "#5e131f",
    glow: "rgba(209, 61, 77, 0.24)",
    cardDeep: "#23060c",
    cardMid: "#6b1724",
    hi: "#ffcabd",
    papers: 16,
    questions: 96,
    drafts: 42,
    years: ["2013", "2026"],
    compulsory: "14",
    topics: [
      {
        name: "Examination of Witnesses",
        asked: ["2", "4", "4", "4", "4", "6", "4", "4", "245", "45", "4", "34", "45", "456", "24", "46"],
      },
      {
        name: "Drafting, Quashing and Amending Charges",
        asked: ["1", "16", "1", "1", "1", "15", "1", "12", "12", "1", "13", "1", "1", "15", "13", "1"],
      },
      {
        name: "Attendance of Parties and Arraignment",
        asked: ["456", "345", "235", "2", "24", "234", "156", "2356", "5", "25", "", "23", "36", "5", "12346", "1256"],
      },
    ],
  },
  {
    title: "Corporate Law Practice",
    short: "Corporate",
    deep: "#0a1836",
    mid: "#17366f",
    glow: "rgba(73, 129, 224, 0.24)",
    cardDeep: "#08132c",
    cardMid: "#1a3f82",
    hi: "#bdd7ff",
    papers: 20,
    questions: 119,
    drafts: 93,
    years: ["2009", "2026"],
    compulsory: "14",
    topics: [
      {
        name: "Corporate Governance: Legal Framework, Directors and Secretaries",
        asked: ["456", "5", "46", "456", "2", "2", "5", "56", "4", "26", "5", "146", "6", "34", "3", "6", "1", "1246", "46", "124"],
      },
      {
        name: "Membership, Meetings and Resolutions",
        asked: ["134", "24", "56", "6", "2", "46", "5", "12", "3", "24", "2", "1", "5", "", "", "6", "1", "12", "46", "34"],
      },
      {
        name: "Post-Incorporation Matters in Business and Non-Business Organisations",
        asked: ["1", "56", "6", "123", "", "23456", "2", "13", "35", "2346", "", "134", "15", "14", "", "13456", "456", "12", "6", "136"],
      },
    ],
  },
  {
    title: "Property Law Practice",
    short: "Property",
    deep: "#381506",
    mid: "#8a3a17",
    glow: "rgba(230, 124, 60, 0.26)",
    cardDeep: "#2d1004",
    cardMid: "#99421a",
    hi: "#ffe0ba",
    papers: 22,
    questions: 132,
    drafts: 155,
    years: ["2009", "2026"],
    compulsory: "14",
    topics: [
      {
        name: "Sale of Land: Title, Completion and Perfection",
        asked: ["1245", "1236", "12356", "146", "4", "1235", "135", "12456", "123456", "2356", "136", "13", "245", "2", "245", "12356", "1234", "136", "1", "14", "256", "12456"],
      },
      {
        name: "Leases: Covenants, Determination and Drafting",
        asked: ["56", "145", "134", "13", "1235", "15", "4", "46", "56", "5", "135", "3", "4", "1", "3", "56", "24", "235", "35", "23", "46", "14"],
      },
      {
        name: "Transactions Affecting Land, the Applicable Laws and Billing",
        asked: ["156", "1456", "1246", "123", "2346", "1236", "2356", "15", "35", "1", "235", "12356", "23456", "2", "4", "126", "1234", "6", "1", "4", "", "14"],
      },
    ],
  },
  {
    title: "Professional Ethics & Skills",
    short: "Ethics",
    deep: "#1e0e30",
    mid: "#43235f",
    glow: "rgba(153, 96, 216, 0.24)",
    cardDeep: "#180a26",
    cardMid: "#4e2970",
    hi: "#e5ceff",
    papers: 21,
    questions: 106,
    drafts: 113,
    years: ["2010", "2026"],
    compulsory: "",
    topics: [
      {
        name: "Duties to Court, State, Colleagues, Profession and Contempt",
        asked: ["4", "1", "", "2", "24", "124", "124", "134", "24", "1", "12346", "346", "14", "123", "2", "1456", "6", "35", "3456", "13", "2345"],
      },
      {
        name: "Letters, Minutes, Office Memoranda, CVs and Legal Opinions",
        asked: ["3", "23", "24", "134", "12", "14", "13", "13", "13", "12", "34", "45", "125", "26", "16", "245", "134", "4", "", "2456", "136"],
      },
      {
        name: "Duties of Counsel to Client",
        asked: ["1", "12", "12", "13", "1", "4", "2", "134", "123", "12", "", "", "123", "12", "245", "5", "345", "156", "245", "12", "12345"],
      },
    ],
  },
];

export const indexedStatutes = [
  "Constitution of the Federal Republic of Nigeria 1999",
  "Evidence Act 2011 (as amended 2023)",
  "High Court of Lagos State (Civil Procedure) Rules 2019",
  "High Court of the FCT (Civil Procedure) Rules 2025",
  "Federal High Court (Civil Procedure) Rules 2019",
  "Court of Appeal Rules 2021",
  "Supreme Court Rules 2024",
  "Fundamental Rights (Enforcement Procedure) Rules 2009",
  "Administration of Criminal Justice Act 2015",
  "Administration of Criminal Justice Law of Lagos State 2021",
  "Criminal Code Act",
  "Penal Code Act 1960",
  "Police Act 2020",
  "Companies and Allied Matters Act 2020",
  "Companies Regulations 2021",
  "Investments and Securities Act 2025",
  "Banks and Other Financial Institutions Act 2020",
  "Federal Competition and Consumer Protection Act 2019",
  "Arbitration and Mediation Act 2023",
  "Money Laundering (Prevention and Prohibition) Act 2022",
  "Nigeria Data Protection Act 2023",
  "Land Use Act",
  "Lagos State Tenancy Law 2011",
  "Land Registration Law of Lagos State 2015",
  "Mortgage and Property Law of Lagos State 2010",
  "Property and Conveyancing Law 1959",
  "Wills Law of Lagos State",
  "Stamp Duties Act",
  "Legal Practitioners Act",
  "Rules of Professional Conduct for Legal Practitioners 2023",
] as const;

export const casesRowA = [
  { name: "Madukolu v Nkemdilim", cite: "(1962) 2 SCNLR 341" },
  { name: "Njemanze v Shell BP", cite: "(1966) 1 All NLR 8" },
  { name: "Incar v Benson", cite: "(1975) 3 SC 117" },
  { name: "Kigo v Holman", cite: "(1980) 5-7 SC 60" },
  { name: "Sodipo v Lemminkainen", cite: "(1986) 1 NWLR (Pt. 15) 220" },
  { name: "Egbe v Adefarasin", cite: "(1987) 1 NWLR (Pt. 47) 1" },
  { name: "Obodo v Olomu", cite: "(1987) 3 NWLR (Pt. 59) 111" },
  { name: "Fawehinmi v N.B.A. (No. 1)", cite: "(1989) 2 NWLR (Pt. 105) 494" },
] as const;

export const casesRowB = [
  { name: "UTC v Pamotei", cite: "(1989) 2 NWLR (Pt. 103) 244" },
  { name: "African Petroleum v Owodunni", cite: "(1991) 8 NWLR (Pt. 210) 391" },
  { name: "Agidigbi v Agidigbi", cite: "(1996) 6 NWLR (Pt. 454) 300" },
  { name: "A.-G., Fed. v A.-G., Abia State", cite: "(2001) 11 NWLR (Pt. 725) 689" },
  { name: "Mark v Eke", cite: "(2004) 5 NWLR (Pt. 865) 54" },
  { name: "Onuorah v K.R.P.C.", cite: "(2005) 6 NWLR (Pt. 921) 393" },
  { name: "Okafor v Nweke", cite: "(2007) 10 NWLR (Pt. 1043) 521" },
  { name: "Kubor v Dickson", cite: "(2013) 4 NWLR (Pt. 1345) 534" },
  { name: "Dickson v Sylva", cite: "(2017) 8 NWLR (Pt. 1567) 167" },
] as const;

export const faqItems = [
  {
    q: "How does LexTutor anchor every review to Nigerian law?",
    a: "Every evaluation is constrained to LexTutor’s indexed library of 79 Nigerian statutes, Rules of Court, and practice regulations alongside 415 judicial authorities read directly in the full judgment or Nigerian law report. Statutory construction, including non-obstante overrides, subordinate “subject to” qualifiers, domesticated versus ratified international conventions, and jurisdiction-specific procedure across Lagos, Abuja, and the Federal High Court, is checked before any note is written.",
    defaultOpen: true,
  },
  {
    q: "Is Lexa a person?",
    a: "No. Lexa is LexTutor’s AI. She checks your work against Nigerian statutes, rules and cases.",
    defaultOpen: false,
  },
  {
    q: "How does LexTutor differ from general AI chatbots for Nigerian Law School preparation?",
    a: "Unlike general-purpose AI chatbots that generate prose from open-web probability and frequently blur Lagos CPR 2019 with FCT Abuja rules, LexTutor runs deterministic checks against 79 indexed Nigerian statutes and Rules of Court alongside 415 report-verified judicial authorities before drafting a single note.",
    defaultOpen: false,
  },
  {
    q: "How does LexTutor prevent fabricated Nigerian cases and outdated statutes?",
    a: "Every evaluation is constrained to LexTutor’s indexed statutory corpus, including CAMA 2020, ISA 2025, FCT CPR 2025, Lagos CPR 2019, Evidence Act 2011 (as amended 2023), RPC 2023, and Supreme Court Rules 2024, and to a verified Case Layer read directly in the full judgment or Nigerian law report. Where a required authority or procedural step is absent, Lexa flags the omission rather than inventing citations.",
    defaultOpen: false,
  },
  {
    q: "How do I install LexTutor on Android, iPhone, or desktop?",
    a: "Tap Install the app to open app.lextutor.online/?install=1. On Android Chrome and desktop browsers it installs in one tap; on iPhone Safari tap Share then Add to Home Screen. No app store is needed: open the installed icon and sign in with Google.",
    defaultOpen: false,
  },
  {
    q: "Which courses and exam years are included?",
    a: "All five Nigerian Law School courses: Civil Litigation (2010–2026), Criminal Litigation (2013–2026), Corporate Law Practice (2009–2026), Property Law Practice (2009–2026), and Professional Ethics and Skills (2010–2026): 573 past questions in 2,972 parts across 99 papers, with 560 studio-mastered scenario read-alouds.",
    defaultOpen: false,
  },
  {
    q: "What is included for free when I sign in?",
    a: "Every new Google account starts with three full reviews from Lexa free across past examination questions and Draft Lab processes before you decide to subscribe.",
    defaultOpen: false,
  },
] as const;

export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://lextutor.online/#organization",
      name: "LexTutor",
      legalName: "LexTutor Corp",
      url: "https://lextutor.online/",
      founder: {
        "@type": "Person",
        name: "Ayooluwa Paul Obembe, Esq.",
        jobTitle: "Founder & Legal Engineer",
      },
      email: "paul@lextutor.online",
      areaServed: { "@type": "Country", name: "Nigeria" },
      description:
        "Written theory and legal drafting evaluation system proven across the Nigerian Law School Bar Part II regimen. Constrained to indexed Nigerian Rules of Court, federal and state statutes, statutory construction canons (non-obstante clauses, subordinate clauses, incorporated conventions), and 415 report-verified judicial authorities. Distinct from Canadian vocabulary tool lextutor.ca.",
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://lextutor.online/#app",
      name: "LexTutor",
      applicationCategory: "EducationalApplication",
      operatingSystem: "Android, iOS, Windows, macOS (installs directly from the browser as a Progressive Web App)",
      url: "https://app.lextutor.online/",
      installUrl: "https://app.lextutor.online/?install=1",
      inLanguage: "en-NG",
      publisher: { "@id": "https://lextutor.online/#organization" },
      description:
        "Train the judgment the exam demands across all five Nigerian Law School courses: 2,972 past question parts from 573 questions across 99 papers (2009 to 2026), 560 studio-mastered scenario read-alouds, 576 Draft Lab legal drafting exercises, and line-by-line Lexa Points anchored to 79 primary Nigerian statutes and 415 report-verified cases.",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "NGN",
        description: "Three full reviews from Lexa, free on sign-in.",
      },
      featureList: [
        "Answer: Paper Practice across 99 past papers (2009 to 2026) with Question Close readiness analysis",
        "Trace: Topic Drilldown mapping compulsory and optional examination appearances across every sitting",
        "Build: Draft Lab checking formal Nigerian court processes, deeds, and resolutions component by component with Spotlight review",
        "Review: Lexa Points facing-page clause-level notes tied verbatim to Nigerian statutes and Case Layer holdings",
      ],
    },
    {
      "@type": "ItemList",
      "@id": "https://lextutor.online/#courses",
      name: "All Five Nigerian Law School Bar Part II Courses on LexTutor",
      itemListElement: [
        {
          "@type": "Course",
          position: 1,
          name: "Civil Litigation",
          provider: { "@id": "https://lextutor.online/#organization" },
          description:
            "20 papers, 120 questions, 635 parts (2010 to 2026), 173 Draft Lab tasks. Lagos CPR 2019, FCT CPR 2025, FHC CPR 2019, Court of Appeal Rules 2021, Evidence Act 2011.",
        },
        {
          "@type": "Course",
          position: 2,
          name: "Criminal Litigation",
          provider: { "@id": "https://lextutor.online/#organization" },
          description:
            "16 papers, 96 questions, 522 parts (2013 to 2026), 42 Draft Lab tasks. ACJA 2015, ACJL Lagos 2021, Criminal Code Act, Penal Code Act 1960, Police Act 2020.",
        },
        {
          "@type": "Course",
          position: 3,
          name: "Corporate Law Practice",
          provider: { "@id": "https://lextutor.online/#organization" },
          description:
            "20 papers, 119 questions, 587 parts (2009 to 2026), 93 Draft Lab tasks. CAMA 2020, Companies Regulations 2021, ISA 2025, BOFIA 2020, FCCPA 2019, AMA 2023.",
        },
        {
          "@type": "Course",
          position: 4,
          name: "Property Law Practice",
          provider: { "@id": "https://lextutor.online/#organization" },
          description:
            "22 papers, 132 questions, 660 parts (2009 to 2026), 155 Draft Lab tasks. Land Use Act, Lagos State Tenancy Law 2011, Land Registration Law of Lagos State 2015, PCL 1959.",
        },
        {
          "@type": "Course",
          position: 5,
          name: "Professional Ethics and Skills",
          provider: { "@id": "https://lextutor.online/#organization" },
          description:
            "21 papers, 106 questions, 568 parts (2010 to 2026), 113 Draft Lab tasks. Legal Practitioners Act, Rules of Professional Conduct 2023, Legal Practitioners Remuneration Order 2023.",
        },
      ],
    },
    {
      "@type": "ScholarlyArticle",
      "@id": "https://lextutor.online/research/The-Reliability-Gap-Position-Paper.pdf",
      headline: "The Reliability Gap: Why Artificial Intelligence Still Cannot Be Trusted with Legal Reasoning",
      url: "https://lextutor.online/research/The-Reliability-Gap-Position-Paper.pdf",
      encodingFormat: "application/pdf",
      inLanguage: "en",
      author: {
        "@type": "Person",
        name: "Ayooluwa Paul Obembe, Esq.",
        jobTitle: "Founder & Legal Engineer",
      },
      publisher: { "@id": "https://lextutor.online/#organization" },
      description:
        "A diagnostic field analysis examining the gap between fluent legal language and reliable legal reasoning across controlled studies and courtroom sanction records, introducing navigational discipline and six verification standards any credible legal AI system must satisfy: authority grounding, procedural fidelity, verified retrieval, commitment discipline, honest boundaries, and traceability.",
    },
  ],
};

export const questionsData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://lextutor.online/questions#faq",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};
