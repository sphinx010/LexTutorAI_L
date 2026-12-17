"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Button, { TextLink } from "./Button";
import { APP_HREF, INSTALL_HREF } from "./content";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Straight after the hero (founder, 2026-12-17: "we need that install stuff in view").
export default function Install() {
  const root = useRef<HTMLElement>(null);
  const [instStep, setInstStep] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        let timer: number | undefined;
        let step = 0;

        // The three beats play while the section is on screen.
        const st = ScrollTrigger.create({
          trigger: root.current,
          start: "top 78%",
          end: "bottom top",
          onToggle: (self) => {
            window.clearInterval(timer);
            if (!self.isActive) return;
            timer = window.setInterval(() => {
              step = (step + 1) % 3;
              setInstStep(step);
            }, 2600);
          },
        });

        return () => {
          window.clearInterval(timer);
          st.kill();
        };
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} id="install" className="lx-section lx-close-section lx-install" aria-labelledby="lx-install-title">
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
    </section>
  );
}
