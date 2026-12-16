"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { premiseCopy } from "./content";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const premiseWords = premiseCopy.statement.split(/\s+/);

export default function Premise() {
  const root = useRef<HTMLDivElement>(null);
  const proofBandRef = useRef<HTMLElement>(null);
  const proofStageRef = useRef<HTMLDivElement>(null);
  const proofFlagRef = useRef<HTMLSpanElement>(null);
  const proofSaidRef = useRef<HTMLParagraphElement>(null);
  const proofNoteRef = useRef<HTMLElement>(null);
  const proofRuleRef = useRef<HTMLDivElement>(null);
  const proofPathRef = useRef<SVGPathElement>(null);
  const proofDotRef = useRef<SVGCircleElement>(null);
  const leaderLenRef = useRef(0);

  const drawLeader = () => {
    if (!window.matchMedia("(min-width: 901px)").matches) return;
    const stage = proofStageRef.current;
    const flag = proofFlagRef.current;
    const said = proofSaidRef.current;
    const note = proofNoteRef.current;
    const path = proofPathRef.current;
    const dot = proofDotRef.current;
    if (!stage || !flag || !said || !note || !path || !dot) return;

    const s = stage.getBoundingClientRect();
    const f = flag.getBoundingClientRect();
    const saidRect = said.getBoundingClientRect();
    const n = note.getBoundingClientRect();
    const x1 = f.left - s.left + Math.min(f.width * 0.36, 120);
    const y1 = f.bottom - s.top + 4;
    const yb = saidRect.bottom - s.top + 18;
    const x2 = n.left - s.left - 4;
    const y2 = n.top - s.top + 28;
    const xm = saidRect.right - s.left + (n.left - saidRect.right) * 0.52;
    const r = 14;
    const pts: [number, number][] = [
      [x1, y1],
      [x1, yb],
      [xm, yb],
      [xm, y2],
      [x2, y2],
    ];
    let d = `M${pts[0][0]},${pts[0][1]}`;
    for (let i = 1; i < pts.length - 1; i++) {
      const [px, py] = pts[i - 1];
      const [x, y] = pts[i];
      const [nx, ny] = pts[i + 1];
      const a = Math.min(r, Math.hypot(x - px, y - py) / 2);
      const b = Math.min(r, Math.hypot(nx - x, ny - y) / 2);
      d += ` L${x - Math.sign(x - px) * a},${y - Math.sign(y - py) * a} Q${x},${y} ${
        x + Math.sign(nx - x) * b
      },${y + Math.sign(ny - y) * b}`;
    }
    d += ` L${pts[pts.length - 1][0]},${pts[pts.length - 1][1]}`;
    dot.setAttribute("cx", String(x1));
    dot.setAttribute("cy", String(y1));
    path.setAttribute("d", d);
    const len = path.getTotalLength();
    leaderLenRef.current = len;
    const p = parseFloat(path.dataset.p || "0") || 0;
    path.style.strokeDasharray = String(len);
    path.style.strokeDashoffset = String(len * (1 - p));
  };

  const setLeader = (p: number) => {
    const path = proofPathRef.current;
    const dot = proofDotRef.current;
    if (!path || !dot) return;
    path.dataset.p = String(p);
    path.style.strokeDashoffset = String(leaderLenRef.current * (1 - p));
    dot.setAttribute("opacity", p > 0.02 ? "1" : "0");
  };

  useEffect(() => {
    drawLeader();
    const onResize = () => drawLeader();
    window.addEventListener("resize", onResize);
    if (document.fonts) {
      document.fonts.ready.then(() => drawLeader());
    }
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".lx-fill-word",
          { opacity: 0.16 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.045,
            scrollTrigger: { trigger: "#lxPremise", start: "top 80%", end: "bottom 46%", scrub: 0.45 },
          }
        );

        drawLeader();
        setLeader(0);
        if (proofFlagRef.current) gsap.set(proofFlagRef.current, { "--p": 0 });
        if (proofNoteRef.current && proofRuleRef.current) {
          gsap.set([proofNoteRef.current, proofRuleRef.current], { opacity: 0, y: 14 });
        }

        const proxy = { v: 0 };
        const proofTl = gsap.timeline({
          paused: true,
          scrollTrigger: {
            trigger: proofBandRef.current,
            start: "top 72%",
            once: true,
            onEnter: () => {
              drawLeader();
              proofTl.play();
            },
          },
        });

        proofTl
          .to(proofFlagRef.current, { "--p": 1, duration: 0.7, ease: "power2.out" })
          .add(() => proofBandRef.current?.classList.add("is-focus"), 0.28)
          .to(
            proxy,
            {
              v: 1,
              duration: 0.65,
              ease: "power2.inOut",
              onUpdate: () => setLeader(proxy.v),
            },
            0.35
          )
          .to(proofNoteRef.current, { opacity: 1, y: 0, duration: 0.65, ease: "expo.out" }, 0.72)
          .to(proofRuleRef.current, { opacity: 1, y: 0, duration: 0.75, ease: "expo.out" }, 0.92);
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        proofBandRef.current?.classList.add("is-focus");
        drawLeader();
        setLeader(1);
      });
    },
    { scope: root }
  );

  return (
    <div ref={root}>
      {/* Scroll-Scrubbed Word-by-Word Premise */}
      <section className="lx-section lx-premise" aria-label="Premise">
        <div className="lx-cols" aria-hidden="true" />
        <div className="lx-wrap lx-split">
          <div className="lx-split-side" aria-hidden="true" />
          <p className="lx-statement lx-split-main lx-fill" id="lxPremise">
            {premiseWords.map((word, idx) => (
              <span key={`${word}-${idx}`} className="lx-fill-word">
                {word}{" "}
              </span>
            ))}
          </p>
        </div>
      </section>

      {/* Live Self-Animating Pinpoint Statutory Proof (Order 13 Rule 1, Lagos 2019) */}
      <section ref={proofBandRef} className="lx-proof-band" id="proofBand" aria-label="Live statutory audit example">
        <div className="lx-cols" aria-hidden="true" />
        <div ref={proofStageRef} className="lx-wrap lx-proof-grid" id="proofStage">
          <svg className="lx-leader-svg" id="proofSvg" aria-hidden="true">
            <circle ref={proofDotRef} cx="0" cy="0" r="3.5" opacity="0" />
            <path ref={proofPathRef} d="" />
          </svg>
          <p className="lx-proof-src">
            <b>{premiseCopy.proofSourceTitle}</b>
            {premiseCopy.proofSourceText}
          </p>
          <p ref={proofSaidRef} className="lx-proof-said">
            <span className="rest">{premiseCopy.proofBefore}</span>
            <span ref={proofFlagRef} className="flag" id="proofFlag">
              {premiseCopy.proofFlag}
            </span>
            <span className="rest">{premiseCopy.proofAfter}</span>
          </p>
          <aside ref={proofNoteRef} className="lx-proof-note" id="proofNote" aria-label="Lexa correction">
            <b>{premiseCopy.proofNoteTitle}</b>
            <p>{premiseCopy.proofNoteBody}</p>
            <cite>{premiseCopy.proofNoteCite}</cite>
          </aside>
          <div ref={proofRuleRef} className="lx-proof-rule" id="proofRule">
            <span>{premiseCopy.proofRuleLabel}</span>
            <blockquote>
              Where a Claimant believes that there is no defence to his claim, he may file with his Originating
              Process, the Statement of Claim, a list and copies of documents to be relied upon, a list and the
              depositions of his witnesses and <mark>an application for summary judgment</mark> supported by an
              affidavit stating the grounds for his belief, and <mark>a written brief</mark> in respect of same.
            </blockquote>
          </div>
        </div>
      </section>
    </div>
  );
}
