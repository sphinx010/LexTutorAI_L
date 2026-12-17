"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { TextLink } from "./Button";
import { WORKSPACES_HREF, dtcData, spotlightSteps, workspaceIndex } from "./content";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const DTC_HIGHLIGHTS = [19, 16, 14, 12, 9, 6, 3, 0];
const DRV_WORDS = ["Solid", "Strong", "Exam-ready"] as const;

// On the landing a phone reads the four modes in brief, with one way on to the page that shows each of them at work
// ("page"); a wider screen has both in one place.
export default function Workspaces({ page = false }: { page?: boolean }) {
  const Title = page ? "h1" : "h2";
  const root = useRef<HTMLElement>(null);
  const qcStageRef = useRef<HTMLDivElement>(null);
  const qcBeatsRef = useRef<HTMLDivElement>(null);
  const dtcPlotRef = useRef<HTMLDivElement>(null);
  const dtcTagRef = useRef<HTMLDivElement>(null);
  const dtcSetNumRef = useRef<HTMLSpanElement>(null);

  const qcAnimsRef = useRef<Animation[]>([]);
  const qcTimersRef = useRef<number[]>([]);

  const [activeNav, setActiveNav] = useState(0);
  const [dtcIdx, setDtcIdx] = useState(19);
  const [dtcTagX, setDtcTagX] = useState(0);
  const [spotIdx, setSpotIdx] = useState(0);
  const [drvIdx, setDrvIdx] = useState(0);

  const stopQc = useCallback(() => {
    qcTimersRef.current.forEach((id) => window.clearTimeout(id));
    qcTimersRef.current = [];
    qcAnimsRef.current.forEach((a) => {
      try {
        a.cancel();
      } catch {
        // ignore cancelled animation
      }
    });
    qcAnimsRef.current = [];
  }, []);

  const playQcShow = useCallback(() => {
    stopQc();
    const qcStage = qcStageRef.current;
    const qcBeats = qcBeatsRef.current;
    if (!qcStage || !qcBeats || !qcStage.getClientRects().length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      qcBeats.style.display = "none";
      return;
    }

    qcBeats.style.display = "";
    const IN = "cubic-bezier(0.16, 1, 0.3, 1)";
    const OUTQ = "cubic-bezier(0.5, 1, 0.89, 1)";
    const MOVE = "cubic-bezier(0.76, 0, 0.24, 1)";
    const LIFT = "cubic-bezier(0.65, 0, 0.35, 1)";

    const wash = qcBeats.querySelector<HTMLElement>(".qc-wash");
    const one = qcBeats.querySelector<HTMLElement>(".qc-beat.is-one");
    const two = qcBeats.querySelector<HTMLElement>(".qc-beat.is-two");
    const lvl = qcBeats.querySelector<HTMLElement>(".qc-beat.is-level");
    const bigN = qcBeats.querySelector<HTMLElement>("[data-qc-big]");
    const flip = qcBeats.querySelector<HTMLElement>("[data-qc-flip]");
    const rows = Array.from(qcBeats.querySelectorAll<HTMLElement>(".qc-rr"));
    const tgs = Array.from(qcBeats.querySelectorAll<HTMLElement>(".qc-rr .qc-tg"));
    const home = qcStage.querySelector<HTMLElement>("[data-qc-home]");
    const mark = qcStage.querySelector<HTMLElement>(".qc-mark");
    const steps = Array.from(qcStage.querySelectorAll<HTMLElement>(".qc-ladder [data-step]"));
    const pageN = qcStage.querySelector<HTMLElement>("[data-qc-n]");

    const countNum = (node: HTMLElement | null, to: number, ms: number) => {
      if (!node) return;
      const t0 = performance.now();
      const step = (t: number) => {
        const p = Math.min(1, (t - t0) / ms);
        const e = p >= 1 ? 1 : 1 - Math.pow(2, -10 * p);
        node.textContent = String(Math.round(to * e));
        if (p < 1) requestAnimationFrame(step);
      };
      node.textContent = "0";
      requestAnimationFrame(step);
    };

    const anim = (el: HTMLElement | null, frames: Keyframe[], o: { duration: number; delay?: number; easing?: string; fill?: FillMode }) => {
      if (!el) return;
      const a = el.animate(frames, {
        fill: o.fill || "forwards",
        easing: o.easing || "linear",
        delay: Math.round((o.delay || 0) * 1000),
        duration: Math.round(o.duration * 1000),
      });
      qcAnimsRef.current.push(a);
    };

    const call = (sec: number, fn: () => void) => {
      qcTimersRef.current.push(window.setTimeout(fn, Math.round(sec * 1000)));
    };

    if (home) home.style.opacity = "0";
    steps.forEach((s) => s.classList.toggle("on", s.dataset.step === "0"));
    if (pageN) pageN.textContent = "0";

    anim(wash, [{ transform: "none" }, { transform: "none" }], { duration: 0.01, delay: 0 });
    anim(one, [{ opacity: 0, transform: "translateY(18px)" }, { opacity: 1, transform: "none" }], {
      duration: 0.65,
      delay: 0.12,
      easing: IN,
      fill: "both",
    });
    call(0.18, () => countNum(bigN, 14, 920));
    anim(one, [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-14px)" }], {
      duration: 0.28,
      delay: 1.55,
      easing: OUTQ,
    });

    const rank = [0, 1, 5, 2, 3, 4];
    const h = 38;
    const t2 = 1.68;
    anim(two, [{ opacity: 0 }, { opacity: 1 }], { duration: 0.01, delay: t2 });
    anim(two?.querySelector<HTMLElement>(".qc-k") ?? null, [{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }], {
      duration: 0.45,
      delay: t2,
      easing: IN,
      fill: "both",
    });
    rows.forEach((row, i) =>
      anim(row, [{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }], {
        duration: 0.42,
        delay: t2 + 0.06 + i * 0.04,
        easing: IN,
        fill: "both",
      })
    );

    const sortAt = t2 + 0.85;
    rows.forEach((row, i) => {
      const to = rank.indexOf(i);
      anim(row, [{ transform: "none" }, { transform: `translateY(${(to - i) * h}px)` }], {
        duration: 0.8,
        delay: sortAt + to * 0.02,
        easing: MOVE,
      });
    });

    const dimAt = sortAt + 0.92;
    rows
      .filter((r) => !r.classList.contains("is-key"))
      .forEach((r) => anim(r, [{ opacity: 1 }, { opacity: 0.42 }], { duration: 0.45, delay: dimAt, easing: OUTQ }));
    tgs.forEach((tg) => anim(tg, [{ opacity: 0 }, { opacity: 1 }], { duration: 0.35, delay: dimAt + 0.05, easing: OUTQ }));

    const t3 = dimAt + 1.05;
    anim(two, [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-14px)" }], {
      duration: 0.28,
      delay: t3,
      easing: OUTQ,
    });

    anim(lvl, [{ opacity: 0 }, { opacity: 1 }], { duration: 0.01, delay: t3 + 0.14 });
    anim(lvl?.querySelector<HTMLElement>(".qc-k") ?? null, [{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }], {
      duration: 0.45,
      delay: t3 + 0.14,
      easing: IN,
      fill: "both",
    });
    anim(flip?.querySelector<HTMLElement>(".qc-lw-in") ?? null, [{ transform: "translateY(108%)" }, { transform: "none" }], {
      duration: 0.85,
      delay: t3 + 0.18,
      easing: IN,
      fill: "both",
    });

    const carry = t3 + 1.45;
    anim(lvl, [{ opacity: 1 }, { opacity: 0 }], { duration: 0.32, delay: carry });
    anim(wash, [{ transform: "none" }, { transform: "translateY(-102%)" }], { duration: 0.85, delay: carry + 0.02, easing: LIFT });
    call(carry + 0.28, () => {
      if (home) home.style.opacity = "1";
      countNum(pageN, 14, 780);
    });

    const L = 3;
    const run = 0.95;
    anim(mark, [{ transform: "translateX(0%)" }, { transform: `translateX(${L * 100}%)` }], {
      duration: run,
      delay: carry + 0.36,
      easing: MOVE,
      fill: "both",
    });
    for (let k = 1; k <= L; k++) {
      call(carry + 0.36 + (run * (k - 0.15)) / L, () => {
        steps.forEach((s) => s.classList.toggle("on", Number(s.dataset.step) === k));
      });
    }
    call(carry + 0.36 + run + 0.05, () => {
      steps.forEach((s) => s.classList.toggle("on", Number(s.dataset.step) === L));
    });
    call(carry + 0.95, () => {
      qcBeats.style.display = "none";
    });
    call(carry + 7.2, () => playQcShow());
  }, [stopQc]);

  const computeDtcTagX = useCallback((idx: number) => {
    const plot = dtcPlotRef.current;
    const tag = dtcTagRef.current;
    if (!plot) return;
    const plotW = plot.clientWidth || 500;
    const cx = ((idx + 0.5) / dtcData.length) * plotW;
    const tw = tag?.offsetWidth || 84;
    setDtcTagX(Math.max(0, Math.min(plotW - tw, cx - tw / 2)));
  }, []);

  useEffect(() => {
    computeDtcTagX(dtcIdx);
  }, [dtcIdx, computeDtcTagX]);

  useEffect(() => {
    const onResize = () => computeDtcTagX(dtcIdx);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      stopQc();
    };
  }, [dtcIdx, computeDtcTagX, stopQc]);

  useGSAP(
    () => {
      const intervals: number[] = [];
      const mm = gsap.matchMedia();

      // Sticky left workspace rail active tracking
      const wsCards = gsap.utils.toArray<HTMLElement>(".lx-ws-card");
      wsCards.forEach((card, i) => {
        ScrollTrigger.create({
          trigger: card,
          start: "top 52%",
          end: "bottom 52%",
          onToggle: (s) => {
            if (s.isActive) setActiveNav(i);
          },
        });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        ScrollTrigger.create({
          trigger: "#answerStage",
          start: "top 78%",
          once: true,
          onEnter: () => playQcShow(),
        });

        ScrollTrigger.create({
          trigger: "#dtcEmbed",
          start: "top 90%",
          once: true,
          onEnter: () => {
            const cObj = { v: 0 };
            gsap.to(cObj, {
              v: 17,
              duration: 1.0,
              ease: "power2.out",
              onUpdate: () => {
                if (dtcSetNumRef.current) dtcSetNumRef.current.textContent = String(Math.round(cObj.v));
              },
            });
            gsap.fromTo("#dtcCols .dtc-up, #dtcCols .dtc-dn", { scaleY: 0 }, { scaleY: 1, duration: 0.55, ease: "expo.out", stagger: 0.018 });
            let hi = 0;
            intervals.push(
              window.setInterval(() => {
                setDtcIdx(DTC_HIGHLIGHTS[hi % DTC_HIGHLIGHTS.length]);
                hi++;
              }, 2200)
            );
          },
        });

        ScrollTrigger.create({
          trigger: "#dlxSpot",
          start: "top 78%",
          once: true,
          onEnter: () => {
            let si = 0;
            intervals.push(
              window.setInterval(() => {
                si = (si + 1) % spotlightSteps.length;
                setSpotIdx(si);
              }, 3400)
            );
          },
        });

        ScrollTrigger.create({
          trigger: "#drvEmbed",
          start: "top 78%",
          once: true,
          onEnter: () => {
            let fi = 0;
            intervals.push(
              window.setInterval(() => {
                fi = (fi + 1) % 3;
                setDrvIdx(fi);
              }, 2900)
            );
          },
        });

        return () => {
          intervals.forEach((id) => window.clearInterval(id));
          stopQc();
        };
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        if (qcBeatsRef.current) qcBeatsRef.current.style.display = "none";
      });
    },
    { scope: root }
  );

  const activeSitting = dtcData[dtcIdx];
  const activeSpot = spotlightSteps[spotIdx];
  const drvLvlIdx = 2 + (drvIdx % 3);

  return (
    <section ref={root} id="workspaces" className={`lx-section lx-ch-green${page ? "" : " is-brief"}`} aria-labelledby="lx-ws-title">
      <div className="lx-cols" aria-hidden="true" />
      <div className="lx-wrap lx-ws-grid">
        <div className="lx-ws-side">
          <div className="lx-ws-sticky">
            <Title id="lx-ws-title" className="lx-h2" data-reveal>
              Four modes.
              <br />
              <span className="lx-accent">One engine.</span>
            </Title>
            <p className="lx-body lx-ws-intro" data-reveal>
              One coherent system pointed at the four movements of written examination work: an answer, a topic’s
              history, a formal court document, and a pinpoint review.
            </p>
            <ol className="lx-ws-index" aria-label="Product modes">
              {workspaceIndex.map((item, idx) => (
                <li key={item.id} className={activeNav === idx ? "is-active" : undefined}>
                  <a href={`#${item.id}`}>
                    <span>{item.num}</span>
                    <strong>{item.verb}</strong>
                    <em>{item.mode}</em>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="lx-ws-cards">
          {/* 01 · ANSWER: Clean 2025 Q3 Question Room + Authentic Question Close Show */}
          <article id="ws-answer" className="lx-ws-card" aria-labelledby="ws-answer-t">
            <div className="lx-mode-plate">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/landing/art/mode-answer.webp"
                width={1152}
                height={864}
                loading="lazy"
                alt="Open examination folio on dark basalt reading table in diagonal daylight"
              />
              <div className="lx-mode-plate-over">
                <h3 id="ws-answer-t">Answer</h3>
                <span>01 · Paper Practice</span>
              </div>
            </div>
            <div className="lx-ws-body">
              <p className="lx-ws-line">
                Answer real Bar Part II questions part by part under realistic exam conditions. When a question closes,
                LexTutor counts every examiner point you made, ranks each part from strongest to fix first, and places
                your readiness across the five-level ladder.
              </p>

              <div className="lx-ans-stage" id="answerStage">
                <div className="lx-qroom">
                  <div>
                    <div className="lx-qroom-top">
                      <span className="lx-qroom-k">The facts</span>
                      <span className="lx-qroom-yr">2025 · Question 3</span>
                    </div>
                    <div className="lx-qroom-facts">
                      <p>
                        On 20 March 2024, Mallam Mai Rogo approached Alhaji Mai Kudu Shinkafa of Singer Market, Ikoyi,
                        Lagos, a rice dealer, and negotiated the purchase of 6,000 bags of rice at the cost of
                        ₦450,000,000.00 and transportation cost of ₦2,000,000.00.
                      </p>
                      <p>
                        Mallam Mai Rogo paid ₦250,000,000.00 and the goods were supplied and confirmed. He failed to
                        pay the balance.
                      </p>
                    </div>
                  </div>
                  <div className="lx-qroom-cmd">
                    <span>Part (a)</span>
                    <p>
                      What procedure will you use to recover the money expeditiously without full trial? Give reasons.
                    </p>
                  </div>
                </div>

                {/* EXACT AUTHENTIC QUESTION CLOSE SHOW (.qc-page) */}
                <div ref={qcStageRef} className="qc-stage" id="qcStage" aria-label="Authentic LexTutor Question Close show">
                  <header className="qc-bar">
                    <span />
                    <p className="qc-ttl">
                      <b>Question 3</b>
                      <span>2025</span>
                    </p>
                    <button
                      type="button"
                      className="qc-replay"
                      id="qcReplay"
                      title="Replay Question Close show"
                      onClick={playQcShow}
                    >
                      Replay
                    </button>
                  </header>
                  <div className="qc-body">
                    <div className="qc-hero">
                      <span className="qc-k">Exam readiness</span>
                      <span className="qc-lw" data-level="3" data-qc-home="">
                        <span className="qc-lw-clip">
                          <span className="qc-lw-in">Strong</span>
                        </span>
                      </span>
                      <p className="qc-why">Most of this question’s points stand at Strong.</p>
                      <div className="qc-ladder" aria-hidden="true">
                        <div data-step="0">Not quite</div>
                        <div data-step="1">Developing</div>
                        <div data-step="2">Solid</div>
                        <div data-step="3" className="on">
                          Strong
                        </div>
                        <div data-step="4">Exam-ready</div>
                        <div className="qc-mark" style={{ transform: "translateX(300%)" }} />
                      </div>
                    </div>
                    <div className="qc-count">
                      <b>
                        <span data-qc-n="">14</span>
                        <i> / 17</i>
                      </b>
                      <span>points the examiner wanted</span>
                    </div>
                    <ul className="qc-rows">
                      <li className="qc-row is-best" data-lv="4">
                        <span className="qc-tile">a</span>
                        <span className="qc-lv">Exam-ready</span>
                        <span className="qc-tag">Strongest</span>
                        <span className="qc-pts">3/3</span>
                      </li>
                      <li className="qc-row" data-lv="3">
                        <span className="qc-tile">b</span>
                        <span className="qc-lv">Strong</span>
                        <span className="qc-tag" />
                        <span className="qc-pts">3/3</span>
                      </li>
                      <li className="qc-row" data-lv="2">
                        <span className="qc-tile">c</span>
                        <span className="qc-lv">Solid</span>
                        <span className="qc-tag" />
                        <span className="qc-pts">3/3</span>
                      </li>
                      <li className="qc-row" data-lv="1">
                        <span className="qc-tile">d</span>
                        <span className="qc-lv">Developing</span>
                        <span className="qc-tag" />
                        <span className="qc-pts">2/3</span>
                      </li>
                      <li className="qc-row is-fix" data-lv="0">
                        <span className="qc-tile">e</span>
                        <span className="qc-lv">Not quite</span>
                        <span className="qc-tag">Fix first &rsaquo;</span>
                        <span className="qc-pts">1/3</span>
                      </li>
                      <li className="qc-row" data-lv="3">
                        <span className="qc-tile">f</span>
                        <span className="qc-lv">Strong</span>
                        <span className="qc-tag" />
                        <span className="qc-pts">2/2</span>
                      </li>
                    </ul>
                  </div>

                  <div ref={qcBeatsRef} className="qc-beats" id="qcBeats" aria-hidden="true">
                    <div className="qc-wash" />
                    <div className="qc-beat is-one">
                      <span className="qc-k">Civil Litigation · Question 3</span>
                      <span className="qc-big">
                        <span data-qc-big="">0</span>
                        <i>/ 17</i>
                      </span>
                      <span className="qc-sub">points the examiner wanted.</span>
                    </div>
                    <div className="qc-beat is-two">
                      <span className="qc-k">6 parts answered</span>
                      <div className="qc-rk">
                        <div className="qc-rr is-key" data-i="0">
                          <span className="qc-pl">a</span>
                          <span className="qc-pv">Exam-ready</span>
                          <span className="qc-tg">Strongest</span>
                        </div>
                        <div className="qc-rr" data-i="1">
                          <span className="qc-pl">b</span>
                          <span className="qc-pv">Strong</span>
                          <span className="qc-tg" />
                        </div>
                        <div className="qc-rr" data-i="2">
                          <span className="qc-pl">c</span>
                          <span className="qc-pv">Solid</span>
                          <span className="qc-tg" />
                        </div>
                        <div className="qc-rr" data-i="3">
                          <span className="qc-pl">d</span>
                          <span className="qc-pv">Developing</span>
                          <span className="qc-tg" />
                        </div>
                        <div className="qc-rr is-key" data-i="4">
                          <span className="qc-pl">e</span>
                          <span className="qc-pv">Not quite</span>
                          <span className="qc-tg">Fix first</span>
                        </div>
                        <div className="qc-rr" data-i="5">
                          <span className="qc-pl">f</span>
                          <span className="qc-pv">Strong</span>
                          <span className="qc-tg" />
                        </div>
                      </div>
                    </div>
                    <div className="qc-beat is-level">
                      <span className="qc-k">Exam readiness</span>
                      <span className="qc-lw" data-level="3" data-qc-flip="">
                        <span className="qc-lw-clip">
                          <span className="qc-lw-in">Strong</span>
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <p className="lx-ws-fact">
                99 past papers · 573 questions · 2,972 parts · 560 studio-mastered scenario read-alouds
              </p>
            </div>
          </article>

          {/* 02 · TRACE: Exact Authentic desk-topic Master-Detail Atlas + Diverging Stroke Graph */}
          <article id="ws-trace" className="lx-ws-card" aria-labelledby="ws-trace-t">
            <div className="lx-mode-plate">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/landing/art/mode-trace.webp"
                width={1152}
                height={864}
                loading="lazy"
                alt="Stepped dark basalt and brushed brass topographic sculpture evoking sitting frequency"
              />
              <div className="lx-mode-plate-over">
                <h3 id="ws-trace-t">Trace</h3>
                <span>02 · Topic Drilldown</span>
              </div>
            </div>
            <div className="lx-ws-body">
              <p className="lx-ws-line">
                Trace every weekly syllabus topic across all past sittings, separating compulsory questions above the
                baseline from optional questions below it, down to the exact question and part.
              </p>

              <div className="dtc-embed" id="dtcEmbed">
                <aside className="dtc-left" aria-label="Civil Litigation weekly syllabus index">
                  <div className="dtc-lhead">
                    <b>Most examined</b>
                    <span>Civil Litigation · 20 sittings</span>
                  </div>
                  <div className="dtc-item">
                    <div className="dtc-itop">
                      <span>Week 6</span>
                      <span className="v">19 / 20</span>
                    </div>
                    <span className="dtc-iname">Commencement of Actions in High Court</span>
                    <span className="dtc-im is-comp" style={{ "--v": 0.95 } as React.CSSProperties}>
                      <i />
                      <b />
                    </span>
                  </div>
                  <div className="dtc-item">
                    <div className="dtc-itop">
                      <span>Week 4</span>
                      <span className="v">19 / 20</span>
                    </div>
                    <span className="dtc-iname">Parties to a Civil Suit</span>
                    <span className="dtc-im is-comp" style={{ "--v": 0.95 } as React.CSSProperties}>
                      <i />
                      <b />
                    </span>
                  </div>
                  <div className="dtc-item">
                    <div className="dtc-itop">
                      <span>Week 12</span>
                      <span className="v">18 / 20</span>
                    </div>
                    <span className="dtc-iname">Closing Address, Judgment &amp; Enforcement</span>
                    <span className="dtc-im" style={{ "--v": 0.9 } as React.CSSProperties}>
                      <i />
                      <b />
                    </span>
                  </div>
                  <div className="dtc-item">
                    <div className="dtc-itop">
                      <span>Week 11</span>
                      <span className="v">17 / 20</span>
                    </div>
                    <span className="dtc-iname">Trial Evidence &amp; Examination of Witnesses</span>
                    <span className="dtc-im is-comp" style={{ "--v": 0.85 } as React.CSSProperties}>
                      <i />
                      <b />
                    </span>
                  </div>
                  <div className="dtc-item is-on">
                    <div className="dtc-itop">
                      <span>Week 7</span>
                      <span className="v">17 / 20</span>
                    </div>
                    <span className="dtc-iname">Interlocutory Applications and Orders</span>
                    <span className="dtc-im is-comp" style={{ "--v": 0.85 } as React.CSSProperties}>
                      <i />
                      <b />
                    </span>
                  </div>
                </aside>

                <div className="dtc-right">
                  <p className="dtc-rkick">Week 7 · Civil Litigation</p>
                  <h4 className="dtc-rtitle">Interlocutory Applications and Orders</h4>

                  <dl className="dtc-figs">
                    <div>
                      <dt>Sittings that set it</dt>
                      <dd>
                        <span ref={dtcSetNumRef} id="dtcSetNum" style={{ margin: 0, font: "inherit", color: "inherit" }}>
                          17
                        </span>
                        <span>of 20</span>
                      </dd>
                    </div>
                    <div>
                      <dt>Compulsory sittings</dt>
                      <dd>
                        9<span>of 20</span>
                      </dd>
                    </div>
                    <div>
                      <dt>Last set</dt>
                      <dd>2026</dd>
                    </div>
                  </dl>

                  <div className="dtc-key">
                    <span>
                      <i className="is-c" />
                      In a compulsory question (above line)
                    </span>
                    <span>
                      <i className="is-o" />
                      In an optional question (below line)
                    </span>
                  </div>

                  <div
                    ref={dtcPlotRef}
                    className="dtc-plot"
                    id="dtcPlot"
                    aria-label="Diverging stroke chart across all 20 Civil Litigation sittings from 2010 to 2026 May resit"
                  >
                    <div className="dtc-cursor" style={{ transform: `translateX(${dtcIdx * 100}%)` }} />
                    <div ref={dtcTagRef} className="dtc-tag" style={{ transform: `translateX(${dtcTagX.toFixed(1)}px)` }}>
                      {activeSitting.label}
                    </div>
                    <ol id="dtcCols">
                      {dtcData.map((d, k) => (
                        <li key={d.label} className={k === dtcIdx ? "is-on" : undefined}>
                          {d.c === 0 && d.o === 0 ? (
                            <i className="dtc-nil" />
                          ) : (
                            <>
                              {d.c > 0 && (
                                <i className="dtc-up" style={{ height: `${Math.max(10, Math.round((d.c / 5) * 52))}px` }} />
                              )}
                              {d.o > 0 && (
                                <i className="dtc-dn" style={{ height: `${Math.max(9, Math.round((d.o / 10) * 62))}px` }} />
                              )}
                            </>
                          )}
                        </li>
                      ))}
                    </ol>
                  </div>
                  <div className="dtc-axis">
                    <span>2010</span>
                    <span>2016</span>
                    <span>2021</span>
                    <span>2026 May resit</span>
                  </div>

                  <div className="dtc-at">
                    <div>
                      <b>{activeSitting.label}</b> <span>{activeSitting.desc}</span>
                    </div>
                    <em>{activeSitting.kind === "Not set" ? "Not set" : `${activeSitting.kind} ›`}</em>
                  </div>
                </div>
              </div>

              <p className="lx-ws-fact">Mapped weekly across all five Nigerian Law School syllabuses from 2009 to 2026</p>
            </div>
          </article>

          {/* 03 · BUILD: CURRENT DRAFT LAB SPOTLIGHT REVIEW (#dlx-review.is-spot — GOLD ONLY) */}
          <article id="ws-build" className="lx-ws-card" aria-labelledby="ws-build-t">
            <div className="lx-mode-plate">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/landing/art/mode-build.webp"
                width={1152}
                height={864}
                loading="lazy"
                alt="Five sequential fluted glass and travertine slabs joined by twin brushed brass rods"
              />
              <div className="lx-mode-plate-over">
                <h3 id="ws-build-t">Build</h3>
                <span>03 · Draft Lab</span>
              </div>
            </div>
            <div className="lx-ws-body">
              <p className="lx-ws-line">
                Build the document in the order it must work. In Spotlight review, the rest of the draft steps back
                while each clause under review lights up with a single gold rule and Lexa’s note stands level beside
                it.
              </p>

              <div className="dlx-spot-embed" id="dlxSpot" aria-label="Current Draft Lab Spotlight review">
                <div className="dlx-sp-head">
                  <div>
                    <span className="dlx-sp-eye">Civil Litigation · Draft Lab</span>
                    <h4>Motion on Notice: Extension of Time to Defend</h4>
                    <p className="dlx-sp-ref">2025 Bar Finals · Question 3(d)</p>
                  </div>
                  <div className="dlx-sp-ladder" aria-label="Draft readiness ladder">
                    <span>Incomplete</span>
                    <span>Developing</span>
                    <span>Sound</span>
                    <span className="is-on">Strong</span>
                    <span>Exam-ready</span>
                  </div>
                </div>

                <div className="dlx-sp-remark">
                  <span>Lexa</span>
                  <p>
                    <b>Your court heading and parties are properly drawn.</b> Two clauses need work before this motion
                    can be moved: cite the enabling Lagos Rules in the rubric, and ask for both extension of time and a
                    deeming order.
                  </p>
                </div>

                <div className="dlx-sp-figs" aria-label="Draft review figures">
                  <div className="dlx-sp-fig fix">
                    <b>1</b>
                    <span>Correction</span>
                  </div>
                  <div className="dlx-sp-fig">
                    <b>1</b>
                    <span>To strengthen</span>
                  </div>
                  <div className="dlx-sp-fig ok">
                    <b>4</b>
                    <span>Well drafted</span>
                  </div>
                </div>
                <div className="dlx-sp-bar" aria-hidden="true">
                  <i className="fix" />
                  <i className="develop" />
                  <i className="good" />
                  <i className="good" />
                  <i className="good" />
                  <i className="good" />
                </div>

                <div className="dlx-sp-stage">
                  <article className="dlx-sp-sheet is-lit" id="dlxSpSheet">
                    <div className="dlx-sp-el" data-sp-el="hdr">
                      <div className="dlx-court">
                        In the High Court of Lagos State
                        <br />
                        In the Lagos Judicial Division
                        <br />
                        Holden at Lagos
                      </div>
                      <div className="dlx-suit">Suit No: LD/4192GCM/2025</div>
                      <div className="dlx-doc-title">Motion on Notice</div>
                    </div>

                    <div className={`dlx-sp-el${activeSpot.el === "0" ? " is-focus" : ""}`} data-sp-el="0">
                      <p>
                        BROUGHT{" "}
                        <del className="dlx-sp-was">
                          pursuant to the inherent jurisdiction of this Honourable Court only
                        </del>
                        <ins className="dlx-sp-now">
                          PURSUANT TO ORDER 43 RULE 1(1) AND ORDER 48 RULE 4 OF THE HIGH COURT OF LAGOS STATE (CIVIL
                          PROCEDURE) RULES 2019 AND UNDER THE INHERENT JURISDICTION OF THIS HONOURABLE COURT
                        </ins>
                      </p>
                    </div>

                    <div className={`dlx-sp-el${activeSpot.el === "1" ? " is-focus" : ""}`} data-sp-el="1">
                      <p>
                        <strong>TAKE NOTICE</strong> that this Honourable Court will be moved on Tuesday the 14th day
                        of October 2025 at the hour of 9 o’clock in the forenoon praying for:{" "}
                        <span className="dlx-sp-dot">
                          an Order granting the Defendant/Applicant leave to defend this suit.
                        </span>
                      </p>
                    </div>
                  </article>

                  <div className="dlx-sp-card" id="dlxSpCard">
                    <div className="dlx-sp-nav">
                      <span className={`dlx-sp-tag ${activeSpot.tagClass}`}>{activeSpot.tagText}</span>
                      <span className="dlx-sp-step">{activeSpot.step}</span>
                    </div>
                    <h5>{activeSpot.title}</h5>
                    <p className="dlx-sp-why">{activeSpot.why}</p>
                    <div className="dlx-sp-write">
                      <small>Suggested wording</small>
                      <p>{activeSpot.write}</p>
                    </div>
                    <p className="dlx-sp-rule">{activeSpot.rule}</p>
                    <div className="dlx-sp-acts" aria-hidden="true">
                      <span className="is-use">Use this wording</span>
                      <span>Dismiss</span>
                      <span style={{ marginLeft: "auto" }}>See the whole draft</span>
                    </div>
                  </div>
                </div>
              </div>

              <p className="lx-ws-fact">
                Form · Sequence · Authority · Court processes, deeds, resolutions &amp; letters across all 5 courses
              </p>
            </div>
          </article>

          {/* 04 · REVIEW: Authentic Facing Pages (.drv-rv) in Real Clause-Level Lexa Voice */}
          <article id="ws-review" className="lx-ws-card" aria-labelledby="ws-review-t">
            <div className="lx-mode-plate">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/landing/art/mode-review.webp"
                width={1152}
                height={864}
                loading="lazy"
                alt="Vertical fluted smoked-crystal prism splitting golden daylight into razor-sharp parallel lines"
              />
              <div className="lx-mode-plate-over">
                <h3 id="ws-review-t">Review</h3>
                <span>04 · Lexa Points</span>
              </div>
            </div>
            <div className="lx-ws-body">
              <p className="lx-ws-line">
                Your script sits on the left page; Lexa speaks directly beside the exact clause she caught on the right,
                pointing out what you got right, what you left out, and the authority behind each concern.
              </p>

              <div className="drv-embed" id="drvEmbed" aria-label="Authentic Lexa Points facing-page review">
                <div className="drv-top">
                  <span className="drv-top-k">2025 Question 3(a) · Civil Litigation</span>
                  <span className="drv-rc">Lexa · Clause-level review</span>
                </div>

                <div className="drv-g is-focus" id="drvGrid">
                  <div className="drv-gut" aria-hidden="true">
                    <i />
                  </div>

                  <div>
                    <p className="drv-ya">Your answer</p>
                    <div className={`drv-cl${drvIdx === 0 ? " hot" : ""}`}>
                      <p className="drv-ans">
                        <span className="drv-u rec">
                          I will apply for summary judgment under Order 13 Rule 1 of the High Court of Lagos State
                          (Civil Procedure) Rules 2019.
                        </span>
                      </p>
                    </div>
                    <div className={`drv-cl${drvIdx === 1 ? " hot" : ""}`}>
                      <p className="drv-ans">
                        <span className="drv-u fix">
                          With the originating process I will file the statement of claim, documents, witnesses’
                          depositions, and the application with supporting affidavit.
                        </span>
                      </p>
                    </div>
                    <div className={`drv-cl${drvIdx === 2 ? " hot" : ""}`}>
                      <p className="drv-ans">
                        <span className="drv-u dev">
                          The affidavit will state that the defendant has no defence to the action.
                        </span>
                      </p>
                    </div>
                  </div>

                  <div>
                    <div className="drv-lx-tally" aria-hidden="true">
                      <span>
                        <i className="drv-gl rec" />
                        <b>1</b>Recognised
                      </span>
                      <span>
                        <i className="drv-gl fix" />
                        <b>1</b>Correction
                      </span>
                      <span>
                        <i className="drv-gl dev" />
                        <b>1</b>Develop
                      </span>
                    </div>
                    <div className={`drv-nt${drvIdx === 0 ? " hot" : ""}`}>
                      <div className="drv-vd">
                        <i className="drv-gl rec" />
                        Recognised
                      </div>
                      <p className="drv-tx">
                        You named the right Lagos procedure right away: summary judgment under Order 13 Rule 1, rather
                        than mixing in the Abuja undefended list.
                        <cite>Lagos CPR 2019, Order 13 Rule 1</cite>
                      </p>
                    </div>
                    <div className={`drv-nt${drvIdx === 1 ? " hot" : ""}`}>
                      <div className="drv-vd">
                        <i className="drv-gl fix" />
                        Correct this
                      </div>
                      <p className="drv-tx">
                        You listed the front-loaded bundle and the supporting affidavit, but you left out the written
                        brief. Under Order 13 Rule 1, a summary judgment application in Lagos must go in with a written
                        brief beside the affidavit.
                        <cite>Lagos CPR 2019, Order 13 Rule 1</cite>
                      </p>
                    </div>
                    <div className={`drv-nt${drvIdx === 2 ? " hot" : ""}`}>
                      <div className="drv-vd dev">
                        <i className="drv-gl dev" />
                        Develop this
                      </div>
                      <p className="drv-tx">
                        You stated the belief of no defence only in general terms. Tie it directly to these facts:
                        Alhaji Shinkafa supplied all 6,000 bags, delivery was confirmed, and Mallam Mai Rogo still owes
                        ₦202,000,000.00.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="drv-ready-foot">
                  <div>
                    <div className="drv-ready-k">Readiness</div>
                    <div className="drv-big">
                      <span>{DRV_WORDS[drvIdx % 3]}</span>
                    </div>
                  </div>
                  <div className="drv-steps">
                    {["Not quite", "Developing", "Solid", "Strong", "Exam-ready"].map((label, k) => (
                      <span key={label} className={k === drvLvlIdx ? "lit" : undefined}>
                        {label}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <p className="lx-ws-fact">
                Recognised · Correct this · Develop this · Clause-level review tied directly to primary Nigerian
                authority
              </p>
            </div>
          </article>

          {!page && (
            <p className="lx-ws-more">
              <TextLink href={WORKSPACES_HREF}>See each mode at work</TextLink>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
