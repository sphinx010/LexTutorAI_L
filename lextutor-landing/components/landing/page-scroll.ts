// How code moves the page. With a mouse the page's scrolling is smoothed (components/SmoothScroll.tsx), and a plain
// window.scrollTo would fight it, so whatever wants to move the page asks here.
/** `duration` (seconds) glides there at a set pace, with the page's own scrolling held meanwhile; `done` follows. */
export type Move = { duration?: number; done?: () => void };
type Mover = (top: number, how?: Move) => void;

const plain: Mover = (top) => window.scrollTo({ top, behavior: "smooth" });
let mover = plain;

export const scrollPage: Mover = (top, how) => mover(top, how);

/** Whether the page's scrolling is smoothed, as it is with a mouse. */
export const smoothed = () => mover !== plain;

/** Hands the page's movement to `by`. Returns the way to hand it back. */
export function carryPage(by: Mover) {
  mover = by;
  return () => {
    if (mover === by) mover = plain;
  };
}
