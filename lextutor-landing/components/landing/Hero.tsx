"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Button, { TextLink } from "./Button";
import { APP_HREF, INSTALL_HREF, heroCopy } from "./content";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const torchRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .to(".lx-h1-line > span", { y: 0, duration: 1.15, stagger: 0.09 }, 0.08)
          .to(".lx-hero-fade", { opacity: 1, y: 0, duration: 0.85, stagger: 0.07 }, 0.45)
          .to(".lx-stage-wrap", { opacity: 1, y: 0, duration: 1.1 }, 0.58);

        gsap.fromTo(
          "#heroFrame",
          { scale: 0.93 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: ".lx-stage-wrap", start: "top 94%", end: "top 20%", scrub: 0.55 },
          }
        );

        gsap.fromTo(
          "#heroPhone",
          { y: 30 },
          {
            y: -18,
            ease: "none",
            scrollTrigger: { trigger: ".lx-stage-wrap", start: "top 95%", end: "bottom 15%", scrub: 0.6 },
          }
        );

        gsap.to(".lx-hero-art", {
          scale: 1.16,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });

        // Pointer-following warm ember light while hero is on screen (hover devices only)
        if (window.matchMedia("(hover: hover)").matches && root.current && torchRef.current) {
          const heroEl = root.current;
          const torchEl = torchRef.current;
          let tx = 0.64;
          let ty = 0.3;
          let x = tx;
          let y = ty;
          let live = true;

          const onMove = (e: PointerEvent) => {
            const r = torchEl.getBoundingClientRect();
            if (!r.width || !r.height) return;
            tx = (e.clientX - r.left) / r.width;
            ty = (e.clientY - r.top) / r.height;
          };

          heroEl.addEventListener("pointermove", onMove);
          const st = ScrollTrigger.create({
            trigger: heroEl,
            start: "top top",
            end: "bottom top",
            onToggle: (self) => {
              live = self.isActive;
            },
          });

          const tick = () => {
            if (!live) return;
            x += (tx - x) * 0.05;
            y += (ty - y) * 0.05;
            torchEl.style.setProperty("--x", `${(x * 100).toFixed(2)}%`);
            torchEl.style.setProperty("--y", `${(y * 100).toFixed(2)}%`);
          };
          gsap.ticker.add(tick);

          return () => {
            heroEl.removeEventListener("pointermove", onMove);
            gsap.ticker.remove(tick);
            st.kill();
          };
        }
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="lx-hero" aria-labelledby="lx-title">
      <div className="lx-cols" aria-hidden="true" />
      <div className="lx-hero-art" aria-hidden="true" />
      <div ref={torchRef} className="lx-hero-torch" aria-hidden="true" />

      <div className="lx-wrap">
        <h1 id="lx-title" className="lx-h1">
          {heroCopy.lines.map((line, i) => (
            <span
              key={line}
              className={`lx-h1-line${i === heroCopy.lines.length - 1 ? " is-accent" : ""}`}
            >
              <span>{line}</span>
            </span>
          ))}
        </h1>

        <div className="lx-hero-foot">
          <p className="lx-hero-lede lx-hero-fade">{heroCopy.lede}</p>
          <div className="lx-hero-actions lx-hero-fade">
            <Button href={INSTALL_HREF}>{heroCopy.primary}</Button>
            <TextLink href={APP_HREF}>{heroCopy.secondary}</TextLink>
          </div>
        </div>
      </div>

      {/* Cohesive Hardware Pair: Desktop Sign-In + Mobile Sign-In anchored cleanly together */}
      <div className="lx-wrap lx-stage-wrap">
        <div className="lx-device-pair">
          <div className="lx-window-frame" id="heroFrame">
            <div className="lx-window-bar" aria-hidden="true">
              <span />
              <span />
              <span />
              <em>app.lextutor.online</em>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/landing/art/live-desk-signin-property.webp"
              width={2880}
              height={1800}
              alt="Live LexTutor desktop sign-in screen in Property Law Practice ember light reading Train the judgment the exam demands with Continue with Google."
              fetchPriority="high"
            />
          </div>
          <div
            className="lx-hero-phone"
            id="heroPhone"
            aria-label="Live LexTutor mobile sign-in screen in Property Law Practice ember light"
          >
            <div className="lx-hero-phone-scr">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/landing/art/live-phone-signin-property.webp"
                width={780}
                height={1688}
                alt="Live LexTutor mobile sign-in screen in Property Law Practice ember light."
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
