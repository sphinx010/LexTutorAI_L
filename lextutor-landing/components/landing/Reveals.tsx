"use client";

import { useEffect } from "react";
import { onceSeen } from "./seen";

// Marks what has come into view; the movement itself is in landing.css ("Pre-Paint Motion States") and leaves nothing
// behind once it ends. If this never runs, the page shows everything (the boot script in app/layout.tsx).
export default function Reveals() {
  useEffect(() => {
    document.documentElement.dataset.lxLive = "";
    const mark = (margin: string) => (el: HTMLElement) => onceSeen(el, () => (el.dataset.in = ""), margin);
    const stops = [
      ...Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"), mark("0px 0px -8% 0px")),
      ...Array.from(document.querySelectorAll<HTMLElement>("[data-seen]"), mark("0px")),
    ];
    return () => stops.forEach((stop) => stop());
  }, []);

  return null;
}
