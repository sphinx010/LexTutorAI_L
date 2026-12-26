import { scrollPage, smoothed } from "./page-scroll";

// With a mouse, a held section is a few stops: going down, a turn of the wheel moves one stop. The screen stands still
// while the page moves under it, so the stop answers at the turn itself (`go`), never when the page has caught up; anything
// later feels like lag (founder, 26 December 2026). A stop has its time however hard the wheel is spun, and a fresh turn made
// meanwhile is kept, not lost. Going up, by the scroll bar, by a key or by a link, the page moves as it always does.
// (The courses hold their five cards in their own way, in courses-motion.ts.)

const GLIDE = 0.5; // seconds the page takes to the next stop, unseen
const PAUSE = 150; // a wheel quiet for this long (ms) has been let go: the next is a fresh turn

type Stops = {
  count: number;
  /** Where the page is, in stops: 0 at the first. */
  where(): number;
  topOf(i: number): number;
  /** The visitor has asked for this stop. */
  go(i: number): void;
  /** How long a stop has, from the turn that asked for it (ms). */
  time(i: number): number;
  /** The page is not held any more. */
  free(): boolean;
  signal: AbortSignal;
};

export function wheelStops({ count, where, topOf, go, time, free, signal }: Stops) {
  const last = count - 1;
  const quiet = { signal, passive: true };
  let gliding = false, readyAt = 0, wheeled = -1e9, glideEnd = 0, lastTurn = -1e9, hardest = 0, was = where(), at = -1, kept = 0;

  function glide(i: number) {
    gliding = true;
    at = i;
    readyAt = performance.now() + time(i);
    clearTimeout(kept);
    kept = 0;
    const end = () => {
      gliding = false;
      clearTimeout(glideEnd);
    };
    clearTimeout(glideEnd);
    glideEnd = window.setTimeout(end, GLIDE * 1000 + 300); // in case the glide is cut short and never says so
    scrollPage(topOf(i), { duration: GLIDE, done: end });
    go(i);
  }
  const next = () => {
    const p = where(), near = Math.max(0, Math.min(last, Math.round(p)));
    return p - near < -0.02 ? near : near + 1;
  };

  // The smoothed scroll still gliding from a turn of the wheel stops at the first stop it reaches.
  window.addEventListener("scroll", () => {
    const p = where();
    if (p > was && smoothed() && !gliding && !free() && performance.now() - wheeled < 1200) {
      const k = Math.ceil(was + 0.03); // the page rests a hair short of a stop: that is at it, not before it
      if (k >= 0 && k <= last && p >= k) glide(k);
    }
    was = p;
  }, quiet);

  // A press, a click or a key moves the page another way: never caught.
  const unwheel = () => {
    wheeled = -1e9;
    clearTimeout(kept);
    kept = 0;
  };
  for (const kind of ["pointerdown", "click", "keydown"]) window.addEventListener(kind, unwheel, { ...quiet, capture: true });
  signal.addEventListener("abort", unwheel);

  window.addEventListener("wheel", (e) => {
    if (e.deltaY < 0) unwheel();
    if (e.ctrlKey || e.deltaY <= 0) return; // a pinch zooms
    wheeled = performance.now();
    if (!smoothed() || free()) return;
    const p = where();
    if (!(p > -0.5 && p < last + 0.02)) return;
    // A trackpad goes on sending a fading tail after the fingers lift: that is not a new turn. (Firefox counts in lines and pages.)
    const turned = e.timeStamp || wheeled, fresh = turned - lastTurn > PAUSE;
    const size = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1);
    if (fresh) hardest = 0;
    lastTurn = turned;
    hardest = Math.max(hardest, size);
    const left = Math.max(gliding ? 60 : 0, readyAt - wheeled), meant = size >= 4 && size >= 0.9 * hardest;
    if (left <= 0 && meant && p >= last - 0.02) return; // the last has had its time: the page goes on
    e.preventDefault();
    e.stopImmediatePropagation(); // the smoothed scroll never sees it
    if (!meant) return;
    if (left <= 0) glide(Math.min(last, next()));
    else if (fresh && !kept && at < last) kept = window.setTimeout(() => {
      kept = 0;
      if (!free() && where() > -0.5) glide(Math.min(last, at + 1));
    }, left);
  }, { signal, passive: false, capture: true });
}
