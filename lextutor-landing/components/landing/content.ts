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

export const navItems = [
  { href: "/#install", label: "Install" },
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
  lede: "Build procedural fluency to Nigerian Law School examinable standards using actual Bar examination papers, assemble court processes in strict sequence, and see every answer checked line by line against the Nigerian statutes and judicial precedents it answers to.",
  primary: "Install the app",
  secondary: "Sign in",
} as const;

export const premiseCopy = {
  statement:
    "Law is structural and interpretive. LexTutor checks the structure with fixed rules, reads the interpretation with a model held to the record, and ties each finding to the rule or authority behind it.",
  proofSourceTitle: "2025 Question 3(a) · Civil Litigation",
  proofSourceText:
    "A rice dealer in Lagos is owed the balance of ₦200,000,000.00 plus ₦2,000,000.00 transportation. What procedure will you use to recover the money expeditiously without full trial? Give reasons.",
  proofBefore: "I will commence the action under the ",
  proofFlag: "undefended list procedure",
  proofAfter: ", since the debtor has no defence to the claim.",
  proofNoteTitle: "Correction",
  proofNoteBody:
    "You advised the undefended list, but Lagos has no undefended list procedure. File an application for summary judgment with the originating process, supported by an affidavit and a written brief.",
  proofNoteCite: "Order 13 Rule 1 · High Court of Lagos State (Civil Procedure) Rules 2019",
  proofRuleLabel: "Order 13 Rule 1, as written",
} as const;

