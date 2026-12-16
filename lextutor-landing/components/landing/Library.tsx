"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { casesRowA, casesRowB, faqItems, indexedStatutes } from "./content";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Library() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Two verified case rows travel in opposite directions strictly with scroll
        gsap.fromTo(
          ".lx-cites .row-a",
          { xPercent: 0 },
          {
            xPercent: -22,
            ease: "none",
            scrollTrigger: { trigger: ".lx-cites", start: "top bottom", end: "bottom top", scrub: 0.4 },
          }
        );
        gsap.fromTo(
          ".lx-cites .row-b",
          { xPercent: -22 },
          {
            xPercent: 0,
            ease: "none",
            scrollTrigger: { trigger: ".lx-cites", start: "top bottom", end: "bottom top", scrub: 0.4 },
          }
        );
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="lx-corpus-band" aria-label="Primary legal library and questions">
      <div className="lx-cols" aria-hidden="true" />
      <div className="lx-wrap lx-ledger-wrap">
        <div className="lx-ledger">
          <div className="lx-ledger-head">
            <h3>The law Lexa reads</h3>
            <p>
              79 Nigerian statutes, procedural rules, and practice regulations indexed verbatim in the local library,
              never recalled from memory.
            </p>
          </div>
          <ul>
            {indexedStatutes.map((statute) => (
              <li key={statute}>{statute}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Counter-scrolling Verified Cases Ribbon */}
      <div className="lx-cases" aria-labelledby="lx-cases-title">
        <div className="lx-wrap lx-cases-head">
          <h3 id="lx-cases-title">Cases, read in the report</h3>
          <p>
            415 judicial authorities read directly in the full judgment or Nigerian law report, checked for exact ratio
            and statutory currency.
          </p>
        </div>
        <div className="lx-cites">
          <ul className="row-a">
            {casesRowA.map((c) => (
              <li key={`a-${c.name}`}>
                <i>{c.name}</i>
                <span>{c.cite}</span>
              </li>
            ))}
            {casesRowA.slice(0, 4).map((c) => (
              <li key={`a-dup-${c.name}`} aria-hidden="true">
                <i>{c.name}</i>
                <span>{c.cite}</span>
              </li>
            ))}
          </ul>
          <ul className="row-b">
            {casesRowB.map((c) => (
              <li key={`b-${c.name}`}>
                <i>{c.name}</i>
                <span>{c.cite}</span>
              </li>
            ))}
            {casesRowB.slice(0, 4).map((c) => (
              <li key={`b-dup-${c.name}`} aria-hidden="true">
                <i>{c.name}</i>
                <span>{c.cite}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* GEO & Student Questions Accordion */}
      <div className="lx-wrap lx-faq-wrap">
        <div className="lx-split">
          <div className="lx-split-side">
            <h3
              style={{
                margin: 0,
                fontFamily: "var(--display)",
                fontSize: 24,
                fontWeight: 500,
                letterSpacing: "-0.02em",
              }}
            >
              Questions
            </h3>
            <p style={{ margin: "8px 0 0", fontSize: "14.5px", color: "var(--muted)", lineHeight: 1.5 }}>
              Direct answers on legal grounding, coverage, and installation.
            </p>
          </div>
          <div className="lx-split-main lx-faq-list">
            {faqItems.map((item) => (
              <details key={item.q} open={item.defaultOpen}>
                <summary>
                  {item.q}
                  <i aria-hidden="true">+</i>
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
