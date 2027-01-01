"use client";

import { useEffect, useRef } from "react";
import { APP_HREF } from "./content";
import { LAST, STEP } from "./lexa/stops";
import { playStory } from "./lexa/story";

const WRONG = "The affidavit will state that the defendant has no defence to the action.";
/** From the first, at the back, to the hall, in front. */
const DAYS = ["Day 1", "Day 2", "Day 9", "Day 30", "The hall"];

// A mistake that sounds right becomes a habit; then Lexa, and what changes for the student (founder, 1 January 2027).
// The words are on the page from the start; lexa/story.js places everything that moves, and fetches her when she is near.
export default function Lexa() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => (root.current ? playStory(root.current) : undefined), []);

  return (
    <section
      ref={root}
      id="lexa"
      className="st lx-ch-bone"
      aria-labelledby="st-t"
      style={{ height: `calc(var(--lv) + ${LAST * STEP}px)` }}
    >
      <div className="st-stage">
        <i className="st-dark" />
        <div className="st-view">
          <div className="st-g st-a" data-at="1">
            <div className="st-open">
              <h3 className="st-big">
                It sounds <br />
                right.
              </h3>
              <p>
                You’ve read the topic and you’re sure you’ve grasped it. <b>But against exam demands?</b>{" "}
                It&nbsp;falls short, and you can’t tell why.
              </p>
            </div>
            <h3 className="st-big is-second">
              So it <br className="st-wide" />
              becomes <br />a habit.
            </h3>
            <div className="st-deck">
              {DAYS.map((day, k) => (
                <div
                  key={day}
                  className={`st-card st-day${k === DAYS.length - 1 ? " st-hall" : ""}`}
                  data-k={k}
                  data-i={DAYS.length - 1 - k}
                >
                  <small>{day}</small>
                  {/* Where there is room for one line only, it gives the end of the sentence. */}
                  <p className="st-it">
                    <span className="st-lead">The affidavit will state that the defendant </span>
                    <span className="st-cut">… </span>has no defence to the action.
                  </p>
                </div>
              ))}
              <div className="st-card st-front" data-i="0">
                <small>Civil Litigation, 2025 Question 3(a)</small>
                <p className="st-q">
                  <span className="st-rest">
                    What procedure will you use to recover the money expeditiously without full trial?{" "}
                  </span>
                  <b>Give reasons.</b>
                </p>
                {/* Each word comes in turn, as it is written. */}
                <p className="st-it">
                  {WRONG.split(" ").map((word, i) => (
                    <span key={i} style={{ "--i": i } as React.CSSProperties}>
                      {word}{" "}
                    </span>
                  ))}
                </p>
              </div>
            </div>
          </div>

          <div className="st-g" data-at="2">
            <div className="st-r st-who">
              <h2 id="st-t">
                I’m Lexa. <span>I find your mistakes before the examiner does.</span>
              </h2>
              <p>
                I know all 76 topics in the five courses, what the papers test in each one, and the law behind it.
              </p>
            </div>
          </div>

          <div className="st-g" data-at="3">
            <div className="st-r st-say">
              <h3 className="st-line">You stop guessing what went wrong.</h3>
              <p className="st-small">
                I show you the exact line, then teach you the point behind it in the way you learn best.
              </p>
            </div>
          </div>

          <div className="st-g" data-at="4">
            <div className="st-r st-done">
              <h3 className="st-line">
                You walk into the hall <span>without that mistake.</span>
              </h3>
              <a className="st-try" href={APP_HREF}>
                Try Lexa free
              </a>
            </div>
          </div>
        </div>
        <div className="st-her" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/landing/lexa/still.webp" width={720} height={768} alt="" loading="lazy" decoding="async" />
        </div>
        <div className="st-safe" aria-hidden="true" />
      </div>
      {Array.from({ length: LAST + 1 }, (_, i) => (
        <i key={i} className="st-stop" style={{ top: i * STEP }} aria-hidden="true" />
      ))}
    </section>
  );
}