export const workspaceIndex = [
  { id: "ws-answer", num: "01", verb: "Answer", mode: "Paper Practice" },
  { id: "ws-trace", num: "02", verb: "Trace", mode: "Topic Drilldown" },
  { id: "ws-build", num: "03", verb: "Build", mode: "Draft Lab" },
  { id: "ws-review", num: "04", verb: "Review", mode: "Lexa Points" },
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

export interface CourseWorld {
  deep: string;
  mid: string;
  hi: string;
  glowSoft: string;
  mobileDeep: string;
  mobileMid: string;
  ord: string;
  railTag: string;
  title: string;
  num: number;
  sub: string;
  papers: string;
  questions: string;
  drafts: string;
  desc: string;
  mobileDesc: string;
  laws: string;
  mobileLaws: string;
}

export const courseWorlds: CourseWorld[] = [
  {
    deep: "#0b241d",
    mid: "#12493c",
    hi: "#a8f0c6",
    glowSoft: "rgba(52, 168, 137, 0.24)",
    mobileDeep: "#081c16",
    mobileMid: "#145646",
    ord: "01 / 05 · WEEKLY CURRICULUM",
    railTag: "01 · 2010–2026",
    title: "Civil Litigation",
    num: 635,
    sub: "PAST QUESTION PARTS · 2010–2026",
    papers: "20",
    questions: "120",
    drafts: "173 tasks",
    desc: "Jurisdiction, modes of commencement, pleadings, front-loading, interlocutory applications, summary judgment, trial advocacy, judgment enforcement, and appellate procedure across Lagos, FCT Abuja, and Federal High Courts.",
    mobileDesc:
      "Jurisdiction, commencement, front-loading, interlocutory applications, summary judgment, enforcement, and appeals across Lagos, FCT Abuja, and Federal High Courts.",
    laws: "Lagos State High Court (Civil Procedure) Rules 2019 · FCT Abuja CPR 2025 · Federal High Court CPR 2019 · Court of Appeal Rules 2021 · Evidence Act 2011 · CFRN 1999",
    mobileLaws: "Lagos CPR 2019 · FCT CPR 2025 · FHC CPR 2019 · Court of Appeal Rules 2021 · Evidence Act 2011",
  },
  {
    deep: "#2b0810",
    mid: "#5e131f",
    hi: "#ffcabd",
    glowSoft: "rgba(209, 61, 77, 0.24)",
    mobileDeep: "#23060c",
    mobileMid: "#6b1724",
    ord: "02 / 05 · WEEKLY CURRICULUM",
    railTag: "02 · 2013–2026",
    title: "Criminal Litigation",
    num: 522,
    sub: "PAST QUESTION PARTS · 2013–2026",
    papers: "16",
    questions: "96",
    drafts: "42 tasks",
    desc: "Arrest, searches, constitutional rights of suspects, criminal jurisdiction, institution of proceedings, drafting charges and informations, bail, plea bargaining, trial, sentencing, and criminal appeals.",
    mobileDesc:
      "Arrest, searches, constitutional rights of suspects, criminal jurisdiction, drafting charges and informations, bail, plea bargaining, trial, sentencing, and criminal appeals.",
    laws: "Administration of Criminal Justice Act 2015 · ACJL Lagos 2021 · Criminal Code Act · Penal Code Act 1960 · Police Act 2020 · Evidence Act 2011",
    mobileLaws: "ACJA 2015 · ACJL Lagos 2021 · Criminal Code Act · Penal Code Act 1960 · Police Act 2020",
  },
  {
    deep: "#0a1836",
    mid: "#17366f",
    hi: "#bdd7ff",
    glowSoft: "rgba(73, 129, 224, 0.24)",
    mobileDeep: "#08132c",
    mobileMid: "#1a3f82",
    ord: "03 / 05 · WEEKLY CURRICULUM",
    railTag: "03 · 2009–2026",
    title: "Corporate Law Practice",
    num: 587,
    sub: "PAST QUESTION PARTS · 2009–2026",
    papers: "20",
    questions: "119",
    drafts: "93 tasks",
    desc: "Company incorporation, business names, incorporated trustees, foreign participation, corporate governance, meetings and resolutions, share capital, debentures, restructuring, insolvency, and capital markets.",
    mobileDesc:
      "Incorporation, business names, incorporated trustees, foreign participation, meetings and resolutions, share capital, restructuring, insolvency, and capital markets.",
    laws: "Companies and Allied Matters Act 2020 · Companies Regulations 2021 · Investments and Securities Act 2025 · BOFIA 2020 · FCCPA 2019 · Arbitration and Mediation Act 2023",
    mobileLaws: "CAMA 2020 · Companies Regulations 2021 · ISA 2025 · BOFIA 2020 · FCCPA 2019 · AMA 2023",
  },
  {
    deep: "#381506",
    mid: "#8a3a17",
    hi: "#ffe0ba",
    glowSoft: "rgba(230, 124, 60, 0.26)",
    mobileDeep: "#2d1004",
    mobileMid: "#99421a",
    ord: "04 / 05 · WEEKLY CURRICULUM",
    railTag: "04 · 2009–2026",
    title: "Property Law Practice",
    num: 660,
    sub: "PAST QUESTION PARTS · 2009–2026",
    papers: "22",
    questions: "132",
    drafts: "155 tasks",
    desc: "Deeds and powers of attorney, sale of land, investigation of title, leases and tenancies, mortgages, perfection and Governor’s consent, Lagos electronic land registration, wills, probate, and property taxation.",
    mobileDesc:
      "Deeds and powers of attorney, sale of land, investigation of title, leases and tenancies, mortgages, Governor’s consent, Lagos land registration, wills, and probate.",
    laws: "Land Use Act · Lagos State Tenancy Law 2011 · Land Registration Law of Lagos State 2015 · Mortgage and Property Law 2010 · PCL 1959 · Wills Law",
    mobileLaws: "Land Use Act · Lagos Tenancy Law 2011 · Land Registration Law 2015 · PCL 1959 · Wills Law",
  },
  {
    deep: "#1e0e30",
    mid: "#43235f",
    hi: "#e5ceff",
    glowSoft: "rgba(153, 96, 216, 0.24)",
    mobileDeep: "#180a26",
    mobileMid: "#4e2970",
    ord: "05 / 05 · WEEKLY CURRICULUM",
    railTag: "05 · 2010–2026",
    title: "Professional Ethics & Skills",
    num: 568,
    sub: "PAST QUESTION PARTS · 2010–2026",
    papers: "21",
    questions: "106",
    drafts: "113 tasks",
    desc: "Regulatory organs of the legal profession, duties of counsel to client, court, state, and colleagues, trial advocacy skills, ADR, legal drafting and letter writing, law office management, remuneration, and discipline.",
    mobileDesc:
      "Regulatory organs of the Bar, duties of counsel to client, court, state, and colleagues, trial advocacy, ADR, legal drafting and letters, remuneration, and discipline.",
    laws: "Legal Practitioners Act · Rules of Professional Conduct for Legal Practitioners 2023 · Legal Practitioners’ Remuneration Order 2023 · Notaries Public Act 2023",
    mobileLaws: "Legal Practitioners Act · Rules of Professional Conduct 2023 · Remuneration Order 2023",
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
    a: "Every new Google account starts with five full reviews from Lexa free across past examination questions and Draft Lab processes before you decide to subscribe.",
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
        description: "Five full reviews from Lexa, free on sign-in.",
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
