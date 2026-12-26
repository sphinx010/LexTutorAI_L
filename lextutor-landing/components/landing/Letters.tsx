"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { scrollPage } from "./page-scroll";
import { onceSeen } from "./seen";
import { TextLink } from "./Button";
import { WORKSPACES_HREF, workspaceIndex } from "./content";

const ORDER =
  "PURSUANT TO ORDER 43 RULE 1(1) AND ORDER 48 RULE 4 OF THE HIGH COURT OF LAGOS STATE (CIVIL PROCEDURE) RULES 2019";

// One thing from the app to a band. Answer: a past question, word for word. Trace: where charges fall in the Criminal papers
// held, counted paper by paper on 26 December 2026. Build: a correction on a motion. Review: a line of Lexa Points (the
// section and the question are the app's; the count is an example learner's, as in content.ts, lexaPoints).
const BANDS: { kind: string; shows: ReactNode; line: string }[] = [
  {
    kind: "is-ask",
    shows: (
      <>
        <p className="lx4-q">“How would you deal with the N5 million paid to you as stakeholder?”</p>
        <small>Property Law Practice, 2009 Question 1(c)</small>
      </>
    ),
    line: "Write your answer and Lexa reads it.",
  },
  {
    kind: "is-set",
    shows: (
      <>
        <p className="lx4-n">Question 1</p>
        <p className="lx4-t">
          has asked about charges in all <b data-to="16">16</b> past Criminal papers.
        </p>
      </>
    ),
    line: "Every topic, ranked by how often it comes up.",
  },
  {
    kind: "is-doc",
    shows: (
      <p className="lx4-d">
        BROUGHT <del>pursuant to the inherent jurisdiction of this Honourable Court only</del>{" "}
        <ins>
          {ORDER.split(" ").map((word, i) => (
            <span key={i} style={{ "--i": i } as CSSProperties}>
              {word}{" "}
            </span>
          ))}
        </ins>
      </p>
    ),
    line: "Motions, charges, deeds and letters.",
  },
  {
    kind: "is-miss",
    shows: (
      <>
        <p className="lx4-a">
          Section 18(2)<span>Companies and Allied Matters Act 2020</span>
        </p>
        <div className="lx4-pips" aria-hidden="true">
          <i className="on" />
          <i />
          <i />
          <i />
        </div>
        <p className="lx4-t">
          Cited in 1 of 4 answers.
          <br />
          Last left out 8 December.
        </p>
      </>
    ),
    line: "Then practise it on a question you haven’t tried.",
  },
];

const STEP = 0.5; // screens of scrolling from one letter to the next
const ease = (k: number) => {
  const x = Math.max(0, Math.min(1, k));
  return x * x * (3 - 2 * x);
};

// The four modes on a phone: A, T, B and R stand down the screen as four bands, and each letter opens into its word as the
// page is scrolled (founder, 26 December 2026). A wider screen has the working demos instead (Workspaces.tsx).
export default function Letters() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const s = root.current;
    const deck = s?.querySelector<HTMLElement>(".lx4-deck");
    const stage = s?.querySelector<HTMLElement>(".lx4-stage");
    if (!s || !deck || !stage) return;
    const bands = Array.from(s.querySelectorAll<HTMLElement>("article"));
    const off = new AbortController();
    const { signal } = off;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const short = window.matchMedia("(max-height: 480px)"); // a phone on its side: the four stand one under another
    let asked = 0;
    let H = 0; // the height of the four bands together
    let strip = 0; // and of a closed one
    let head = 0; // where the stage stands on the screen

    /** Each makes its one move once, when it is there to be read. */
    const move = (band: HTMLElement) => {
      if (band.classList.contains("in")) return;
      band.classList.add("in");
      const n = band.querySelector<HTMLElement>("[data-to]");
      if (!n) return;
      const to = Number(n.dataset.to);
      const t0 = performance.now();
      const count = (t: number) => {
        const k = Math.min(1, (t - t0) / 900);
        n.textContent = String(Math.round(to * (1 - (1 - k) ** 3)));
        if (k < 1 && !signal.aborted) requestAnimationFrame(count);
      };
      requestAnimationFrame(count);
    };

    const slide = () => {
      asked = 0;
      if (!H) return;
      const top = deck.getBoundingClientRect().top - head;
      if (top > window.innerHeight || top < -deck.offsetHeight) return;
      const p = Math.max(0, -top / H / STEP);
      const open = bands.map((_, i) => (i ? ease((p - i + 0.64) / 0.64) : 1));
      bands.forEach((band, i) => {
        const now = open[i] * (1 - (open[i + 1] || 0));
        const from = H - strip * (4 - i);
        band.style.transform = `translate3d(0, ${(from + (strip * i - from) * open[i]).toFixed(1)}px, 0)`;
        band.style.setProperty("--w", (0.4 + 0.6 * now).toFixed(3));
        band.style.setProperty("--in", now.toFixed(3));
        if (now > 0.55 && top < window.innerHeight * 0.5) move(band);
      });
    };
    const measure = () => {
      H = 0;
      if (calm || short.matches || !s.offsetParent) {
        bands.forEach((band) => (band.style.cssText = ""));
        return;
      }
      strip = bands[0].querySelector("h3")!.offsetHeight;
      H = bands[0].querySelector<HTMLElement>(".lx4-page")!.offsetHeight + 3 * strip;
      head = parseFloat(getComputedStyle(stage).top) || 0;
      slide();
    };

    const stops = bands.map((band) => (calm ? () => band.classList.add("in") : onceSeen(band, () => !H && move(band), "0px 0px -40% 0px")));
    if (calm) stops.forEach((show) => show());
    window.addEventListener("scroll", () => { if (H && !asked) asked = requestAnimationFrame(slide); }, { passive: true, signal });
    window.addEventListener("resize", measure, { signal });
    bands.forEach((band, i) =>
      band.querySelector("button")!.addEventListener("click", () => {
        if (H) scrollPage(deck.getBoundingClientRect().top - head + window.scrollY + H * STEP * (i + 0.12));
      }, { signal })
    );
    measure();
    return () => {
      off.abort();
      if (!calm) stops.forEach((stop) => stop());
      cancelAnimationFrame(asked);
    };
  }, []);

  return (
    <section ref={root} className="lx4 lx-ch-green" aria-labelledby="lx4-title">
      <div className="lx-cols" aria-hidden="true" />
      <div className="lx-wrap">
        <h2 id="lx4-title" className="lx-h2">
          Four ways
          <br />
          <span className="lx-accent">to practise</span>
        </h2>
      </div>
      <div className="lx4-deck">
        <div className="lx4-stage">
          {BANDS.map(({ kind, shows, line }, i) => (
            <article key={kind} className={kind}>
              <div className="lx4-page">
                <h3>
                  <button type="button">
                    <b>{workspaceIndex[i].verb[0]}</b>
                    <span>{workspaceIndex[i].verb.slice(1)}</span>
                  </button>
                </h3>
                <div className="lx4-it">{shows}</div>
                <p className="lx4-say">{line}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
      <div className="lx-wrap">
        <p className="lx4-more">
          <TextLink href={WORKSPACES_HREF}>See each one at work</TextLink>
        </p>
      </div>
    </section>
  );
}
