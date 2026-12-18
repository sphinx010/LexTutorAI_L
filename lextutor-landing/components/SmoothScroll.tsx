"use client";

import { useEffect } from "react";
import Lenis from "@studio-freight/lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { carryPage } from "./landing/page-scroll";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // A wheel is smoothed. A finger already moves the page itself, so a phone is left to its own scrolling.
    const lenis = !window.matchMedia("(hover: hover) and (pointer: fine)").matches ? null : new Lenis({
      lerp: 0.1,
      wheelMultiplier: 0.92,
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
    });

    const onLenisScroll = () => ScrollTrigger.update();
    lenis?.on("scroll", onLenisScroll);
    const handBack = lenis
      ? carryPage((top, how) =>
          lenis.scrollTo(top, how?.duration ? { duration: how.duration, lock: true, onComplete: how.done } : {})
        )
      : undefined;

    const update = (time: number) => {
      lenis?.raf(time * 1000);
    };
    if (lenis) {
      gsap.ticker.add(update);
      gsap.ticker.lagSmoothing(0);
    }

    const onAnchorClick = (e: MouseEvent) => {
      // A link to a place on this page, written "#install" or "/#install"; on any other page it is an ordinary link.
      const target = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href*="#"]');
      if (!target || target.origin !== window.location.origin || target.pathname !== window.location.pathname) return;
      const id = target.hash;
      if (id.length <= 1) return;
      const dest = document.querySelector<HTMLElement>(id);
      if (!dest) return;
      e.preventDefault();
      const offset = id === "#top" ? 0 : -24;
      if (lenis) lenis.scrollTo(dest, { offset });
      else window.scrollTo({ top: id === "#top" ? 0 : dest.getBoundingClientRect().top + window.scrollY + offset, behavior: "smooth" });
    };

    document.addEventListener("click", onAnchorClick);

    return () => {
      document.removeEventListener("click", onAnchorClick);
      gsap.ticker.remove(update);
      handBack?.();
      lenis?.off("scroll", onLenisScroll);
      lenis?.destroy();
    };
  }, []);

  return null;
}
