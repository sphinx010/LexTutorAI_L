"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { casesRowA, casesRowB, indexedStatutes } from "./content";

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
    <section ref={root} className="lx-corpus-band" aria-labelledby="lx-library-title">
      <div className="lx-cols" aria-hidden="true" />
      <div className="lx-wrap lx-ledger-wrap">
        <div className="lx-ledger">
          <div className="lx-ledger-head">
            <h1 id="lx-library-title">The law Lexa reads</h1>
            <p>
              95 Nigerian statutes, procedural rules, and practice regulations indexed verbatim in the local library (89
              current in force, plus 6 superseded enactments kept to catch outdated citations), never recalled from
              memory.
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
          <h2 id="lx-cases-title">Cases, read in the report</h2>
          <p>
            416 judicial authorities read directly in the full judgment or Nigerian law report (inside a 523-case
            registry with in-app Case Pages), checked for exact ratio, scope limits, and statutory currency.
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
    </section>
  );
}
