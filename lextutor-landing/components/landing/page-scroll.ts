// How code moves the page. With a mouse the page's scrolling is smoothed (components/SmoothScroll.tsx), and a plain
// window.scrollTo would fight it, so whatever wants to move the page asks here.
type Mover = (top: number) => void;

const plain: Mover = (top) => window.scrollTo({ top, behavior: "smooth" });
let mover = plain;

export const scrollPage: Mover = (top) => mover(top);

/** Hands the page's movement to `by`. Returns the way to hand it back. */
export function carryPage(by: Mover) {
  mover = by;
  return () => {
    if (mover === by) mover = plain;
  };
}
