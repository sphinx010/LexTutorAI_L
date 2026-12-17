"use client";

import { useEffect, useRef } from "react";
import { courses, coursesCopy } from "./content";
import { runCourses } from "./courses-motion";

const QUESTIONS = ["1", "2", "3", "4", "5", "6"];
const SPARKS = [0, 1, 2, 3];

/** React draws this once; courses-motion.ts moves it, straight on the page, so scrolling never waits for a render.
 *  It is drawn already held (is-hold), so the page has its full height from the start and a reload lands where it was. */
export default function Courses() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => (root.current ? runCourses(root.current) : undefined), []);

  return (
    <section ref={root} id="courses" className="lx-worlds is-hold" aria-labelledby="lx-courses-title">
      <div className="cs-back" aria-hidden="true">
        <div className="cs-amb">
          {courses.map((c, i) => (
            <i
              key={c.title}
              className={i ? undefined : "is-on"}
              style={{ "--deep": c.deep, "--mid": c.mid, "--glow": c.glow } as React.CSSProperties}
            />
          ))}
        </div>
        <div className="lx-worlds-crystal">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/landing/art/prism-crystal.webp" width={864} height={1152} loading="lazy" alt="" />
        </div>
      </div>
      <div className="lx-cols" aria-hidden="true" style={{ "--rule": "rgba(244,241,234,0.07)" } as React.CSSProperties} />

      <div className="lx-wrap lx-worlds-stage">
        <div className="lx-worlds-top">
          <h2 id="lx-courses-title">
            Five courses.
            <br />
            Each in its own world.
          </h2>
          <p>{coursesCopy.intro}</p>
        </div>

        <div className="cs-run">
          <div className="cs">
            <div className="cs-tabs" role="group" aria-label="Five courses">
              {courses.map((c, i) => (
                <button key={c.title} type="button" data-i={i} className={i ? undefined : "is-on"} aria-pressed={i === 0} aria-label={c.title}>
                  <span className="short">{c.short}</span>
                  <span className="full">{c.title}</span>
                </button>
              ))}
              <span className="cs-ind" aria-hidden="true" />
            </div>

            <div className="cs-strip">
              <div className="cs-track">
                {courses.map((c, i) => {
                  const sittings = c.topics[0].asked.length;
                  return (
                    <article
                      key={c.title}
                      className={`cs-card${i ? "" : " is-on"}`}
                      style={{ "--c-deep": c.cardDeep, "--c-mid": c.cardMid, "--w-hi": c.hi } as React.CSSProperties}
                    >
                      <h3>{c.title}</h3>
                      <p className="cs-ask">{coursesCopy.ask}</p>

                      <div className="cs-rec" style={{ "--n": sittings } as React.CSSProperties}>
                        <div className="cs-rows" aria-hidden="true">
                          {QUESTIONS.map((q) => (c.compulsory.includes(q) ? <b key={q}>{q}</b> : <span key={q}>{q}</span>))}
                        </div>
                        <div className="qr-cells" role="img" aria-label={`${sittings} sittings, six questions each`}>
                          <canvas aria-hidden="true" />
                          {SPARKS.map((k) => (
                            <b key={k} className="qr-lamp" />
                          ))}
                          {SPARKS.map((k) => (
                            <b key={k} className="qr-mote" />
                          ))}
                        </div>
                        <div className="cs-years">
                          <span>{c.years[0]}</span>
                          {c.compulsory ? <span>Questions 1 and 4 are compulsory</span> : null}
                          <span>{c.years[1]}</span>
                        </div>
                      </div>

                      <div className="cs-topics">
                        {c.topics.map((t, k) => {
                          const set = t.asked.filter(Boolean).length;
                          return (
                            <button
                              key={t.name}
                              type="button"
                              data-t={k}
                              className={k ? undefined : "is-on"}
                              aria-pressed={k === 0}
                              aria-label={`${t.name}, set in ${set} of ${sittings} sittings`}
                            >
                              <i />
                              <span>{t.name}</span>
                              <em>
                                <b>{set}</b>
                                {` of ${sittings}`}
                              </em>
                            </button>
                          );
                        })}
                      </div>

                      <p className="cs-sum">{`${c.papers} past papers, ${c.questions} questions, ${c.drafts} drafts`}</p>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
