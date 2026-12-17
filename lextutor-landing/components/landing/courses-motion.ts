import { courses } from "./content";
import { scrollPage } from "./page-scroll";
import { recordLight } from "./record-light";

// The five courses. Where the whole block fits the screen it stands still (position: sticky) and the page's own scroll
// moves the cards, one course at a time; a swipe or a name scrolls the page to that course, so the page and the cards
// always agree. Where it does not fit, or movement is turned off, the cards are swiped by hand and the page scrolls past.

/** How far the first card waits, and the last card stays, in steps. landing.css gives the run 4.5 steps. */
const LEAD = 0.2;
const TAIL = 0.3;

interface Held {
  go(i: number): void;
  rests(): boolean;
  redraw(): void;
  undo(): void;
}

export function runCourses(section: HTMLElement) {
  const one = <T extends HTMLElement = HTMLElement>(s: string) => section.querySelector<T>(s)!;
  const all = <T extends HTMLElement = HTMLElement>(s: string) => Array.from(section.querySelectorAll<T>(s));
  const wide = window.matchMedia("(min-width: 901px)");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const run = one(".cs-run");
  const host = one(".cs");
  const strip = one(".cs-strip");
  const track = one(".cs-track");
  const line = one(".cs-ind");
  const list = one(".cs-tabs");
  const cards = all(".cs-card");
  const names = all(".cs-tabs button");
  const rooms = all(".cs-amb i");
  const last = cards.length - 1;
  const life = new AbortController();
  const on = { signal: life.signal, passive: true };

  let at = 0;
  let held: Held | null = null;
  let inView = false;
  let tidy = 0;

  // The light reads a course's record once its card has arrived and can be seen, never while a card is on its way.
  const lights = cards.map((card, i) => recordLight(card, courses[i].topics, () => inView && (!held || held.rests())));
  let read = -1;
  let soon = 0;
  let soonFor = -1;
  const unshine = () => {
    clearTimeout(soon);
    soonFor = -1;
    if (read >= 0) lights[read].settle();
  };
  const shine = (wait: number) => {
    if (soonFor === at) return;
    clearTimeout(soon);
    soonFor = at;
    soon = window.setTimeout(() => {
      soonFor = -1;
      if (!inView || read === at) return;
      read = at;
      lights[at].read(0);
    }, wait);
  };

  function mark(i: number, quiet = false) {
    at = i;
    list.style.setProperty("--w-hi", courses[i].hi); // only the names use it; on the section it would restyle everything
    rooms.forEach((n, k) => n.classList.toggle("is-on", k === i));
    names.forEach((n, k) => {
      n.classList.toggle("is-on", k === i);
      n.setAttribute("aria-pressed", String(k === i));
    });
    cards.forEach((n, k) => {
      // While held, an attribute no style looks at, so a card arriving restyles nothing inside it.
      if (held) n.toggleAttribute("data-on", k === i);
      else n.classList.toggle("is-on", k === i);
    });
    if (!held) shine(320);
    clearTimeout(tidy);
    // Once it rests: the cards out of sight go dark again, ready for their next arrival, and out of the Tab key's reach.
    tidy = window.setTimeout(() => {
      cards.forEach((n, k) => {
        if (k !== at) lights[k].clear();
        if (k !== at && read === k) read = -1;
        n.inert = Boolean(held) && k !== at;
      });
    }, 900);
    if (held) return;
    if (quiet) line.style.transition = "none";
    line.style.transform = wide.matches ? `translateY(${i * 100}%)` : `translateX(${names[i].offsetLeft}px) scaleX(${names[i].offsetWidth / 100})`;
    if (quiet) {
      void line.offsetWidth;
      line.style.transition = "";
    }
  }

  const step = () => cards[1].offsetLeft - cards[0].offsetLeft;
  const swiped = () => Math.max(0, Math.min(last, Math.round(strip.scrollLeft / step())));
  function go(i: number) {
    if (held) held.go(i);
    else if (wide.matches) mark(i);
    else strip.scrollTo({ left: i * step(), behavior: reduced.matches ? "auto" : "smooth" });
  }

  /** The screen's height with a phone's address bar showing: the bar coming and going never changes it. */
  function screenHeight() {
    const probe = document.createElement("div");
    probe.style.cssText = "position:absolute;visibility:hidden;height:100svh";
    document.body.append(probe);
    const h = probe.offsetHeight;
    probe.remove();
    return h;
  }

  function hold(): Held | null {
    section.classList.add("is-hold");
    if (reduced.matches || !CSS.supports("height", "1svh")) {
      section.classList.remove("is-hold");
      return null;
    }
    const bar = document.querySelector<HTMLElement>(".lx-nav")?.offsetHeight ?? 0;
    strip.scrollLeft = 0;
    const tall = host.offsetHeight;
    if (tall + bar + 14 > screenHeight()) {
      section.classList.remove("is-hold");
      return null;
    }
    run.style.setProperty("--tall", `${tall}px`);
    run.style.setProperty("--bar", `${bar}px`);
    cards.forEach((n) => n.classList.remove("is-on"));

    const big = wide.matches;
    const stepW = cards[1].getBoundingClientRect().left - cards[0].getBoundingClientRect().left;
    const pad = big ? 0 : parseFloat(getComputedStyle(track).paddingLeft);
    const far = big ? last * stepW : cards[last].getBoundingClientRect().right - strip.getBoundingClientRect().left + pad - strip.clientWidth;
    const left = cards.map((_, i) => Math.min(i * stepW, far));
    const nameLeft = names.map((n) => n.offsetLeft);
    const nameWide = names.map((n) => n.offsetWidth);
    const rest = parseFloat(getComputedStyle(host).top);
    const stepH = (run.offsetHeight - tall) / (last + LEAD + TAIL);
    const clamp = (n: number) => Math.max(0, Math.min(last, n));
    const between = (of: number[], n: number) => {
      const i = Math.min(last - 1, Math.max(0, Math.floor(n)));
      return of[i] + (of[i + 1] - of[i]) * (n - i);
    };
    const where = () => (rest - run.getBoundingClientRect().top) / stepH - LEAD;

    const ended = new AbortController();
    const until = { signal: ended.signal, passive: true };
    let x = 0;
    let raf = 0;
    let then = 0;
    let moved = -1e9;
    let goal: number | null = null;
    let pull = 0;
    let finger: { id: number; x: number; at: number; moved: boolean } | null = null;
    let dragged = false;

    function paint() {
      track.style.transform = `translate3d(${-between(left, x)}px,0,0)`;
      line.style.transform = big ? `translateY(${x * 100}%)` : `translateX(${between(nameLeft, x)}px) scaleX(${between(nameWide, x) / 100})`;
      const near = clamp(Math.round(x));
      if (near !== at) mark(near);
      if (Math.abs(x - near) < 0.015) shine(90);
      else unshine();
    }
    function tick(now: number) {
      const p = clamp(where());
      const i = Math.floor(p);
      const f = Math.max(0, Math.min(1, (p - i - 0.22) / 0.56));
      const follow = i + f * f * (3 - 2 * f); // a card dwells, then slides
      const idle = now - moved > 130;
      if (goal !== null && (Math.abs(p - goal) < 0.12 || idle)) goal = null;
      let want = goal ?? (idle && !finger ? Math.round(follow) : follow);
      if (pull) want = clamp(want - (pull / stepW) * 0.9);
      const dt = Math.min(48, now - (then || now - 16));
      then = now;
      x += (want - x) * (1 - Math.exp(-dt / 75));
      if (Math.abs(want - x) < 0.0008) x = want;
      paint();
      raf = idle && x === want && !pull ? 0 : requestAnimationFrame(tick);
      if (!raf) then = 0;
    }
    const wake = () => {
      raf = raf || requestAnimationFrame(tick);
    };
    window.addEventListener(
      "scroll",
      () => {
        const r = run.getBoundingClientRect();
        if (r.bottom < -200 || r.top > window.innerHeight + 200) return;
        moved = performance.now();
        wake();
      },
      until
    );
    const send = (i: number) => {
      goal = clamp(i);
      moved = performance.now();
      wake();
      scrollPage(window.scrollY + run.getBoundingClientRect().top - rest + (goal + LEAD) * stepH);
    };

    // A sideways swipe, by finger or mouse: the page keeps the up and down (touch-action: pan-y).
    if (!big) {
      strip.addEventListener("pointerdown", (e) => (finger = { id: e.pointerId, x: e.clientX, at, moved: false }), until);
      window.addEventListener(
        "pointermove",
        (e) => {
          if (!finger || e.pointerId !== finger.id) return;
          const d = e.clientX - finger.x;
          if (Math.abs(d) > 6) finger.moved = true;
          if (!finger.moved) return;
          pull = d;
          wake();
        },
        until
      );
      const end = (e: PointerEvent) => {
        if (!finger || e.pointerId !== finger.id) return;
        const was = finger;
        const d = e.clientX - was.x;
        finger = null;
        pull = 0;
        if (e.type === "pointerup" && was.moved && Math.abs(d) > 40) send(was.at - Math.sign(d));
        else wake();
        dragged = was.moved;
        window.setTimeout(() => (dragged = false), 60);
      };
      window.addEventListener("pointerup", end, until);
      window.addEventListener("pointercancel", end, until);
      strip.addEventListener(
        "click",
        (e) => {
          if (dragged) {
            e.stopPropagation();
            return;
          }
          const r = cards[at].getBoundingClientRect();
          if (e.clientX > r.right) send(at + 1);
          else if (e.clientX < r.left) send(at - 1);
        },
        { signal: ended.signal }
      );
      strip.addEventListener("dragstart", (e) => e.preventDefault(), { signal: ended.signal });
    }

    return {
      go: send,
      rests: () => Math.abs(x - Math.round(x)) < 0.015,
      redraw() {
        x = clamp(Math.round(where()));
        paint();
      },
      undo() {
        ended.abort();
        cancelAnimationFrame(raf);
        track.style.transform = "";
        cards.forEach((n) => {
          n.removeAttribute("data-on");
          n.inert = false;
        });
      },
    };
  }

  const sizes = () => [host.offsetWidth, host.offsetHeight, screenHeight(), ...names.map((n) => n.offsetWidth)].join();
  let was = "";
  function arrange() {
    held?.undo();
    unshine();
    lights.forEach((light) => light.clear());
    read = -1;
    held = null;
    held = hold();
    mark(held || wide.matches ? at : swiped(), true);
    held?.redraw();
    was = sizes();
  }
  // A font that arrives late, a turned phone or a resized window changes the sizes: what was measured is measured again.
  let due = 0;
  const check = () => {
    due =
      due ||
      requestAnimationFrame(() => {
        due = 0;
        if (sizes() !== was) arrange();
      });
  };
  arrange();
  const watch = new ResizeObserver(check);
  [host, ...names].forEach((n) => watch.observe(n));
  window.addEventListener("resize", check, on);
  reduced.addEventListener("change", arrange, on);

  const eye = new IntersectionObserver(
    (entries) => {
      inView = entries[entries.length - 1].isIntersecting;
      if (inView) shine(260);
    },
    { threshold: 0.35 }
  );
  eye.observe(host);

  let sliding = 0;
  strip.addEventListener(
    "scroll",
    () => {
      if (held || wide.matches || sliding) return;
      sliding = requestAnimationFrame(() => {
        sliding = 0;
        if (!held && swiped() !== at) mark(swiped());
      });
    },
    on
  );
  host.addEventListener(
    "click",
    (e) => {
      const from = e.target as HTMLElement;
      const topic = from.closest<HTMLElement>("[data-t]");
      const name = from.closest<HTMLElement>("[data-i]");
      if (topic) {
        const i = cards.indexOf(topic.closest<HTMLElement>(".cs-card")!);
        if (i !== at) {
          go(i);
          return;
        }
        clearTimeout(soon);
        soonFor = -1;
        read = at;
        lights[at].read(Number(topic.dataset.t), 950);
      } else if (name) go(Number(name.dataset.i));
    },
    { signal: life.signal }
  );

  return () => {
    life.abort();
    watch.disconnect();
    eye.disconnect();
    [due, sliding].forEach((r) => cancelAnimationFrame(r));
    [tidy, soon].forEach((t) => clearTimeout(t));
    held?.undo();
    lights.forEach((light) => light.stop());
  };
}
