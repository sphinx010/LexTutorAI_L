"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { premiseCopy } from "./content";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const premiseWords = premiseCopy.statement.split(/\s+/);

// The statement, lit word by word with the scroll. It stands on the engine's own page.
export default function Premise() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".lx-fill-word",
          { opacity: 0.16 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.045,
            scrollTrigger: { trigger: root.current, start: "top 80%", end: "bottom 70%", scrub: 0.45 },
          }
        );
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="lx-section lx-premise" aria-label="Premise">
      <div className="lx-cols" aria-hidden="true" />
      <div className="lx-wrap lx-split">
        <div className="lx-split-side" aria-hidden="true" />
        <p className="lx-statement lx-split-main lx-fill" id="lxPremise">
          {premiseWords.map((word, idx) => (
            <span key={`${word}-${idx}`} className="lx-fill-word">
              {word}{" "}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
