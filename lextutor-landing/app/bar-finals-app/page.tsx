import type { Metadata } from "next";
import DetailPage from "@/components/landing/DetailPage";
import { APP_HREF, ENGINE_HREF, INSTALL_HREF, LIBRARY_HREF, QUESTIONS_HREF, WORKSPACES_HREF } from "@/components/landing/content";
import { COURSE_GUIDE_PAGES } from "@/components/landing/course-pages-data";
import { sharePage } from "@/components/landing/share";

const PAGE_TITLE = "Bar Finals App for Nigerian Law School (2026/2027) | LexTutor";
const PAGE_DESC =
  "LexTutor is the complete AI tutor, written-answer evaluation, and legal drafting app for Nigerian Law School Bar Part II. All 5 courses, 99 past papers (2,972 parts), 76 weekly topics, 87 Process Guides, 576 Draft Lab tasks, 560 studio read-alouds, and 95 current Nigerian statutes. Open Google sign-in today on iPhone, Android, and desktop.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  alternates: { canonical: "/bar-finals-app" },
  ...sharePage(PAGE_TITLE, PAGE_DESC, "/bar-finals-app"),
};

const breadcrumbData = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "LexTutor", item: "https://lextutor.online/" },
    { "@type": "ListItem", position: 2, name: "Bar Finals App", item: "https://lextutor.online/bar-finals-app" },
  ],
};

const CAPABILITIES = [
  {
    kicker: "Weeks 2 to 18",
    title: "Day-One Weekly Law School Companion",
    body: "All 76 topics mirror the official Nigerian Law School weekly teaching calendar across all five courses. Open the exact week being taught in class to study exam hotspots with Lexa alongside weekly lectures, pre-class tasks, and group presentations rather than cramming at the end.",
  },
  {
    kicker: "Study this with Lexa",
    title: "Integrated Syllabus Tutor & Inline Citation Pop-Ups",
    body: "Every topic and 627 ranked subtopics in Topic Drilldown open directly into Study this with Lexa and Ask Lexa. Switch style (Senior counsel, First principles, Side by side tables, Exam sharp) and depth anytime, tap any sentence to Ask about this, and tap any inline statute or case citation to read the exact provision or verified Case Page in a pop-up.",
  },
  {
    kicker: "Learner Memory",
    title: "Remembers Your Strengths, Weak Spots & Omitted Authorities",
    body: "A cross-app learner context engine tracks your performance across Paper Practice, Draft Lab, and Topic Tutor in all five courses. Lexa remembers what you have mastered and which authorities you keep leaving out (Lexa Points), tailoring future lessons and next-practice tasks directly to your gaps.",
  },
  {
    kicker: "87 Process Guides · 576 Drafts",
    title: "Interactive Legal Drafting & Criminal Charge Engine",
    body: "87 full Process Guides teach 617 document parts, 469 common mistakes, and 126 worked drafted-versus-corrected examples across court processes, charges, deeds, resolutions, and letters. Draft Lab audits 576 exercises (including 14 editable redraft tasks) against 368 deterministic drafting rules and the Criminal Charge Engine in Spotlight clause review.",
  },
  {
    kicker: "560 Studio Narrations · Voice",
    title: "Word-Synced Scenario Read-Alouds & Voice Input",
    body: "Bar Finals scenarios are dense multi-party fact patterns packed with dates, sums, venues, and procedural traps. Listen to 560 studio-recorded, word-synced scenario read-alouds to digest complex exam scenarios naturally while commuting or revising, and dictate answers or questions by voice.",
  },
  {
    kicker: "95 Enactments · 416 Cases",
    title: "Current Nigerian Law (2024 to 2026 Reforms) & Repeal Guards",
    body: "Grounded verbatim in 89 current enactments including the Electoral Act 2026, Nigeria Tax Act 2025, NIIRA 2025, ISA 2025, FCT CPR 2025, Supreme Court Rules 2024, Evidence Act 2011 (as amended 2023), RPC 2023, and CAMA 2020, plus 6 superseded enactments retained specifically to catch repealed-law citations, alongside 416 judgment-read or report-verified cases.",
  },
] as const;

