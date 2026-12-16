"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Button, { TextLink } from "./Button";
import { APP_HREF, FOUNDER_EMAIL, INSTALL_HREF, PRIVACY_HREF, TERMS_HREF } from "./content";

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

export default function Founder() {
  const root = useRef<HTMLDivElement>(null);
  const [instStep, setInstStep] = useState(0);
  const [copied, setCopied] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        let timer: number | undefined;
        let step = 0;

        const st = ScrollTrigger.create({
          trigger: "#install",
          start: "top 78%",
          once: true,
          onEnter: () => {
            setInstStep(0);
            timer = window.setInterval(() => {
              step = (step + 1) % 3;
              setInstStep(step);
            }, 2600);
          },
        });

        // Monumental Rising LexTutor Wordmark at Footer (triggers reliably on phones too)
        gsap.to(".lx-mark-letter", {
          y: 0,
          duration: 1.15,
          ease: "expo.out",
          stagger: 0.05,
          scrollTrigger: { trigger: "#lxWordmark", start: "top bottom", once: true },
        });

        return () => {
          if (timer !== undefined) window.clearInterval(timer);
          st.kill();
        };
      });
    },
    { scope: root }
  );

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
    <div ref={root} className="lx-ch-ember lx-grain lx-closing">
      <section id="install" className="lx-section lx-close-section" aria-labelledby="lx-install-title">
        <div className="lx-cols" aria-hidden="true" />

        <div className="lx-wrap lx-install-grid">
          <div className="lx-install-left">
            <h2 id="lx-install-title" className="lx-close-line" data-reveal>
              Install
              <br />
              LexTutor.
            </h2>
            <p className="lx-install-sub" data-reveal>
              Installs directly from Chrome or Safari straight to your home screen. Then sign in with Google and start
              with five full Lexa reviews free.
            </p>
            <div className="lx-close-actions">
              <Button href={INSTALL_HREF} variant="cream">
                Install the app
              </Button>
              <TextLink href={APP_HREF}>Open in your browser</TextLink>
            </div>

            <ol className="lx-inst-beats" id="instBeats" aria-label="How installation works">
              <li className={`lx-inst-beat${instStep === 0 ? " on" : ""}`} data-ib="0">
                <span>01</span>
                <div>
                  <b>Tap Install the app</b>
                  <em>
                    On Android Chrome or desktop, confirm the one-tap prompt; on iPhone Safari, tap Share then Add to
                    Home Screen.
                  </em>
                </div>
              </li>
              <li className={`lx-inst-beat${instStep === 1 ? " on" : ""}`} data-ib="1">
                <span>02</span>
                <div>
                  <b>LexTutor lands on your home screen</b>
                  <em>No app store download: the standalone LT icon installs straight alongside your apps.</em>
                </div>
              </li>
              <li className={`lx-inst-beat${instStep === 2 ? " on" : ""}`} data-ib="2">
                <span>03</span>
                <div>
                  <b>Open and continue with Google</b>
                  <em>Launches full-screen with five full Lexa reviews free on your account.</em>
                </div>
              </li>
            </ol>
          </div>

          {/* Self-Animating Live Phone Install Choreography (390/844 unclipped 3-beat loop) */}
          <div className="lx-install-right">
            <div
              className="lx-demo-phone"
              id="installPhone"
              aria-label="Animated preview showing how LexTutor installs to a phone home screen and opens into the Property Law Practice sign-in screen"
            >
              <div className="lx-demo-scr">
                <div className={`lx-demo-scene${instStep === 0 ? " on" : ""}`} data-sc="0">
                  <div className="lx-sc1-bar">app.lextutor.online/?install=1</div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="lx-sc1-bg" src="/landing/art/live-phone-signin-property.webp" alt="" />
                  <div className="lx-sc1-dim" aria-hidden="true" />
                  <div className="lx-sc1-sheet">
                    <div className="lx-sc1-row">
                      <span className="lx-sc1-ico">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/landing/art/lextutor-mark.png" alt="" />
                      </span>
                      <div>
                        <b>Install LexTutor</b>
                        <small>app.lextutor.online</small>
                      </div>
                    </div>
                    <div className="lx-sc1-cta">
                      Install
                      <span className="lx-tap-ring" aria-hidden="true" />
                    </div>
                  </div>
                </div>

                <div className={`lx-demo-scene lx-sc2${instStep === 1 ? " on" : ""}`} data-sc="1">
                  <div>
                    <div className="lx-sc2-clock">09:41</div>
                    <div className="lx-sc2-grid">
                      <div className="lx-sc2-ph" />
                      <div className="lx-sc2-ph" />
                      <div className="lx-sc2-ph" />
                      <div className="lx-sc2-app">
                        <div className="lx-sc2-lt">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src="/landing/art/lextutor-mark.png" alt="LexTutor app icon" />
                        </div>
                        <span>LexTutor</span>
                      </div>
                      <div className="lx-sc2-ph" />
                      <div className="lx-sc2-ph" />
                      <div className="lx-sc2-ph" />
                      <div className="lx-sc2-ph" />
                    </div>
                  </div>
                  <div className="lx-sc2-dock" />
                </div>

                <div className={`lx-demo-scene lx-sc3${instStep === 2 ? " on" : ""}`} data-sc="2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/landing/art/live-phone-signin-property.webp"
                    alt="Live LexTutor Property Law Practice ember sign-in screen showing Continue with Google"
                  />
                  <span className="lx-sc3-ring" aria-hidden="true" />
                </div>
              </div>
            </div>
            <div className="lx-end-url">app.lextutor.online</div>
          </div>
        </div>

        {/* Founder Signature */}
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

      {/* Signature Footer + Monumental Rising LexTutor Wordmark */}
      <footer className="lx-foot">
        <div className="lx-wrap lx-foot-row">
          <span>© 2026 LexTutor</span>
          <nav aria-label="Footer">
            <a href="#workspaces">Workspaces</a>
            <a href="#engine">Engine</a>
            <a href="#courses">Courses</a>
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
    </div>
  );
}
