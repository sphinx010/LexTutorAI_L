"use client";

import { useEffect, useRef } from "react";

// The stone room behind the hero, the install section and the correction: its light, the stone, the torch and the grain
// are one still picture behind the words. The words are never part of it, so nothing here can take them off the screen.
export default function Room() {
  const torch = useRef<HTMLDivElement>(null);

  // The torch follows a mouse, and rests when the mouse does.
  useEffect(() => {
    const el = torch.current;
    if (!el || !window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    let [x, y, tx, ty] = [0.64, 0.3, 0.64, 0.3];
    let frame = 0;
    const step = () => {
      x += (tx - x) * 0.05;
      y += (ty - y) * 0.05;
      el.style.setProperty("--x", `${(x * 100).toFixed(2)}%`);
      el.style.setProperty("--y", `${(y * 100).toFixed(2)}%`);
      frame = Math.abs(tx - x) + Math.abs(ty - y) > 0.002 ? requestAnimationFrame(step) : 0;
    };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || !r.width) return;
      tx = (e.clientX - r.left) / r.width;
      ty = (e.clientY - r.top) / r.height;
      if (!frame) frame = requestAnimationFrame(step);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="lx-grain lx-room" aria-hidden="true">
      <div className="lx-cols" />
      <div className="lx-hero-art" />
      <div ref={torch} className="lx-hero-torch" />
    </div>
  );
}