const EVAL_CRITERIA = [
  {
    title: "Written execution & formal drafting, not MCQs alone",
    body: "Bar Part II grades written answers against the examiner's exact command and formal court processes clause by clause. Memorizing multiple-choice questions does not train pleadings, motions, criminal charges, deeds, or legal opinions.",
  },
  {
    title: "Current 2025/2026 Nigerian statutory fidelity",
    body: "Outdated notes and open-web AI still cite the repealed Stamp Duties Act, FCT CPR 2018, or RPC 2007. LexTutor checks every review and lesson against 89 current statutes and Rules of Court and explicitly catches 6 superseded instruments.",
  },
  {
    title: "Day-one syllabus alignment through Bar Finals",
    body: "Waiting until the last month to start exam-standard practice lets bad drafting and answering habits harden. Mapping directly to Weeks 2 through 18 lets exam-driven mastery compound alongside every week of Law School.",
  },
  {
    title: "Full iPhone, Android, and desktop parity with zero API-key setup",
    body: "LexTutor installs straight from Safari or Chrome on iPhone, iPad, Android, Windows, and macOS. All AI tutoring, written evaluation, Draft Lab, voice input, and studio read-alouds work natively out of the box with no external Claude or Gemini API key required.",
  },
] as const;

export default function BarFinalsAppPage() {
  return (
    <DetailPage>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData) }} />

      <section className="lx-corpus-band lx-guide" aria-labelledby="lx-bfa-title">
        <div className="lx-cols" aria-hidden="true" />
        <div className="lx-wrap">
          <div className="lx-split lx-guide-hero">
            <div className="lx-split-side">
              <span className="lx-paper-kicker">Nigerian Law School · Bar Part II</span>
              <p className="lx-guide-meta">
                Open instant sign-in with Google today. No waitlist, no request-access gate, no app store required, and
                no external AI API key needed.
              </p>
              <div className="lx-guide-actions">
                <a className="lx-tlink lx-paper-link" href={INSTALL_HREF}>
                  Install the app (iPhone, Android, Desktop)
                </a>
                <a className="lx-tlink lx-paper-link" href={APP_HREF}>
                  Open in browser and start free
                </a>
              </div>
            </div>
            <div className="lx-split-main">
              <h1 id="lx-bfa-title" className="lx-h2">
                The Bar Finals app for <span className="lx-accent">Nigerian Law School students</span>
              </h1>
              <p className="lx-body lx-guide-lede">
                LexTutor combines high-frequency past-paper analytics across all 76 weekly syllabus topics, an adaptive
                AI tutor (Lexa) with clickable inline statute and case pop-ups, 87 interactive legal drafting Process
                Guides, 576 graded Draft Lab exercises, 2,972 past-paper question parts (2009 to 2026), and 560
                studio-recorded scenario read-alouds in one verified platform.
              </p>

              <dl className="lx-guide-metrics">
                <div>
                  <dt>Past papers (2009 to 2026)</dt>
                  <dd>99 papers · 2,972 parts</dd>
                </div>
                <div>
                  <dt>Weekly NLS syllabus</dt>
                  <dd>76 topics · 627 subtopics · 657 Exam Targets</dd>
                </div>
                <div>
                  <dt>Drafting curriculum</dt>
                  <dd>87 Process Guides · 576 Draft Lab tasks</dd>
                </div>
                <div>
                  <dt>Verified Nigerian law</dt>
                  <dd>95 enactments · 416 report-verified cases</dd>
                </div>
                <div>
                  <dt>Studio audio &amp; voice</dt>
                  <dd>560 word-synced read-alouds · voice dictation</dd>
                </div>
                <div>
                  <dt>Access &amp; Founding Cohort</dt>
                  <dd>Free starter · ₦7,500 / 30 days (all 5 courses)</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="lx-guide-section">
            <div className="lx-split">
              <div className="lx-split-side">
                <span className="lx-paper-kicker">Complete System</span>
                <h2 className="lx-guide-h2">What is inside LexTutor</h2>
              </div>
              <div className="lx-split-main">
                <ol className="lx-guide-list">
                  {CAPABILITIES.map((cap) => (
                    <li key={cap.title}>
                      <span className="lx-guide-kicker">{cap.kicker}</span>
                      <h3>{cap.title}</h3>
                      <p>{cap.body}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>

          <div className="lx-guide-section">
            <div className="lx-split">
              <div className="lx-split-side">
                <span className="lx-paper-kicker">All Five Courses</span>
                <h2 className="lx-guide-h2">Past-paper frequency &amp; syllabus guides</h2>
                <p className="lx-questions-sub">
                  Open any Bar Part II course to inspect its verified 2009 to 2026 weekly topic frequency table, current
                  statutes, and drafting scope.
                </p>
              </div>
              <div className="lx-split-main">
                <ul className="lx-guide-courses">
                  {COURSE_GUIDE_PAGES.map((course) => (
                    <li key={course.slug}>
                      <a href={`/courses/${course.slug}`}>
                        <div>
                          <h3>{course.title}</h3>
                          <p>
                            {course.papers} papers ({course.years}) · {course.parts} parts · {course.topicsCount} weekly
                            topics · {course.examTargets} Exam Targets · {course.processGuides} Process Guides ·{" "}
                            {course.drafts} Draft Lab tasks · {course.audioCount} studio read-alouds
                          </p>
                        </div>
                        <span aria-hidden="true">View frequency map</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="lx-guide-section">
            <div className="lx-split">
              <div className="lx-split-side">
                <span className="lx-paper-kicker">Choosing a Bar Finals App</span>
                <h2 className="lx-guide-h2">What separates execution from passive reading</h2>
              </div>
              <div className="lx-split-main">
                <ol className="lx-guide-list">
                  {EVAL_CRITERIA.map((item) => (
                    <li key={item.title}>
                      <h3>{item.title}</h3>
                      <p>{item.body}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>

          <div className="lx-guide-section">
            <div className="lx-split">
              <div className="lx-split-side">
                <span className="lx-paper-kicker">Immediate Access &amp; Pricing</span>
                <h2 className="lx-guide-h2">Start free in one minute</h2>
              </div>
              <div className="lx-split-main">
                <p className="lx-body">
                  LexTutor is open to every Nigerian Law School candidate right now with instant Google sign-in. There
                  is no waitlist, no request-access approval delay, and no separate AI API key to configure.
                </p>
                <p className="lx-body" style={{ marginTop: 14 }}>
                  <strong>Free Starter:</strong> 3 full Lexa written or drafting reviews, 5 Ask Lexa questions, and 1
                  complete guided Topic Tutor lesson (up to 30 turns), plus ongoing access to past questions, Topic
                  Drilldown frequency analytics, Process Guides, and Draft Lab structural checks.
                </p>
                <p className="lx-body" style={{ marginTop: 14 }}>
                  <strong>Founding Cohort Price:</strong> ₦7,500 for 30 days via a single Paystack payment covering
                  all five courses, up to 50 Lexa reviews per day, 90 Topic Tutor turns per day, and 25 Ask Lexa
                  questions per day across iPhone, iPad, Android, Windows, and macOS.
                </p>
                <div className="lx-guide-links">
                  <a className="lx-tlink lx-paper-link" href={WORKSPACES_HREF}>
                    See the four modes at work
                  </a>
                  <a className="lx-tlink lx-paper-link" href={ENGINE_HREF}>
                    How Lexa checks an answer
                  </a>
                  <a className="lx-tlink lx-paper-link" href={LIBRARY_HREF}>
                    95 statutes &amp; 416 verified cases
                  </a>
                  <a className="lx-tlink lx-paper-link" href={QUESTIONS_HREF}>
                    Read all 13 questions &amp; answers
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </DetailPage>
  );
}
