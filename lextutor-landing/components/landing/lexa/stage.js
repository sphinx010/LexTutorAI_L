// Lexa on the landing page: fetching her, standing her, and where she looks. Taken from the app's own guide
// (exam-intelligence/shared/lexa-avatar/lexa.js); her drawing (lexa-head.js) is the app's; her model (lexa.bin.gz) is packed for this page, whole at its wider turn (pack-guide.mjs, PX),
// unchanged, in public/landing/lexa. She is silent: her words are the page's.
//   She is a quarter of a megabyte in all and is fetched only when her section is near. Until then, and wherever a
//   browser cannot draw her or is saving data, a still picture of her stands in the same place.

const FROM = "/landing/lexa/";
const UNIT = 5.15; // points to one of her units, at the size the app's guide draws her
const CROWN = 13.3; // how high the crown of her head is, in them
const FOOT = CROWN + (4 - 156) / UNIT; // and where her picture ends
/** The still picture, in her units: as wide and as tall as it was taken. */
const STILL = { wide: 30, tall: 32 };
/** Between her lines is the paper she stands on. */
const LIGHT = { ink: "#2a0b10", base: "#f6efe3" };

const sleep = (ms) => new Promise((done) => setTimeout(done, ms));
const quiet = () => new Promise((done) => (window.requestIdleCallback ? requestIdleCallback(done, { timeout: 700 }) : setTimeout(done, 60)));

function canDraw() {
  if (navigator.connection?.saveData || typeof DecompressionStream === "undefined") return false;
  try {
    const gl = document.createElement("canvas").getContext("webgl");
    const able = Boolean(gl?.getExtension("OES_standard_derivatives"));
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return able;
  } catch {
    return false;
  }
}

const KIND = { b: Int8Array, B: Uint8Array, h: Int16Array, H: Uint16Array };
/** Her lists are sent as steps, low bytes and then high; her triangles as how far each point stands behind the newest
    (step 0); some in coarser units (by). They are put back a few at a time, so the page is never held. */
async function unpack(file) {
  const answer = await fetch(FROM + file);
  if (!answer.ok) throw new Error(`${file} ${answer.status}`);
  const buf = await new Response(answer.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
  const head = new DataView(buf).getUint32(4, true);
  const meta = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 8, head)));
  const bytes = new Uint8Array(buf, 8 + head);
  const out = { ...meta, parts: {}, ao: {}, shapes: {} };
  delete out.lists;
  let since = performance.now();
  for (const [key, kind, count, step, off, by] of meta.lists) {
    const Kind = KIND[kind];
    const size = Kind.BYTES_PER_ELEMENT;
    const list = new Kind(count);
    const raw = new Uint8Array(list.buffer);
    const stride = step || 1;
    let k = off;
    for (let b = 0; b < size; b++) for (let c = 0; c < stride; c++) for (let i = c; i < count; i += stride) raw[i * size + b] = bytes[k++];
    if (step) for (let i = step; i < count; i++) list[i] += list[i - step];
    else
      for (let i = 0, newest = 0; i < count; i++) {
        const c = list[i];
        list[i] = newest - c;
        if (!c) newest++;
      }
    if (by > 1) for (let i = 0; i < count; i++) list[i] *= by;
    const path = key.split(".");
    const last = path.pop();
    let at = out;
    for (const p of path) at = at[p] ??= {};
    at[last] = list;
    if (performance.now() - since > 9) {
      await sleep(0);
      since = performance.now();
    }
  }
  for (const p of Object.values(out.parts)) p.nv = p.mat.length;
  out.att = Float32Array.from(out.att, (x) => x * out.attTop);
  return out;
}

const script = (src) =>
  window.LexaHead
    ? Promise.resolve()
    : new Promise((done, fail) => {
        const el = document.createElement("script");
        el.src = `${FROM}${src}?v=2`; // by its version: a saved older copy has not the face she smiles with
        el.onload = done;
        el.onerror = () => fail(new Error(src));
        document.head.append(el);
      });

