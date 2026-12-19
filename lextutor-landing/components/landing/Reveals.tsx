"use client";

import { useEffect } from "react";
import { onceSeen } from "./seen";

// Marks what has come into view; the movement itself is in landing.css ("Pre-Paint Motion States") and leaves nothing
// behind once it ends. If this never runs, the page shows everything (the boot script in app/layout.tsx).
export default function Reveals() {
  useEffect(() => {
    document.documentElement.dataset.lxLive = "";
    const stops = Array.from(document.querySelectorAll<HTMLElement>("[data-seen]"), (el) =>
      onceSeen(el, () => (el.dataset.in = ""), "0px")
    );
    return () => stops.forEach((stop) => stop());
  }, []);

  return null;
}
