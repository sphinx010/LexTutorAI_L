// How Lexa's section plays. On a computer she reads the answer once, when it comes into view: word by word, a note as she
// finds each point, the level, then the second try. On a phone the visitor's scrolling is her reading, forwards and back:
// nothing is timed there and nothing holds the page. With reduced motion the finished answer simply stands.
// Every word she says of the answer is hers: two live reviews of these two answers on 26 December 2026 (content.ts, lexaCopy).

import { lexaStage } from "./stage";
import { onceSeen, whileSeen } from "../seen";

const STEP = 13; // points of scrolling to a step
const IN = 20; // steps she stands large
const BACK = 24; // steps of her drawing back

const sleep = (ms) => new Promise((done) => setTimeout(done, ms));
const mix = (a, b, k) => a + (b - a) * k;
const ease = (k) => {
  const x = Math.max(0, Math.min(1, k));
  return x * x * (3 - 2 * x);
};

/** Brings the section to life. Returns the way to put it away. */
export function playLexa(root, copy) {
  const $ = (q) => root.querySelector(q);
  const all = (q) => [...root.querySelectorAll(q)];
  const host = $(".lxi-her"), wrap = $(".lx-wrap"), side = $(".lxi-side"), head = $(".lxi-head"), slot = $(".lxi-slot"), says = $(".lxi-says"), sheet = $(".lxi-sheet"), inner = $(".lxi-in"), answer = $(".lxi-a");
  const small = window.matchMedia("(max-width: 900px)"), calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  const L = lexaStage(host);
  const words = all(".lxi-a .w"), first = words.filter((w) => !w.closest(".lxi-more")), more = words.filter((w) => w.closest(".lxi-more"));
  const { levels, notes, again, says: SAY } = copy;
  let run = 0, second = false, done = false, seen = false, gone = false;

  /* ---- what stands on the sheet and in her bubble ---- */
  const wake = (e) => {
    e.classList.remove("is-new");
    void e.offsetWidth;
    e.classList.add("is-new");
  };
  function tell(b, t, still) {
    const line = /[.]$/.test(b), ask = b === SAY.end[0];
    says.classList.toggle("is-line", line);
    says.classList.toggle("is-ask", ask);
    for (const [q, text] of [["b", b], ["p", t]]) {
      const e = says.querySelector(q);
      e.textContent = text;
      e.hidden = !text;
      if (!still) wake(e);
    }
  }
  const lit = (n) => all(".lxi-n, .lxi-m").forEach((e) => e.classList.toggle("on", e.dataset.n === String(n)));
  function note(n) {
    const x = second && n === 2 ? again : notes[n - 1];
    lit(n);
    tell(x.kind, x.text);
  }
  function level(n) {
    $(".lxi-ready").classList.toggle("is-on", n >= 0);
    if (n >= 0) $(".lxi-ready b").textContent = levels[n];
    all(".lxi-ready li").forEach((e, i) => e.classList.toggle("on", i <= n));
  }
  /** Stands on one of the two tries, whole: its words and its level. */
  function stand(two) {
    second = two;
    lit(0);
    root.classList.toggle("is-second", two);
    root.classList.add("is-done");
    words.forEach((e) => e.classList.add("read"));
    all(".lxi-m, .lxi-n").forEach((e) => e.classList.add("found"));
    all("[data-try]").forEach((b) => b.setAttribute("aria-pressed", String((b.dataset.try === "2") === two)));
    level(two ? copy.second : copy.first);
  }

  /* ---- where she looks ---- */
  const you = (face, how) => L.aim(0, 0, face, how);
  const doubt = () => you("brow", { py: -0.035, tilt: 0.05 });
  function at(el, face) {
    const r = el.getBoundingClientRect(), a = answer.getBoundingClientRect();
    const x = (r.left + r.width / 2 - a.left) / a.width, y = (r.top + r.height / 2 - a.top) / a.height;
    if (small.matches) L.aim(-0.1 + x * 0.95, 0.55 + y * 0.4, face);
    else L.aim(0.36 + x * 0.6, 0.22 + y * 0.36, face);
  }

  /* ---- told once, by itself ---- */
  /** Room for the second try from the start, so nothing below moves. */
  function room() {
    const had = root.classList.contains("is-second");
    answer.style.minHeight = "";
    root.classList.add("is-second");
    answer.style.minHeight = `${answer.offsetHeight}px`;
    root.classList.toggle("is-second", had);
  }
  function place() {
    room();
    const W = root.clientWidth, H = root.clientHeight, edge = Math.max(0, (W - 1440) / 2);
    if (small.matches) L.stand(0, slot.offsetTop + slot.offsetHeight + 56, 1.2);
    else {
      const k = Math.max(3.6, Math.min(5.1, (W / 1440) * 5.1));
      L.stand(Math.round(edge + Math.min(W, 1440) * 0.253 - L.wide(k) / 2), H + 8, k);
    }
  }
  function end() {
    done = true;
    stand(true);
    $('.lxi-m[data-n="2"]').classList.add("on");
    tell(...SAY.end);
    you("fond", { warm: 1 });
    setTimeout(() => done && you("ease", { warm: 1 }), 3800);
  }
  async function read() {
    const me = ++run, on = () => me === run && !gone;
    if (calm.matches) return end();
    L.greet();
    await sleep(1900);
    if (!on()) return;
    at(first[0], "notice");
    await sleep(500);
    for (const [i, el] of first.entries()) {
      if (!on()) return;
      el.classList.add("read");
      at(el, "write");
      await sleep(34 + el.textContent.length * 11);
      const m = el.closest(".lxi-m");
      if (!m || first[i + 1]?.closest(".lxi-m") === m) continue;
      const n = Number(m.dataset.n);
      m.classList.add("found");
      await sleep(260);
      if (!on()) return;
      $(`.lxi-n[data-n="${n}"]`).classList.add("found");
      note(n);
      if (n === 2) doubt();
      else at(m, "pleased");
      await sleep(n === 2 ? 5200 : 3600);
    }
    if (!on()) return;
    lit(0);
    level(copy.first);
    tell(...SAY.first);
    you("soft", { warm: 1 });
    await sleep(2600);
    if (!on()) return;
    root.classList.add("is-second");
    second = true;
    for (const el of more) {
      if (!on()) return;
      el.classList.add("read");
      at(el, "write");
      await sleep(60 + el.textContent.length * 15);
    }
    await sleep(350);
    if (!on()) return;
    note(2);
    level(copy.second);
    at(more.at(-1), "pleased");
    await sleep(3400);
    if (on()) end();
  }

  /* ---- a phone: the visitor's scrolling is her reading ---- */
  let G = null, tape = [], shownAt = -1, was = "", asked = 0;
  /** One entry to a step: how many words are read, which note stands, which try. */
  function script() {
    tape = [];
    let read = 0;
    const hold = (k, e) => { for (let i = 0; i < k; i++) tape.push(e); };
    hold(6, { read: 0, say: "open" });
    first.forEach((w, i) => {
      read++;
      tape.push({ read, w, say: tape.at(-1).say, found: tape.at(-1).found || 0 });
      const m = w.closest(".lxi-m");
      if (!m || first[i + 1]?.closest(".lxi-m") === m) return;
      const n = Number(m.dataset.n);
      hold(n === 2 ? 20 : 14, { read, say: `n${n}`, found: n, m });
    });
    hold(13, { read, say: "first", found: 2 });
    more.forEach((w, i) => tape.push({ read, more: i + 1, w, say: "first", found: 2, two: true }));
    hold(12, { read, more: more.length, say: "a2", found: 2, two: true, m: $('.lxi-m[data-n="2"]') });
    hold(16, { read, more: more.length, say: "end", found: 2, two: true });
  }
  function plain(length = "") {
    if (!G && !root.classList.contains("is-scroll")) return;
    G = null;
    root.classList.remove("is-scroll");
    for (const e of [sheet, head, slot, inner]) e.style.cssText = "";
    root.style.height = length;
    says.setAttribute("aria-live", "polite");
    root.insertBefore(host, wrap);
  }
  function measure() {
    plain(root.style.height); // measured again, it keeps its length: the page under it never moves
    root.classList.add("is-scroll");
    room();
    script();
    const W = wrap.clientWidth, H = side.clientHeight, whole = wrap.clientHeight; // whole: with the browser's own bar put away
    const spare = H - 26 - sheet.offsetTop - sheet.offsetHeight;
    if (spare > 0) { // a tall screen: more room for her
      const by = Math.min(74, spare);
      slot.style.height = `${slot.offsetHeight + by}px`;
      sheet.style.top = `${sheet.offsetTop + by}px`;
    }
    const big = Math.max(1, slot.offsetHeight / 218), space = H - sheet.offsetTop - 10, over = Math.max(0, sheet.offsetHeight - space);
    if (over > 150 || space < 230) return false; // too short a screen to stand it in
    if (over) sheet.style.height = `${space}px`; // the sheet feeds up as she reads down it
    root.style.height = `${whole + Math.round((IN + BACK + tape.length) * STEP)}px`;
    wrap.append(host);
    says.setAttribute("aria-live", "off"); // the words turn with the thumb: they are read where they stand, not called out
    const unit = Math.min(W / 25, (H - head.offsetTop - head.offsetHeight + 4) / 31.4), tall = Math.round(unit * 32);
    G = {
      W, H, over, tall,
      near: [unit, 0, whole - tall + 4],
      far: [(W < 345 ? 5.2 : 6.2) * Math.min(1.19, big), (W < 345 ? 66 : 86) - W / 2, slot.offsetTop + slot.offsetHeight + 46 * big - tall],
      n1: tape.findIndex((e) => e.say === "n1"),
      n2: tape.findIndex((e) => e.say === "n2"),
    };
    shownAt = -1;
    was = "";
    L.roam(W, tall);
    scroll();
    return true;
  }
  function scroll() {
    asked = 0;
    if (!G) return;
    const top = root.getBoundingClientRect().top, q = -top / STEP, come = 1 - top / G.H, z = ease((q - IN) / BACK), { near, far } = G;
    if (come < -0.2 || top < -root.offsetHeight - 200) return;
    const near0 = near[0] * mix(0.86, 1, ease((come - 0.2) / 0.8));
    L.cam(mix(near0, far[0], z), mix(near[1], far[1], z), mix(near[2], far[2], z));
    head.style.opacity = String(1 - ease(z * 2.8));
    head.style.transform = `translate3d(0, ${-54 * z}px, 0)`;
    sheet.style.transform = `translate3d(0, ${(1 - z) * (wrap.clientHeight - sheet.offsetTop + 10)}px, 0)`;
    slot.style.opacity = String(ease((z - 0.72) / 0.28));
    if (G.over) inner.style.transform = `translate3d(0, ${-G.over * ease((q - IN - BACK - G.n1) / (G.n2 - G.n1))}px, 0)`;
    if (q < IN + BACK) {
      state(tape[0], 0);
      const now = come < 0.62 ? "away" : q < IN * 0.55 ? "turn" : q < IN ? "you" : "down";
      if (now === was) return;
      was = now;
      if (now === "away") L.aim(-0.95, 0.12, "rest");
      else if (now === "turn") L.greet();
      else if (now === "you") you("ease", { warm: 1 });
      else L.aim(0.12, 0.8, "notice");
      return;
    }
    const i = Math.min(tape.length - 1, Math.floor(q - IN - BACK));
    if (i !== shownAt) state(tape[i], i);
  }
  function state(e, i) {
    if (i === shownAt) return;
    shownAt = i;
    first.forEach((w, k) => w.classList.toggle("read", k < e.read));
    more.forEach((w, k) => w.classList.toggle("read", k < (e.more || 0)));
    second = Boolean(e.two);
    root.classList.toggle("is-second", second);
    all(".lxi-m, .lxi-n").forEach((x) => x.classList.toggle("found", Number(x.dataset.n) <= (e.found || 0)));
    level(e.say === "end" || e.say === "a2" ? copy.second : e.say === "first" ? copy.first : -1);
    if (says.dataset.say !== e.say) {
      says.dataset.say = e.say;
      if (SAY[e.say]) tell(...SAY[e.say]);
      else note(Number(e.say[1]));
    }
    lit(/^[na]\d/.test(e.say) ? e.say[1] : second ? 2 : 0);
    const key = e.w ? "w" : e.say;
    if (e.w) at(e.w, "write");
    else if (key !== was) {
      if (e.say === "n2") doubt();
      else if (e.m) at(e.m, "pleased");
      else if (e.say === "first") you("soft", { warm: 1 });
      else if (e.say === "end") you("fond", { warm: 1 });
    }
    was = key;
  }

  /* ---- putting it together ---- */
  function begin() {
    const scrolled = Boolean(G);
    if (small.matches && !calm.matches && measure()) return;
    plain();
    if (scrolled) { seen = true; end(); } // turned to a wide screen: the finished answer stands
    place();
  }
  /** The section grows by the length of her reading, once. Whoever already stands below it (a link to a later part) stays there. */
  function firstTime() {
    const after = root.nextElementSibling, html = document.documentElement, past = root.getBoundingClientRect().bottom < 80, before = after?.getBoundingClientRect().top ?? 0;
    html.style.overflowAnchor = "none";
    begin();
    const moved = (after?.getBoundingClientRect().top ?? 0) - before;
    if (past && Math.abs(moved) > 1) window.scrollBy(0, moved);
    requestAnimationFrame(() => (html.style.overflowAnchor = ""));
  }
  root.classList.add("is-live");
  tell(...SAY.open, true);
  level(-1);
  firstTime();
  if (calm.matches) { seen = true; end(); }

  const off = new AbortController(), { signal } = off;
  let wide = window.innerWidth;
  window.addEventListener("resize", () => {
    if (window.innerWidth === wide) return; // a phone's own bar coming and going is not a new screen
    wide = window.innerWidth;
    begin();
  }, { signal });
  window.addEventListener("scroll", () => { if (G && !asked) asked = requestAnimationFrame(scroll); }, { passive: true, signal });
  document.fonts?.ready.then(() => !gone && begin());
  all(".lxi-n").forEach((b) => b.addEventListener("click", () => {
    const n = Number(b.dataset.n);
    if (!G) {
      run++;
      seen = true;
      done = false;
      if (!root.classList.contains("is-done")) stand(second);
    }
    note(n);
    if (n === 2 && !second) doubt();
    else at(b, "pleased");
  }, { signal }));
  all("[data-try]").forEach((b) => b.addEventListener("click", () => {
    run++;
    seen = true;
    if (b.dataset.try === "2") return end();
    done = false;
    stand(false);
    tell(...SAY.back);
    you("soft", { warm: 1 });
  }, { signal }));

  // She is fetched once the page has settled and her section is near; off the screen she is not drawn.
  let near = () => {};
  const fetchHer = () => {
    if (gone) return;
    near = onceSeen(root, () => L.warm().then((drawn) => {
      if (gone || !drawn) return;
      was = "";
      shownAt = -1;
      if (G) { L.roam(G.W, G.tall); scroll(); } else { place(); you("ease"); }
    }), "1200px 0px");
  };
  if (document.readyState === "complete") setTimeout(fetchHer, 300);
  else window.addEventListener("load", () => setTimeout(fetchHer, 300), { once: true, signal });
  const onScreen = whileSeen(root, () => { if (G) { L.roam(G.W, G.tall); scroll(); } else place(); }, () => L.away(), "240px 0px");
  const told = calm.matches ? () => {} : whileSeen(sheet, () => { if (seen || G) return; seen = true; read(); }, undefined, "0px 0px -110px 0px");

  return () => {
    gone = true;
    run++;
    off.abort();
    near();
    onScreen();
    told();
    cancelAnimationFrame(asked);
    plain();
    root.classList.remove("is-live", "is-second", "is-done");
    L.end();
  };
}
