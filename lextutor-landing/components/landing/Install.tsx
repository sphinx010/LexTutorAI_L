"use client";

import { useEffect, useRef, useState } from "react";
import { TextLink } from "./Button";
import { APP_HREF } from "./content";
import { IPHONE_STEPS, IphoneDemo, IphoneSteps } from "./InstallOnIphone";
import { whileSeen } from "./seen";

// Straight after the hero (founder, 2026-12-17: "we need that install stuff in view"). The button itself is the bar's,
// in view at every scroll (founder, 2026-12-26: "there is a button there already at the bar").
export default function Install() {
  const root = useRef<HTMLElement>(null);
  const [kind, setKind] = useState<"iphone" | "android">("iphone");
  const [instStep, setInstStep] = useState(0);
  const [held, setHeld] = useState(false); // the visitor has chosen a step: it stays
  const iphone = kind === "iphone";

  const choose = (next: typeof kind) => {
    setKind(next);
    setInstStep(0);
    setHeld(false);
  };
  useEffect(() => {
    if (/Android/i.test(navigator.userAgent)) setKind("android");
  }, []);

  // The steps play while the section is on screen.
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    return whileSeen(
      root.current,
      () => {
        timer = window.setInterval(() => setInstStep((step) => (step + 1) % (iphone ? IPHONE_STEPS.length : 3)), iphone ? 3400 : 2600);
      },
      () => window.clearInterval(timer)
    );
  }, [iphone, held]);

  return (
    <section ref={root} id="install" className="lx-section lx-close-section lx-install" aria-labelledby="lx-install-title">
      <div className="lx-cols" aria-hidden="true" />

      <div className="lx-wrap lx-install-grid">
        <div className="lx-install-left">
          <h2 id="lx-install-title" className="lx-close-line">
            Install
            <br />
            LexTutor.
          </h2>
          <p className="lx-install-sub">
            Installs directly from Chrome or Safari straight to your home screen. Then sign in with Google and start
            free with three Lexa reviews, five questions, and a full lesson.
          </p>
          <div className="lx-close-actions">
            <TextLink href={APP_HREF}>Open in your browser</TextLink>
          </div>

          <div className="ip-kind" role="group" aria-label="Your phone">
            <button type="button" aria-pressed={iphone} onClick={() => choose("iphone")}>
              iPhone
            </button>
            <button type="button" aria-pressed={!iphone} onClick={() => choose("android")}>
              Android
            </button>
          </div>

          {iphone ? (
            <IphoneSteps
              step={instStep}
              onStep={(i) => {
                setHeld(true);
                setInstStep(i);
              }}
            />
          ) : (
            <ol className="lx-inst-beats" id="instBeats" aria-label="How to install on Android or a computer">
              <li className={`lx-inst-beat${instStep === 0 ? " on" : ""}`} data-ib="0">
                <span>01</span>
                <div>
                  <b>Tap Install the app</b>
                  <em>Chrome asks once. Say yes. A computer works the same way.</em>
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
                  <em>Opens full-screen, like any other app.</em>
                </div>
              </li>
            </ol>
          )}
        </div>

        {/* Self-Animating Live Phone Install Choreography (390/844 unclipped 3-beat loop) */}
        <div className="lx-install-right">
          {iphone ? (
            <IphoneDemo step={instStep} />
          ) : (
            <div
              className="lx-demo-phone"
              id="installPhone"
              aria-label="Animated preview showing how LexTutor installs to a phone home screen and opens into the Property Law Practice sign-in screen"
            >
              <div className="lx-demo-scr">
                <div className={`lx-demo-scene${instStep === 0 ? " on" : ""}`} data-sc="0">
                  <div className="lx-sc1-bar">app.lextutor.online/?install=1</div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="lx-sc1-bg" src="/landing/art/live-phone-signin-property.webp?v=2" alt="" />
                  <div className="lx-sc1-dim" aria-hidden="true" />
                  <div className="lx-sc1-sheet">
                    <div className="lx-sc1-row">
                      <span className="lx-sc1-ico">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/landing/art/lextutor-mark.png?v=2" alt="" />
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
                          <img src="/landing/art/lextutor-mark.png?v=2" alt="LexTutor app icon" />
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
                    src="/landing/art/live-phone-signin-property.webp?v=2"
                    alt="Live LexTutor Property Law Practice ember sign-in screen showing Continue with Google"
                  />
                  <span className="lx-sc3-ring" aria-hidden="true" />
                </div>
              </div>
            </div>
          )}
          <div className="lx-end-url">app.lextutor.online</div>
        </div>
      </div>
    </section>
  );
}
