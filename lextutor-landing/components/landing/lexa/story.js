// A mistake that sounds right becomes a habit, all the way to the hall; the camera turns to Lexa, who finds it in time; and then what
// changes for the student: they stop guessing what went wrong, and they walk into the hall without that mistake.
// The story is the why. How she does it is for the rest of the page.
// A turn of a mouse wheel, or a swipe, is one stop. Its words are on the page from the start (Lexa.tsx). (Founder, 1 January 2027.)
import { lexaStage } from "./stage";
import { onceSeen, whileSeen } from "../seen";
import { wheelStops } from "../wheel-stops";
import { LAST, STEP } from "./stops";

const TIME = [1300, 2500, 1700, 1700, 1400]; // on a computer, how long each has from the turn that asks for it (ms)
const MOVE = 1000; // and how long the camera takes (ms)
/** The habit rolls in by itself once the dark has come: when each day starts (ms) and how long it takes. Each is quicker than the last; then nothing; then the hall. */
const ROLL = [[0, 1], [80, 400], [430, 310], [690, 240], [1560, 260]];

const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ease = (k) => { const x = clamp(k); return x * x * (3 - 2 * x); };
const mix = (a, b, k) => a + (b - a) * k;
/** Each stop stands a moment before the camera moves on. */
const settle = (p) => { const i = Math.floor(clamp(p, 0, LAST)); return Math.min(LAST, i + ease((p - i - 0.14) / 0.72)); };

