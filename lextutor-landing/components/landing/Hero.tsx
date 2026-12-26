import Button, { TextLink } from "./Button";
import { APP_HREF, heroCopy } from "./content";

// The hero opens once, in landing.css, and then stands still: nothing in it is tied to the scroll, so it is the same each
// time it is come back to (founder, 2026-12-17). The room behind it is Room.tsx.
export default function Hero() {
  return (
    <section className="lx-hero" aria-labelledby="lx-title">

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
            {/* The pinned header holds the one install button; the hero leads to Lexa at work, the next thing on the page. */}
            <Button href="/#lexa">{heroCopy.primary}</Button>
            <TextLink href={APP_HREF}>{heroCopy.secondary}</TextLink>
          </div>
        </div>
      </div>

      {/* Cohesive Hardware Pair: Desktop Sign-In + Mobile Sign-In anchored cleanly together */}
      <div className="lx-wrap lx-stage-wrap">
        <div className="lx-device-pair">
          <div className="lx-window-frame">
            <div className="lx-window-bar" aria-hidden="true">
              <span />
              <span />
              <span />
              <em>app.lextutor.online</em>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/landing/art/live-desk-signin-property.webp?v=2"
              width={2880}
              height={1800}
              alt="Live LexTutor desktop sign-in screen in Property Law Practice ember light reading Train the judgment the exam demands with Continue with Google."
              fetchPriority="high"
            />
          </div>
          <div
            className="lx-hero-phone"
            aria-label="Live LexTutor mobile sign-in screen in Property Law Practice ember light"
          >
            <div className="lx-hero-phone-scr">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/landing/art/live-phone-signin-property.webp?v=2"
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
