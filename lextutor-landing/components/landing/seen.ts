// What plays on this page plays while it is on screen, and nothing else runs (founder, 2026-12-17: "more stable").
// An element that is not drawn (the demos a phone leaves out) never comes into view, so its demo never starts.

/** Calls `on` each time `el` comes into view and `off` each time it leaves. Returns the way to stop watching. */
export function whileSeen(el: Element | null, on: () => void, off: () => void = () => {}, margin = "0px 0px -22% 0px") {
  if (!el) return () => {};
  let seen = false;
  const io = new IntersectionObserver(
    (entries) => {
      const now = entries[entries.length - 1].isIntersecting;
      if (now === seen) return;
      seen = now;
      if (now) on();
      else off();
    },
    { rootMargin: margin }
  );
  io.observe(el);
  return () => {
    io.disconnect();
    if (seen) off();
  };
}

/** Calls `on` the first time `el` comes into view. */
export function onceSeen(el: Element | null, on: () => void, margin = "0px 0px -22% 0px") {
  const stop = whileSeen(
    el,
    () => {
      on();
      queueMicrotask(() => stop());
    },
    undefined,
    margin
  );
  return stop;
}
