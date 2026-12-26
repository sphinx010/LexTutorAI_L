"use client";

import { useEffect, useRef } from "react";
import { playLexa } from "./lexa/reading";
import { APP_HREF, lexaAnswer, lexaCopy } from "./content";

const Words = ({ text }: { text: string }) =>
  text.split(" ").map((word, i) => (
    <span key={i}>
      {i > 0 && " "}
      <span className="w">{word}</span>
    </span>
  ));

// Lexa introduces herself, then reads one answer twice (lexa/reading.js). The words are on the page from the start; her
// drawing is fetched when the section is near, and a still picture of her stands until then.
export default function Lexa() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => (root.current ? playLexa(root.current, lexaCopy) : undefined), []);

  return (
    <section ref={root} id="lexa" className="lxi lx-ch-bone" aria-labelledby="lxi-title">
      <div className="lx-cols" aria-hidden="true" />
      <div className="lxi-her" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/landing/lexa/still.webp" width={720} height={768} alt="" loading="lazy" decoding="async" />
      </div>
      <div className="lx-wrap">
        <div className="lxi-side">
          <div className="lxi-head">
            <h2 id="lxi-title">
              I’m Lexa. <span>I find your mistakes before the examiner does.</span>
            </h2>
            <p className="lxi-who">
              I know over 3,500 question parts, drafts included<span className="lxi-l">, and the law behind them</span>. I&nbsp;
              <span className="lxi-l">read every line you write, and I&nbsp;</span>remember what you keep missing.
            </p>
          </div>

          <div className="lxi-slot">
            <div className="lxi-says" aria-live="polite">
              <i />
              <b>{lexaCopy.says.open[0]}</b>
              <p hidden />
              <a className="lxi-go" href={APP_HREF}>
                Try Lexa free
              </a>
            </div>
          </div>

          <div className="lxi-sheet">
            <div className="lxi-in">
              <div className="lxi-top">
                <small>
                  <span>Civil Litigation, </span>2025 Question 3(a)
                </small>
                <div className="lxi-try" role="group" aria-label="Which answer">
                  <button type="button" data-try="1" aria-pressed="false">
                    First try
                  </button>
                  <button type="button" data-try="2" aria-pressed="false">
                    Second try
                  </button>
                </div>
              </div>
              <p className="lxi-q">
                What procedure will you use to recover the money expeditiously without full trial? Give reasons.
              </p>
              <p className="lxi-a">
                {lexaAnswer.map(({ n, text, more }) => (
                  <span key={n}>
                    {n > 1 && " "}
                    <span className="lxi-m" data-n={n}>
                      <Words text={text} />
                      {more && (
                        <span className="lxi-more">
                          <Words text={more} />
                        </span>
                      )}
                      <span className="w">.</span>
                    </span>
                    <button type="button" className="lxi-n" data-n={n} aria-label={`Note ${n}`}>
                      {n}
                    </button>
                  </span>
                ))}
              </p>
              <div className="lxi-ready">
                <b />
                <ol>
                  {lexaCopy.levels.map((level) => (
                    <li key={level}>{level}</li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
