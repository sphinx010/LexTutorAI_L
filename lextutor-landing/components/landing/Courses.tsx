"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { courseWorlds } from "./content";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Courses() {
  const root = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const numRef = useRef<HTMLDivElement>(null);
  const activeIdxRef = useRef(0);
  const [activeIdx, setActiveIdx] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)", () => {
        const st = ScrollTrigger.create({
          trigger: stageRef.current,
          start: "top top",
          end: "+=280%",
          pin: true,
          scrub: true,
          onUpdate: (self) => {
            const idx = Math.min(courseWorlds.length - 1, Math.floor(self.progress * courseWorlds.length));
            if (idx === activeIdxRef.current) return;
            activeIdxRef.current = idx;
            setActiveIdx(idx);
            const targetNum = courseWorlds[idx].num;
            if (numRef.current) {
              const cur = Number(numRef.current.textContent) || 0;
              const o = { v: cur };
              gsap.to(o, {
                v: targetNum,
                duration: 0.55,
                ease: "power2.out",
                onUpdate: () => {
                  if (numRef.current) numRef.current.textContent = String(Math.round(o.v));
                },
              });
            }
          },
        });
        return () => st.kill();
      });
    },
    { scope: root }
  );

  const w = courseWorlds[activeIdx];

  return (
    <section
      ref={root}
      id="courses"
      className="lx-worlds lx-grain"
      aria-labelledby="lx-courses-title"
      style={
        {
          "--w-deep": w.deep,
          "--w-mid": w.mid,
          "--w-hi": w.hi,
          "--w-glow-soft": w.glowSoft,
        } as React.CSSProperties
      }
    >
      <div className="lx-worlds-ambient" aria-hidden="true" />
      <div className="lx-worlds-crystal" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/landing/art/prism-crystal.webp" width={864} height={1152} loading="lazy" alt="" />
      </div>
      <div className="lx-cols" aria-hidden="true" style={{ "--rule": "rgba(244,241,234,0.07)" } as React.CSSProperties} />

      <div ref={stageRef} className="lx-wrap lx-worlds-stage" id="worldsStage">
        <div className="lx-worlds-top">
          <h2 id="lx-courses-title">
            Five courses.
            <br />
            Each in its own world.
          </h2>
          <p>
            Scroll through the entire Nigerian Law School Bar Part II syllabus. Every course carries its own
            environmental colour, statutory library, past-paper archive, and drafting forms.
          </p>
        </div>

        {/* Desktop Scroll-Choreographed Five-World Chamber */}
        <div className="lx-worlds-grid">
          <ol className="lx-w-rail" id="worldRail" aria-label="Five Nigerian Law School courses">
            <span
              className="lx-w-beam"
              id="worldBeam"
              aria-hidden="true"
              style={{ transform: `translateY(${activeIdx * 100}%)` }}
            />
            {courseWorlds.map((course, idx) => (
              <li
                key={course.title}
                className={`lx-w-item${idx === activeIdx ? " is-on" : ""}`}
                data-wi={idx}
              >
                <span>{course.railTag}</span>
                <strong>{course.title}</strong>
              </li>
            ))}
          </ol>

          <div className="lx-w-display" id="worldDisplay">
            <div className="lx-w-display-top">
              <div className="lx-w-course-head">
                <span id="wOrd">{w.ord}</span>
                <h3 id="wTitle">{w.title}</h3>
              </div>
              <div className="lx-w-big-meta">
                <div ref={numRef} className="lx-w-big-num" id="wBigNum">
                  {w.num}
                </div>
                <div className="lx-w-big-sub" id="wBigSub">
                  {w.sub}
                </div>
              </div>
            </div>

            <p className="lx-w-desc" id="wDesc">
              {w.desc}
            </p>

            <div className="lx-w-specs">
              <div className="lx-w-spec">
                <strong id="wPapers">{w.papers}</strong>
                <span>Past papers</span>
              </div>
              <div className="lx-w-spec">
                <strong id="wQuestions">{w.questions}</strong>
                <span>Questions</span>
              </div>
              <div className="lx-w-spec">
                <strong id="wDrafts">{w.drafts}</strong>
                <span>Draft Lab</span>
              </div>
            </div>

            <div className="lx-w-laws" id="wLaws">
              {w.laws}
            </div>
          </div>
        </div>

        {/* Mobile Full-Bleed Five-World Editorial Chapters */}
        <div className="lx-w-mobile-cinema" aria-label="Five Nigerian Law School courses">
          {courseWorlds.map((course, idx) => (
            <article
              key={course.title}
              className="lx-wm-world"
              style={
                {
                  "--c-deep": course.mobileDeep,
                  "--c-mid": course.mobileMid,
                  "--c-hi": course.hi,
                } as React.CSSProperties
              }
            >
              <div className="lx-wm-head">
                <div>
                  <span className="lx-wm-ord">
                    {`0${idx + 1} / 05 · ${course.railTag.split(" · ")[1]}`}
                  </span>
                  <h3>{course.title}</h3>
                </div>
                <div className="lx-wm-num">
                  <b>{course.num}</b>
                  <span>Parts</span>
                </div>
              </div>
              <p className="lx-wm-desc">{course.mobileDesc}</p>
              <div className="lx-wm-specs">
                <div>
                  <strong>{course.papers}</strong>
                  <span>Papers</span>
                </div>
                <div>
                  <strong>{course.questions}</strong>
                  <span>Questions</span>
                </div>
                <div>
                  <strong>{course.drafts}</strong>
                  <span>Draft Lab</span>
                </div>
              </div>
              <div className="lx-wm-laws">{course.mobileLaws}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
