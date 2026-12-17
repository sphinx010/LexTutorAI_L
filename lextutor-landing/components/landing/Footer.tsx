"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { APP_HREF, FOUNDER_EMAIL, INSTALL_HREF, PRIVACY_HREF, TERMS_HREF, footerItems } from "./content";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const WORDMARK_LETTERS = [
  { ch: "L", gold: false },
  { ch: "e", gold: false },
  { ch: "x", gold: false },
  { ch: "T", gold: true },
  { ch: "u", gold: false },
  { ch: "t", gold: false },
  { ch: "o", gold: false },
  { ch: "r", gold: false },
];

export default function Footer() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Monumental Rising LexTutor Wordmark at Footer (triggers reliably on phones too)
        gsap.to(".lx-mark-letter", {
          y: 0,
          duration: 1.15,
          ease: "expo.out",
          stagger: 0.05,
          scrollTrigger: { trigger: "#lxWordmark", start: "top bottom", once: true },
        });
      });
    },
    { scope: root }
  );

  return (
    <footer ref={root} className="lx-foot">
      <div className="lx-wrap lx-foot-row">
        <span>© 2026 LexTutor</span>
        <nav aria-label="Footer">
          {footerItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
          <a href={INSTALL_HREF}>Install</a>
          <a href={APP_HREF}>Sign in</a>
          <a href={PRIVACY_HREF}>Privacy</a>
          <a href={TERMS_HREF}>Terms</a>
        </nav>
        <a href={`mailto:${FOUNDER_EMAIL}`}>{FOUNDER_EMAIL}</a>
      </div>
      <p className="lx-wordmark" id="lxWordmark" aria-hidden="true">
        {WORDMARK_LETTERS.map((item, idx) => (
          <span key={`${item.ch}-${idx}`} className="lx-mark-mask">
            <span className={`lx-mark-letter${item.gold ? " is-gold" : ""}`}>{item.ch}</span>
          </span>
        ))}
      </p>
    </footer>
  );
}
