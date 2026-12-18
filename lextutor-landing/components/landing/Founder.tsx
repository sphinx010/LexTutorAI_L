"use client";

import { useState } from "react";
import { FOUNDER_EMAIL } from "./content";

export default function Founder() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(FOUNDER_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${FOUNDER_EMAIL}`;
    }
  };

  return (
    <section className="lx-section lx-founder" aria-label="Founder">
      <div className="lx-cols" aria-hidden="true" />
      <div className="lx-wrap lx-founder-strip" id="founder">
        <div className="lx-split">
          <div className="lx-split-side" aria-hidden="true" />
          <div className="lx-split-main">
            <h3 className="lx-founder-name" data-reveal>
              Ayooluwa Paul Obembe, Esq.
            </h3>
            <p className="lx-founder-title" data-reveal>
              Founder &amp; Legal Engineer
            </p>
            <p className="lx-body lx-founder-text" data-reveal>
              LexTutor is a legal evaluation system built to hold legal work to the rules, authorities, and procedural
              discipline that govern it, proven first across the Nigerian Law School’s procedural regimen for the Bar
              Part II examination, as a structured preparation companion that trains active written judgment and
              delivers deep, clause-level assessment across all five courses.
            </p>
            <button type="button" className="lx-copy" id="copyEmail" onClick={handleCopyEmail}>
              <span id="copyEmailLbl">{copied ? "Address copied" : FOUNDER_EMAIL}</span>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M5.5 5.5h7v7h-7zM3.5 10.5v-7h7" fill="none" stroke="currentColor" strokeWidth="1.3" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
