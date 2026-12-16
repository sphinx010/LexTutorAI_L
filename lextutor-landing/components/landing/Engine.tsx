"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Engine() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(".lx-tier-rule", {
          scaleX: 1,
          duration: 1,
          ease: "expo.out",
          stagger: 0.14,
          scrollTrigger: { trigger: ".lx-tiers", start: "top 78%", once: true },
        });
        gsap.to(".lx-tier-body", {
          opacity: 1,
          y: 0,
          duration: 0.75,
          ease: "power3.out",
          stagger: 0.14,
          scrollTrigger: { trigger: ".lx-tiers", start: "top 78%", once: true },
        });
        gsap.utils.toArray<HTMLElement>(".lx-stat-n").forEach((el) => {
          const end = Number(el.dataset.value);
          const o = { v: 0 };
          gsap.to(o, {
            v: end,
            duration: 1.35,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 86%", once: true },
            onUpdate: () => {
              el.textContent = Math.round(o.v).toLocaleString("en-US");
            },
          });
        });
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
            <h2 id="lx-engine-title" className="lx-h2" data-reveal>
              Fixed rules where the law is fixed. <span className="lx-accent">Judgment where it is not.</span>
            </h2>
            <p className="lx-body" style={{ marginTop: 22, maxWidth: "56ch" }} data-reveal>
              Built for exact Nigerian statutory and procedural rigor rather than open-web prediction. Every evaluation
              runs against indexed Nigerian statutes, Rules of Court, and report-verified authorities before a word of
              feedback is written.
            </p>
          </div>
        </div>

        <div className="lx-wrap lx-split lx-tiers">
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
                <div className="lx-tier-ex">Result: No · Omission flagged under Order 43 Rule 1(1), Lagos 2019</div>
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

        {/* Quiet Institutional Statutory Construction Standard */}
        <div className="lx-wrap lx-bench">
          <div className="lx-split">
            <div className="lx-split-side" aria-hidden="true" />
            <div className="lx-split-main">
              <h2 className="lx-h2" style={{ fontSize: "clamp(30px, 3.8vw, 56px)" }} data-reveal>
                Where legal meaning turns on exact wording, <span className="lx-accent">LexTutor holds the rule.</span>
              </h2>
              <p className="lx-body" style={{ marginTop: 16, maxWidth: "56ch" }} data-reveal>
                Written scripts drop marks most often where drafting structure and statutory provisos decide the
                outcome. LexTutor checks every answer against four strict canons of Nigerian statutory and procedural
                analysis.
              </p>

              <div className="lx-bench-grid" data-reveal>
                <article className="lx-bench-cell">
                  <span className="lx-bench-num">01 · Statutory Supremacy</span>
                  <h3>Non-obstante clauses</h3>
                  <p>
                    Resolves <em>“Notwithstanding…”</em> supremacy directly from primary statutory text, preserving
                    exact constitutional and jurisdictional overrides wherever statutes intersect.
                  </p>
                  <div className="lx-bench-cite">Indexed authority · CFRN 1999, s. 254C(1)–(2)</div>
                </article>

                <article className="lx-bench-cell">
                  <span className="lx-bench-num">02 · Statutory Qualification</span>
                  <h3>Subordinate (“subject to”) clauses</h3>
                  <p>
                    Constrains the exact operational boundary of a qualifying clause in line with Supreme Court
                    authority, distinguishing a governing condition from a blanket bar.
                  </p>
                  <div className="lx-bench-cite">
                    Report-verified authority · Agidigbi v. Agidigbi (1996) 6 NWLR (Pt. 454) 300
                  </div>
                </article>

                <article className="lx-bench-cell">
                  <span className="lx-bench-num">03 · Treaty Domestication</span>
                  <h3>Incorporated conventions &amp; treaties</h3>
                  <p>
                    Separates general National Assembly domestication under section 12(1) from constitutional
                    carve-outs such as the National Industrial Court’s jurisdiction over ratified labour conventions
                    under section 254C(2).
                  </p>
                  <div className="lx-bench-cite">Indexed authority · CFRN 1999, s. 12(1) &amp; s. 254C(2)</div>
                </article>

                <article className="lx-bench-cell">
                  <span className="lx-bench-num">04 · Precedent &amp; Venue</span>
                  <h3>Judicial precedent &amp; statutory currency</h3>
                  <p>
                    Maintains strict venue boundaries between Lagos, FCT Abuja, and Federal High Court rules, holding
                    every citation to 415 authorities read in full judgment or report and 79 current Nigerian
                    enactments.
                  </p>
                  <div className="lx-bench-cite">
                    Verified corpus · Lagos CPR 2019 · FCT CPR 2025 · CAMA 2020 · ISA 2025
                  </div>
                </article>
              </div>
            </div>
          </div>
        </div>

        {/* LIVE Dark-Obsidian Draft Lab Process Library + Self-Animating Verified Numbers */}
        <div className="lx-wrap lx-proof">
          <div className="lx-proof-shot">
            <div className="lx-window-bar" aria-hidden="true">
              <span />
              <span />
              <span />
              <em>app.lextutor.online · Draft Lab</em>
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
            <p className="lx-statement-s" data-reveal>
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
      </div>
    </section>
  );
}
