import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DetailPage from "@/components/landing/DetailPage";
import { APP_HREF, INSTALL_HREF, LIBRARY_HREF, QUESTIONS_HREF } from "@/components/landing/content";
import { COURSE_GUIDE_PAGES, getCourseGuide } from "@/components/landing/course-pages-data";
import { sharePage } from "@/components/landing/share";

export function generateStaticParams() {
  return COURSE_GUIDE_PAGES.map((course) => ({ slug: course.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const course = getCourseGuide(params.slug);
  if (!course) return {};
  const title = `${course.title} Bar Finals Past Questions, Topic Frequency & Drafting | LexTutor`;
  const description = `${course.title} on LexTutor (${course.years}): ${course.papers} past papers, ${course.parts} question parts, ${course.topicsCount} weekly NLS topics with verified sitting-by-sitting frequency, ${course.examTargets} Exam Targets, ${course.processGuides} Process Guides, ${course.drafts} Draft Lab exercises, and ${course.audioCount} studio scenario read-alouds.`;
  return {
    title,
    description,
    alternates: { canonical: `/courses/${course.slug}` },
    ...sharePage(title, description, `/courses/${course.slug}`),
  };
}

export default function CourseGuideDetailPage({ params }: { params: { slug: string } }) {
  const course = getCourseGuide(params.slug);
  if (!course) notFound();

  const otherCourses = COURSE_GUIDE_PAGES.filter((c) => c.slug !== course.slug);
  const courseUrl = `https://lextutor.online/courses/${course.slug}`;
  const openCourseHref = `${APP_HREF}?course=${course.slug}`;

  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "LexTutor", item: "https://lextutor.online/" },
          { "@type": "ListItem", position: 2, name: "Bar Finals App", item: "https://lextutor.online/bar-finals-app" },
          { "@type": "ListItem", position: 3, name: course.title, item: courseUrl },
        ],
      },
      {
        "@type": "Course",
        "@id": `${courseUrl}#course`,
        name: `${course.title} (Nigerian Law School Bar Part II)`,
        url: courseUrl,
        description: course.summary,
        inLanguage: "en-NG",
        provider: {
          "@type": "Organization",
          name: "LexTutor",
          url: "https://lextutor.online/",
        },
        syllabusSections: course.weeklyTopics.map((row) => ({
          "@type": "Syllabus",
          name: `${row.week}: ${row.title}`,
          description: `Set in ${row.sittings} of past Bar Finals sittings (${row.compulsory} compulsory, ${row.parts} past question parts).`,
        })),
      },
    ],
  };

  return (
    <DetailPage>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph) }} />

      <section className="lx-corpus-band lx-guide" aria-labelledby="lx-course-guide-title">
        <div className="lx-cols" aria-hidden="true" />
        <div className="lx-wrap">
          <div className="lx-split lx-guide-hero">
            <div className="lx-split-side">
              <span className="lx-paper-kicker">
                <a href="/bar-finals-app">Bar Finals App</a> / {course.short}
              </span>
              <p className="lx-guide-meta">
                {course.papers} past papers ({course.years}), {course.parts} question parts, {course.topicsCount} weekly
                NLS topics, {course.examTargets} Exam Targets, {course.processGuides} Process Guides, and{" "}
                {course.drafts} Draft Lab exercises.
              </p>
              <div className="lx-guide-actions">
                <a className="lx-tlink lx-paper-link" href={openCourseHref}>
                  Open {course.title} in LexTutor
                </a>
                <a className="lx-tlink lx-paper-link" href={INSTALL_HREF}>
                  Install the app
                </a>
              </div>
            </div>

            <div className="lx-split-main">
              <h1 id="lx-course-guide-title" className="lx-h2">
                {course.title} <span className="lx-accent">for Bar Finals</span>
              </h1>
              <p className="lx-body lx-guide-lede">{course.summary}</p>

              <dl className="lx-guide-metrics">
                <div>
                  <dt>Past papers &amp; parts</dt>
                  <dd>
                    {course.papers} papers · {course.questions} questions · {course.parts} parts
                  </dd>
                </div>
                <div>
                  <dt>Weekly NLS syllabus</dt>
                  <dd>
                    {course.topicsCount} topics · {course.subtopicsCount} subtopics · {course.examTargets} Exam Targets
                  </dd>
                </div>
                <div>
                  <dt>Drafting curriculum</dt>
                  <dd>
                    {course.processGuides} Process Guides · {course.drafts} Draft Lab tasks · {course.draftRules}{" "}
                    deterministic rules
                  </dd>
                </div>
                <div>
                  <dt>Scenario audio</dt>
                  <dd>{course.audioCount} studio-recorded word-synced read-alouds</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="lx-guide-section">
            <div className="lx-split">
              <div className="lx-split-side">
                <span className="lx-paper-kicker">Verified Frequency Map</span>
                <h2 className="lx-guide-h2">What the {course.short} papers keep asking ({course.years})</h2>
                <p className="lx-questions-sub">
                  {course.compulsoryNote} Inside LexTutor, every row opens directly into Study this with Lexa, ranked
                  subtopics, past questions, and Draft Lab.
                </p>
              </div>
              <div className="lx-split-main">
                <div className="lx-guide-table-wrap">
                  <table className="lx-guide-table">
                    <thead>
                      <tr>
                        <th>Week</th>
                        <th>Syllabus Topic</th>
                        <th>Sittings Set</th>
                        <th>Compulsory</th>
                        <th>Parts</th>
                      </tr>
                    </thead>
                    <tbody>
                      {course.weeklyTopics.map((row) => (
                        <tr key={`${row.week}-${row.title}`}>
                          <td className="is-mono">{row.week}</td>
                          <td>{row.title}</td>
                          <td className="is-mono">{row.sittings}</td>
                          <td className="is-mono">{row.compulsory}</td>
                          <td className="is-mono is-num">{row.parts}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          <div className="lx-guide-section">
            <div className="lx-ledger">
              <div className="lx-ledger-head">
                <h2>Governing Nigerian law indexed</h2>
                <p>
                  Every lesson, answer review, and draft check in {course.title} is anchored verbatim to current
                  Nigerian statutes, Rules of Court, and verified cases.
                </p>
              </div>
              <ul>
                {course.statutes.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lx-guide-section">
            <div className="lx-split">
              <div className="lx-split-side">
                <span className="lx-paper-kicker">Draft Lab &amp; Process Guides</span>
                <h2 className="lx-guide-h2">Core documents you master</h2>
              </div>
              <div className="lx-split-main">
                <ol className="lx-guide-list">
                  {course.draftHighlights.map((item) => (
                    <li key={item}>
                      <h3>{item}</h3>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>

          <div className="lx-guide-section">
            <div className="lx-split">
              <div className="lx-split-side">
                <span className="lx-paper-kicker">Other Bar Part II Courses</span>
                <h2 className="lx-guide-h2">Explore the rest of the syllabus</h2>
              </div>
              <div className="lx-split-main">
                <ul className="lx-guide-courses">
                  {otherCourses.map((c) => (
                    <li key={c.slug}>
                      <a href={`/courses/${c.slug}`}>
                        <div>
                          <h3>{c.title}</h3>
                          <p>
                            {c.papers} papers ({c.years}) · {c.parts} parts · {c.topicsCount} weekly topics ·{" "}
                            {c.processGuides} Process Guides · {c.drafts} Draft Lab tasks
                          </p>
                        </div>
                        <span aria-hidden="true">View frequency map</span>
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="lx-guide-links">
                  <a className="lx-tlink lx-paper-link" href="/bar-finals-app">
                    All 5 courses overview
                  </a>
                  <a className="lx-tlink lx-paper-link" href={LIBRARY_HREF}>
                    95 statutes &amp; 416 verified cases
                  </a>
                  <a className="lx-tlink lx-paper-link" href={QUESTIONS_HREF}>
                    Questions, pricing &amp; installation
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