/**
 * Her place on the page. `host` holds the still picture (an <img>) and takes her canvas when she has been fetched.
 * stand(x, foot, k): lower left corner at x and foot, k times the guide's size. roam(w, h) then cam(unit, x, y): one
 * canvas and a camera that goes in and out, for the phone. aim(x, y, face): her eyes (-1 to 1 each way) and her face.
 */
export function lexaStage(host) {
  const still = host.querySelector("img");
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  let L = null, go = null, her = null, cv = null, gx = null, gy = null;
  let wide = 0, tall = 0, unit = UNIT, roaming = false, k = 1;
  let tx = 0, ty = 0, was = 0, ticking = 0, slow = 16, turn = 0, given = 0, shown = false, until = 0, plan = [], gone = false, coming = null;
  const B = { t: 0, ready: 0, lx: 0, ly: 0, mood: "rest", since: 0, draw: true, dark: false, talk: 0, tilt: 0, solid: 1, lids: 0, plain: true, melt: 0.55, warm: 0, period: 2.3, fade: 0.16, frame: null };

  const full = () => Math.min(roaming || k > 2 ? 2 : 3, Math.max(1.25, devicePixelRatio || 1));
  const least = () => Math.min(2, full());
  function size() {
    const r = Math.max(least(), full() - given);
    const w = Math.round(wide * r);
    const h = Math.round(tall * r);
    B.dpr = r;
    if (cv.width !== w || cv.height !== h) {
      cv.width = w;
      cv.height = h;
    }
  }
  const mood = (m) => {
    if (B.mood === m) return;
    B.mood = m;
    B.since = 0;
  };

  /* She is drawn only while she is on the screen. A device that finds her heavy draws her a little less finely, and then on every other frame. */
  function frame(now) {
    ticking = 0;
    if (!go || (!shown && now > until)) return;
    ticking = requestAnimationFrame(frame);
    if (document.hidden) {
      was = now;
      return;
    }
    const raw = now - was;
    const dt = Math.max(0.001, Math.min(0.04, raw / 1000));
    was = now;
    if (raw < 250) slow = slow * 0.95 + raw * 0.05;
    if (slow > 40 && B.t > 1.2) {
      if (full() - given > least()) {
        given += 0.5;
        slow = 16;
        size();
      } else turn = turn || 1;
    }
    B.t += dt;
    B.since += dt;
    plan.t += dt;
    while (plan.length && plan.t >= plan[0][0]) plan.shift()[1]();
    B.calm = calm.matches;
    B.lx = B.calm ? tx : gx.to(tx, dt);
    B.ly = B.calm ? ty : gy.to(ty, dt);
    B.coarse = Boolean(turn);
    B.draw = !(turn && (turn = 3 - turn) === 2);
    go(B, dt);
  }
  const start = () => {
    if (ticking || !go) return;
    was = performance.now();
    ticking = requestAnimationFrame(frame);
  };

  function build(model) {
    L = window.LexaHead;
    const look = L.look;
    her = document.createElement("div");
    her.className = "st-drawn";
    cv = document.createElement("canvas");
    her.append(cv);
    const mine = cv;
    cv.addEventListener("webglcontextlost", (e) => { e.preventDefault(); if (cv === mine) drop(); }, { once: true });
    if (!wide) [wide, tall] = [148, 156];
    measure(wide, tall);
    go = L.Head(cv, model);
    go.wear({ hair: look.hair, capital: false, robe: true, wig: false, specs: look.glasses });
    go.brows(look.brow);
    go.eyes(look.form);
    gx = new L.Sp(0, 60, 13);
    gy = new L.Sp(0, 60, 13);
    B.engraved = Boolean(look.eyeLines);
    B.pal = { ...LIGHT, iris: look.colours[2], iris2: look.colours[3] };
  }
  /** Taken away by the device, or the page has moved on: she is let go whole, and the still picture stands again. */
  function drop() {
    cancelAnimationFrame(ticking);
    ticking = 0;
    host.classList.remove("has-her");
    her?.remove();
    cv?.getContext("webgl")?.getExtension("WEBGL_lose_context")?.loseContext();
    her = cv = go = null;
    shown = false;
  }
  /** Fetches her, once. Resolves true when she can be drawn. */
  function warm() {
    return (coming ??= (async () => {
      if (!canDraw()) return false;
      const [, model] = await Promise.all([script("lexa-head.js"), unpack("lexa.bin.gz")]);
      await quiet();
      if (gone) return false;
      build(model);
      // The graphics chip prepares her aside, and only then is she drawn: asked sooner, the page would stand still for it.
      for (const by = performance.now() + 8000; go && !go.prepared() && performance.now() < by; ) await sleep(40);
      await quiet();
      if (!go || gone) return false;
      place();
      B.draw = true;
      go(B, 0.016);
      host.append(her);
      host.classList.add("has-her");
      return true;
    })().catch((error) => {
      console.info("[Lexa] the still picture stands:", error?.message);
      drop();
      return false;
    }));
  }

  /* where she stands: the same place for her and for the still picture */
  let at = [0, 0];
  function place() {
    const half = tall / unit / 2;
    const foot = roaming ? FOOT : CROWN + (k === 1 ? 4 / UNIT : 1.5) - (tall / unit);
    B.frame = [0.2, foot + half, half];
    const go_ = `translate3d(${at[0]}px, ${at[1]}px, 0)`;
    if (her) her.style.transform = go_;
    if (still) {
      const w = STILL.wide * unit;
      const h = STILL.tall * unit;
      still.style.transform = `translate3d(${at[0] + (wide - w) / 2}px, ${at[1] + tall - h}px, 0) scale(${w / still.offsetWidth || 1})`;
    }
  }
  function measure(w, h) {
    [wide, tall] = [Math.round(w), Math.round(h)];
    if (!her) return;
    her.style.width = `${wide}px`;
    her.style.height = `${tall}px`;
    size();
  }
  const show = () => {
    shown = true;
    start();
  };

  return {
    warm,
    wide: (by) => Math.round(148 * by),
    stand(x, foot, by = 1) {
      roaming = false;
      k = by;
      unit = UNIT * by;
      at = [x, foot - Math.round(156 * by)];
      measure(148 * by, 156 * by);
      place();
      show();
    },
    roam(w, h) {
      roaming = true;
      measure(w, h);
      show();
    },
    cam(by, x, y) {
      unit = by;
      at = [x, y];
      place();
    },
    aim(x, y, face, how) {
      plan = [];
      tx = x;
      ty = y;
      Object.assign(B, { px: 0, py: 0, tilt: 0, warm: 0 }, how); // px turns her head further than her eyes go: past 0.35 the back of her hair shows
      if (face) mood(face);
    },
    /** A smile that comes slowly, stays a moment and passes. */
    smile(after = 0.3, stays = 2.2) {
      tx = ty = 0;
      Object.assign(B, { px: 0, py: 0, tilt: 0, warm: 0, melt: 0.8 });
      mood("ease");
      plan = [[after, () => mood("kind")], [after + stays, () => { B.melt = 1.2; mood("ease"); }]];
      plan.t = 0;
    },
    greet() {
      B.warm = 0;
      const you = () => { tx = 0; ty = 0; B.px = 0; };
      plan = [[0, () => { you(); mood("greet"); }], [0.35, () => { mood("fond"); B.warm = 1; }], [4.2, () => mood("ease")]];
      plan.t = 0;
    },
    /** Off the screen she is not drawn. */
    away() {
      shown = false;
      until = performance.now() + 300;
    },
    end() {
      gone = true;
      drop();
    },
  };
}