/** Brings the section to life. Returns the way to put it away. */
export function playStory(root) {
  const $ = (q) => root.querySelector(q), all = (q) => [...root.querySelectorAll(q)];
  const stage = $(".st-stage"), view = $(".st-view"), host = $(".st-her"), dark = $(".st-dark"), groups = all(".st-g"), heads = [$(".st-open"), $(".is-second")];
  const cards = all(".st-card"), days = all(".st-day"), front = $(".st-front"); // days: from the first, at the back, to the hall, in front
  const small = matchMedia("(max-width: 900px)"), calm = matchMedia("(prefers-reduced-motion: reduce)");
  let after = 0; // the look at where the page stands, once the camera has come to rest
  const L = lexaStage(host), off = new AbortController(), { signal } = off;
  let P = 1200, W = 0, H = 0, G = null, f = -1, goal = 0, flat = false, moving = 0, drawn = 0, go = null, askedTill = 0, passed = false, standing = -1, awake = false, mood = "", near = false, gone = false;

  /* ---- where everything stands ---- */
  const depth = (i) => 1 - (small.matches ? 0.05 : 0.074) * i;
  /** A card i places back: smaller by its depth, its top `up` points above the one before it, as the eye sees it. */
  const stand = (card, i, left, top, w, h, k = 1, fold = 0, by = 0) => {
    const s = depth(i), cx = left + w / 2 - W / 2, cy = top + (h * s) / 2 - H / 2;
    card.style.transform = `translate3d(${(cx / s - w / 2).toFixed(2)}px, ${(cy / s - h / 2).toFixed(2)}px, ${(-P * (1 / s - 1) + by).toFixed(2)}px)${fold ? ` rotateX(${fold.toFixed(2)}deg)` : ""}`;
    card.style.opacity = k.toFixed(3);
    card.style.visibility = k > 0.01 ? "" : "hidden";
  };
  function measure() {
    root.classList.remove("is-flat"); root.classList.add("is-live");
    W = stage.clientWidth; H = stage.clientHeight;
    const safe = $(".st-safe").clientHeight, phone = small.matches; // without the phone browser's own bar
    flat = safe < (phone ? 500 : 560);
    root.classList.toggle("is-flat", flat);
    if (flat) { root.style.height = root.style.marginBottom = ""; G = null; return; }
    P = Math.round(W * (phone ? 1.05 : 0.86));
    view.style.perspective = `${P}px`;
    for (const c of cards) c.style.height = "";
    const w = $(".st-r").offsetWidth, left = $(".st-r").offsetLeft;
    for (const c of cards) c.style.width = `${w}px`;
    const bar = document.querySelector(".lx-nav")?.offsetHeight ?? 72, foot = safe - (phone ? 22 : 40);
    // as the page leaves the last stop, the next section rises to its button over the paper left empty
    const done = $(".st-done"), ends = done.offsetTop + done.offsetHeight * (phone ? 1 : 0.5);
    const rise = Math.round(clamp(H - ends - (phone ? 52 : 72), 0, 420));
    root.style.height = `${H + LAST * STEP + rise}px`; root.style.marginBottom = `${-rise}px`;
    /** The hall in front and the days behind it, between `from` and the foot. Those behind show whole lines, or the end of the sentence, and there are as many as there is room for. */
    const lay = (from, rest) => {
      const hall = days.at(-1), behind = days.slice(0, -1).reverse(), deck = hall.parentElement, it = (c) => c.querySelector(".st-it"), label = (c) => { const e = c.querySelector("small"); return e.offsetTop + e.offsetHeight; };
      deck.classList.remove("is-one");
      const h = hall.offsetHeight;
      for (const c of behind) { c.hidden = false; it(c).style.display = "none"; }
      const needs = (c) => { const e = it(c); e.style.display = "block"; const n = Math.round(e.offsetHeight / parseFloat(getComputedStyle(e).lineHeight)); e.style.display = "none"; return n; }, whole = Math.max(...behind.map(needs));
      const line = parseFloat(getComputedStyle(it(behind[0])).lineHeight), gap = phone ? 2 : 6, air = phone ? 7 : 11;
      const up = (who, lines) => behind.reduce((sum, c, i) => [...sum, sum[i] + (who.includes(i + 1) ? Math.round((label(c) + gap + lines * line + air) * depth(i + 1)) : 0)], [0]);
      const [who, lines] = [[[1, 2, 3, 4], whole], [[1, 2, 3, 4], 1], [[1, 3, 4], 1], [[1, 4], 1]].find(([a, n]) => h + up(a, n)[4] <= foot - from) ?? [[1, 4], 1], ups = up(who, lines);
      deck.classList.toggle("is-one", lines === 1);
      behind.forEach((c, i) => { it(c).style.display = ""; it(c).style.webkitLineClamp = String(lines); c.hidden = !who.includes(i + 1); });
      days.forEach((c) => (c.style.height = `${h}px`));
      return { h, ups, top: from + Math.max(0, (foot - from - h - ups[4]) * rest) + ups[4] };
    };
    const head = heads[1].offsetTop + heads[1].offsetHeight, one = heads[0].offsetTop + heads[0].offsetHeight;
    const A = lay(phone ? head + 20 : bar + 30, 0.5);
    const own = front.offsetHeight, alone = phone ? one + 30 + Math.max(0, foot - one - 30 - own) * 0.42 : bar + (safe - bar - own) / 2;
    G = { left, w, A, alone, own };
    if (phone) {
      // under the words at first; above them at the last, so that its button is the foot of the page
      const under = Math.max(...[".st-who", ".st-say"].map((q) => $(q).offsetTop + $(q).offsetHeight)) + 6, unit = Math.min(W / 25, (safe - under) / 31.4), last = Math.min(W / 25, (done.offsetTop - bar - 12) / 30.5), tall = Math.round(Math.max(unit, last) * 32);
      Object.assign(G, { cw: W, tall, near: [unit, 0, H - tall + 4], far: [last, 0, done.offsetTop - 4 - tall] });
    } else {
      const open = H - bar, unit = Math.min((W * 0.55) / 30, open / 27), width = Math.round(W * 0.54), tall = Math.round(unit * 32);
      const cam = (by, mid) => [by, Math.round(W * mid - width / 2), Math.max(bar + 26 + 29.5 * by, H + 6) - tall];
      Object.assign(G, { cw: width, tall, near: cam(unit, 0.275), far: cam(unit * 0.94, 0.26) });
    }
    awake = false;
    const was = f; f = -1; standing = -1; draw(was < 0 ? settle(where()) : was);
  }
  const where = () => -root.getBoundingClientRect().top / STEP;

  /* ---- one picture of it, `to` stops in ---- */
  function draw(to) {
    if (!G || to === f) return;
    f = to;
    if (f > 0.02) root.classList.add("is-written"); // never left unwritten, whatever the browser tells us
    for (const g of groups) {
      const at = +g.dataset.at, d = at === 1 && f < 1 ? 0 : (f - at) * 90, seen = Math.abs(d) < 74;
      g.style.visibility = seen ? "visible" : "hidden";
      if (!seen) continue;
      g.style.transform = Math.abs(d) < 0.02 ? "none" : `translateZ(${P}px) rotateY(${d.toFixed(3)}deg) translateZ(${-P}px)`;
      g.classList.toggle("is-in", Math.abs(d) < 24);
    }
    if (f < 1.7) {
      roll(); pile();
      heads[0].style.opacity = (1 - ease((f - 0.1) / 0.3)).toFixed(3); heads[1].style.opacity = ease((f - 0.5) / 0.35).toFixed(3);
      heads[0].style.transform = `translate3d(0, ${(-40 * ease((f - 0.1) / 0.4)).toFixed(1)}px, 0)`; heads[1].style.transform = `translate3d(0, ${(40 * (1 - ease((f - 0.45) / 0.5))).toFixed(1)}px, 0)`;
    }
    const up = 1 - ease((f - 0.1) / 0.62), edge = f > 1 ? W / 2 + P * Math.tan(((45 - (f - 1) * 90) * Math.PI) / 180) - W : 0, night = up < 0.999 && f < 2 && edge > -W;
    dark.style.visibility = night ? "visible" : "hidden";
    if (night) dark.style.transform = `translate3d(${Math.min(0, edge).toFixed(1)}px, ${(up * H).toFixed(1)}px, 0)`;
    // she is found where she stands, and she stays
    // (until then she waits out of sight to the side, and is drawn only once the camera is about to turn)
    if (near && awake !== f > 0.8) { awake = !awake; if (awake) L.roam(G.cw, G.tall); else L.away(); }
    const aside = Math.min(66, (2 - f) * 90), z = ease((f - 3.1) / 0.8), x = aside > 0 ? Math.tan((aside * Math.PI) / 180) * P * 0.9 : 0, { near: a, far: b } = G;
    if (x !== standing || z) { standing = x; L.cam(mix(a[0], b[0], z), mix(a[1], b[1], z) + x, mix(a[2], b[2], z)); }
    face();
  }
  /* ---- the habit: the same answer, day after day ---- */
  let began = 0, rolling = 0;
  /** It starts when the dark has come, and starts again for a visitor who goes back up. */
  function roll() {
    if (f < 0.3) { began = 0; return; }
    if (f < 0.55 || began) return;
    began = performance.now();
    if (!rolling) rolling = requestAnimationFrame(rolls);
  }
  function rolls() {
    rolling = 0;
    if (!began || !G) return;
    pile();
    if (performance.now() - began < ROLL[4][0] + ROLL[4][1]) { rolling = requestAnimationFrame(rolls); return; }
    if (!calm.matches && f > 0.6 && f < 1.4) view.animate([{ transform: "none" }, { transform: "translateY(13px)", offset: 0.2 }, { transform: "translateY(-4px)", offset: 0.55 }, { transform: "none" }], { duration: 380, easing: "ease-out" }); // and it is felt
  }
  /** Where every day stands just now. */
  function pile() {
    const { A, left, w, alone, own } = G, back = ease((f - 0.08) / 0.55), since = began ? performance.now() - began : -1;
    const top = (i) => A.top - A.ups[i];
    for (const c of days) {
      const k = +c.dataset.k, i = +c.dataset.i;
      if (!k) { stand(c, 4 * back, left, mix(alone, top(4), back), w, A.h, back > 0.02 ? 1 : 0, 0, -1); continue; } // the one just written goes back to be the first
      const q = calm.matches && since >= 0 ? 1 : clamp((since - ROLL[k][0]) / ROLL[k][1]);
      if (k === 4) { const e = q ** 2.6; stand(c, mix(-6.5, 0, e), left, mix(top(0) - H * 0.34, top(0), e), w, A.h, since < 0 ? 0 : clamp(q * 5), mix(30, 0, e), 1); } // the hall falls from where the visitor stands
      else { stand(c, i, left, top(i), w, A.h, since < 0 || !q ? 0 : 1, 104 * (1 - q * q * (1.6 - 0.6 * q))); } // a day turns over the one before it, like a page
    }
    stand(front, 4 * back, left, mix(alone, top(4), back), w, own, 1 - ease((f - 0.12) / 0.3), 0, 0);
  }
  function face() {
    const now = f < 1.3 ? "away" : f < 1.88 ? "turning" : f < 2.5 ? "you" : f < 3.6 ? "teach" : "ready";
    if (now === "turning") { const k = ease((f - 1.3) / 0.58); mood = now; L.aim(k - 1, 0.1 * (1 - k), k < 0.5 ? "rest" : "ease", { px: -0.34 * (1 - k) }); return; }
    if (now === mood) return;
    mood = now;
    if (now === "you" || now === "ready") L.smile(now === "you" ? 0.35 : 0.2); // once as she says who she is, and once as the student walks in
    else L.aim(0, 0, "ease");
  }

  /* ---- how the visitor moves through it ---- */
  function tick(now) {
    moving = 0;
    if (go) { const k = clamp((now - go.at) / MOVE); draw(mix(go.from, go.to, k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2)); if (k >= 1) go = null; else moving = requestAnimationFrame(tick); return; }
    const left = goal - f;
    if (calm.matches || small.matches || Math.abs(left) < 0.0015) { draw(calm.matches ? Math.round(goal) : goal); return; }
    const since = Math.min(300, now - drawn); drawn = now; // by the clock, so a slow computer arrives as soon as a quick one
    draw(f + left * (1 - Math.exp(-since / 75))); moving = requestAnimationFrame(tick);
  }
  const wake = () => { if (!moving) { drawn = performance.now() - 16; moving = requestAnimationFrame(tick); } };
  function scrolled() {
    if (!G) return;
    const p = where();
    passed = passed || p > LAST + 0.1;
    hold(p);
    if (p < -3 || p > LAST + 4) { draw(clamp(Math.round(p), 0, LAST)); return; }
    if (performance.now() < askedTill) return;
    go = null; goal = settle(p); wake();
  }
  // On a phone a swipe comes to rest at the next stop. Only on the way down: a slow drag, or going back up, is never pulled.
  let snapping = false, lastTop = 1e9, away = Boolean(location.hash);
  function hold(p) {
    if (!small.matches || calm.matches) return;
    const on = !away && -p <= lastTop && p > -1.2 && p < LAST - 0.02;
    lastTop = -p;
    if (on !== snapping) { snapping = on; document.documentElement.classList.toggle("st-snap", on); }
  }
  addEventListener("scroll", scrolled, { passive: true, signal });
  addEventListener("touchstart", () => (away = false), { passive: true, signal });
  addEventListener("click", (e) => { if (e.target.closest?.('a[href*="#"]')) { away = true; hold(where()); } }, { capture: true, passive: true, signal });
  wheelStops({
    count: LAST + 1, where,
    topOf: (i) => scrollY + root.getBoundingClientRect().top + i * STEP,
    go: (i) => { askedTill = performance.now() + MOVE + 60; go = { from: f, to: i, at: performance.now() }; if (calm.matches) { go = null; goal = i; } wake(); clearTimeout(after); after = setTimeout(scrolled, MOVE + 90); },
    time: (i) => TIME[i], free: () => !G || passed || small.matches, signal,
  });
  let wide = innerWidth, high = innerHeight;
  addEventListener("resize", () => { if (innerWidth === wide && (small.matches || innerHeight === high)) return; wide = innerWidth; high = innerHeight; measure(); scrolled(); }, { signal });
  document.fonts?.ready.then(() => !gone && measure());

  /* the first answer is written as the visitor comes to it */
  const write = new IntersectionObserver(([e]) => { if (e.isIntersecting) { write.disconnect(); root.classList.add("is-written"); } }, { threshold: 0.35 });
  write.observe(front);

  measure();
  // She is fetched once the page has settled and her section is near; off the screen she is not drawn.
  let fetched = () => {};
  const fetchHer = () => { if (!gone) fetched = onceSeen(root, () => L.warm().then(() => { if (gone) return; mood = ""; measure(); }), "1200px 0px"); };
  if (document.readyState === "complete") setTimeout(fetchHer, 300);
  else addEventListener("load", () => setTimeout(fetchHer, 300), { once: true, signal });
  const onScreen = whileSeen(root, () => { near = true; awake = false; const at = f; f = -1; if (G) draw(at); }, () => { near = false; L.away(); }, "240px 0px");

  return () => {
    gone = true; G = null;
    off.abort(); write.disconnect(); fetched(); onScreen();
    cancelAnimationFrame(moving); cancelAnimationFrame(rolling); clearTimeout(after);
    document.documentElement.classList.remove("st-snap");
    root.classList.remove("is-live", "is-flat", "is-written");
    root.style.height = root.style.marginBottom = "";
    L.end();
  };
}
