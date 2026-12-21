"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { onceSeen } from "./seen";
import { POSITION_PAPER_HREF } from "./content";

gsap.registerPlugin(useGSAP);

export default function Engine() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const stops: (() => void)[] = [];
        gsap.utils.toArray<HTMLElement>(".lx-stat-n").forEach((el) => {
          const end = Number(el.dataset.value);
          const o = { v: 0 };
          stops.push(onceSeen(el, () => gsap.to(o, {
            v: end,
            duration: 1.35,
            ease: "power2.out",
            onUpdate: () => {
              el.textContent = Math.round(o.v).toLocaleString("en-US");
            },
          }), "0px 0px -14% 0px"));
        });
        return () => stops.forEach((stop) => stop());
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="lx-ch-bone">
      <div id="engine" className="lx-section" aria-labelledby="lx-engine-title">
        <div className="lx-cols" aria-hidden="true" />

        <div className="lx-wrap lx-split">
          <div className="lx-split-side" aria-hidden="true" />
          <div className="lx-split-main">
            <h1 id="lx-engine-title" className="lx-h2">
              Fixed rules where the law is fixed. <span className="lx-accent">Judgment where it is not.</span>
            </h1>
            <p className="lx-body" style={{ marginTop: 22, maxWidth: "56ch" }}>
              Built for exact Nigerian statutory and procedural rigor rather than open-web prediction. Every evaluation
              runs against indexed Nigerian statutes, Rules of Court, and report-verified authorities before a word of
              feedback is written.
            </p>
          </div>
        </div>

        <div className="lx-wrap lx-split lx-tiers" data-seen>
          <span className="lx-split-side" aria-hidden="true" />
          <ol className="lx-tier-list lx-split-main">
            <li className="lx-tier">
              <span className="lx-tier-rule" aria-hidden="true" />
              <div className="lx-tier-body">
                <span className="lx-tier-n">I</span>
                <h3>Rules</h3>
                <p>
                  Fixed deterministic checks test what the law settles cleanly: the proper court, originating process,
                  clause order, accompanying documents, and statutory time limits.
                </p>
                <div className="lx-tier-ex">Check: Does the Lagos motion state its enabling Rule of Court?</div>
              </div>
            </li>
            <li className="lx-tier">
              <span className="lx-tier-rule" aria-hidden="true" />
              <div className="lx-tier-body">
                <span className="lx-tier-n">II</span>
                <h3>Decisions</h3>
                <p>
                  Typed requirement checks resolve every statutory element, proviso, and jurisdictional boundary against
                  the local library before a word of feedback is drafted.
                </p>
                <div className="lx-tier-ex">Result: No. Omission flagged under Order 43 Rule 1(1), Lagos 2019</div>
              </div>
            </li>
            <li className="lx-tier">
              <span className="lx-tier-rule" aria-hidden="true" />
              <div className="lx-tier-body">
                <span className="lx-tier-n">III</span>
                <h3>Synthesis</h3>
                <p>
                  Lexa writes each pinpoint note directly onto your own words from those verified decisions, citing the
                  exact Order, section, or report-verified judicial holding behind it.
                </p>
                <div className="lx-tier-ex">Output: Spotlight clause note, suggested wording &amp; cited rule</div>
              </div>
            </li>
          </ol>
        </div>

        {/* LIVE Dark-Obsidian Draft Lab Process Library + Self-Animating Verified Numbers */}
        <div className="lx-wrap lx-proof">
          <div className="lx-proof-shot">
            <div className="lx-window-bar" aria-hidden="true">
              <span />
              <span />
              <span />
              <em>app.lextutor.online</em>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/landing/art/live-desk-draftlab.webp"
              width={2880}
              height={1800}
              loading="lazy"
              alt="Live LexTutor dark obsidian Draft Lab process library displaying ten categories and Nigerian court processes."
            />
          </div>
          <div className="lx-proof-copy">
            <p className="lx-statement-s">
              Designed to close the divide between passive reading and disciplined written execution across the weekly
              curriculum.
            </p>
            <dl className="lx-stats">
              <div className="lx-stat">
                <dt>Question parts across 99 papers (2009–2026)</dt>
                <dd>
                  <span className="lx-stat-n" data-value="2972">
                    2,972
                  </span>
                </dd>
              </div>
              <div className="lx-stat">
                <dt>Primary Nigerian statutes &amp; rules indexed</dt>
                <dd>
                  <span className="lx-stat-n" data-value="79">
                    79
                  </span>
                </dd>
              </div>
              <div className="lx-stat">
                <dt>Cases read in full judgment or law report</dt>
                <dd>
                  <span className="lx-stat-n" data-value="415">
                    415
                  </span>
                </dd>
              </div>
              <div className="lx-stat">
                <dt>Studio-mastered scenario read-alouds</dt>
                <dd>
                  <span className="lx-stat-n" data-value="560">
                    560
                  </span>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Research Foundation Lineage Callout (embedded /engine page only) */}
        <div className="lx-wrap lx-paper-callout" data-reveal>
          <div className="lx-split">
            <div className="lx-split-side">
              <span className="lx-paper-kicker">Research foundation</span>
            </div>
            <div className="lx-split-main">
              <h3 className="lx-paper-title">The Reliability Gap</h3>
              <p className="lx-body lx-paper-copy">
                Before building LexTutor, we published a field analysis diagnosing why general-purpose AI and basic
                retrieval fail multi-step legal reasoning, and defining the six verification standards any credible
                system must satisfy: authority grounding, procedural fidelity, verified retrieval, commitment
                discipline, honest boundaries, and traceability. LexTutor is built to satisfy that standard.
              </p>
              <a
                className="lx-tlink lx-paper-link"
                href={POSITION_PAPER_HREF}
                target="_blank"
                rel="noopener noreferrer"
              >
                Read the research paper (PDF)
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
