// The record's light, as the app has it (its entrance: the record being read, the glow, the points of light at rest).
// Every timing, curve and colour is the app's. One thing differs: the app shows one grid and gives each box elements of
// its own; here five grids slide past side by side, and that many lit boxes cost a phone its smoothness. So each grid is
// one picture (a canvas), drawn again only while it is being read.
// The line of light that crosses the app's grid is left out here (founder, 2026-12-17).

export interface RecordTopic {
  name: string;
  /** For each sitting, oldest first, the questions that set the topic: "14" is Questions 1 and 4, "" is none. */
  asked: string[];
}

export interface RecordLight {
  /** Reads the record once, from the first sitting to the last. */
  read(topic: number, duration?: number): void;
  /** Cuts a reading short: everything the topic lights is lit. */
  settle(): void;
  /** Dark again, its count waiting to be made at the next arrival. */
  clear(): void;
  stop(): void;
}

const OUT = "cubic-bezier(0.23, 1, 0.32, 1)";
const CELL = "rgba(242, 239, 231, 0.11)";
const MARK = [226, 192, 130];
const FLASH = [255, 243, 207];
const GLOW = "255, 221, 150";
const FLARE = 520;
const BAND = 56;
/** Room round the grid for a flare's glow. */
const M = 16;

const timeOf = (e: number) => (e <= 0 ? 0 : e >= 1 ? 1 : e < 0.5 ? Math.sqrt(e / 2) : 1 - Math.sqrt((1 - e) / 2));
const rand = (a: number, b: number) => a + Math.random() * (b - a);

/** The same curve as OUT, for what is drawn rather than moved by the browser. */
function out(x: number) {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  let t = x;
  for (let k = 0; k < 6; k += 1) {
    const u = 1 - t;
    const slope = 3 * u * u * 0.23 + 6 * u * t * 0.09 + 3 * t * t * 0.68;
    t -= (3 * u * u * t * 0.23 + 3 * u * t * t * 0.32 + t * t * t - x) / (slope || 1);
  }
  const u = 1 - t;
  return 3 * u * u * t + 3 * u * t * t + t * t * t;
}

function square(pen: CanvasRenderingContext2D, x: number, y: number, size: number, r: number) {
  pen.beginPath();
  if (typeof pen.roundRect === "function") pen.roundRect(x, y, size, size, r);
  else pen.rect(x, y, size, size);
  pen.fill();
}

interface Size {
  W: number;
  H: number;
  gap: number;
  c: number;
  dpr: number;
  halo: HTMLCanvasElement;
}

export function recordLight(card: HTMLElement, topics: RecordTopic[], seen: () => boolean): RecordLight {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const box = card.querySelector<HTMLElement>(".qr-cells")!;
  const pic = box.querySelector("canvas")!;
  const pen = pic.getContext("2d")!;
  const rows = Array.from(card.querySelectorAll<HTMLElement>(".cs-topics button"));
  const counts = rows.map((row) => row.querySelector<HTMLElement>("em b")!);
  const n = topics[0].asked.length;
  const cells = topics.map((t) => t.asked.map((qs) => Array.from(qs, Number)));
  const totals = topics.map((t) => t.asked.filter(Boolean).length);

  let run = 0;
  let resting = 0;
  let current = 0;
  let lit = false;
  let reading: number[] | null = null;
  let raf = 0;
  let counting: number[] = [];
  let size: Size | null = null;

  function fit(): Size {
    const W = box.clientWidth;
    const dpr = Math.min(3, window.devicePixelRatio || 1);
    if (size && size.W === W && size.dpr === dpr) return size;
    const gap = parseFloat(getComputedStyle(box).getPropertyValue("--gap")) || 3;
    const c = Math.max(1, (W - (n - 1) * gap) / n);
    const H = 6 * c + 5 * gap;
    pic.width = Math.round((W + 2 * M) * dpr);
    pic.height = Math.round((H + 2 * M) * dpr);
    Object.assign(pic.style, { left: `${-M}px`, top: `${-M}px`, width: `${W + 2 * M}px`, height: `${H + 2 * M}px` });
    // The flare's glow (0 0 12px 2px at 0.55), drawn once and laid down wherever a question comes on.
    const halo = document.createElement("canvas");
    halo.width = halo.height = Math.ceil((c + 2 * M) * dpr);
    const h = halo.getContext("2d")!;
    h.scale(dpr, dpr);
    h.shadowColor = `rgba(${GLOW}, 0.55)`;
    h.shadowBlur = 12 * dpr;
    h.shadowOffsetX = 1000 * dpr;
    square(h, M - 2 - 1000, M - 2, c + 4, 3);
    size = { W, H, gap, c, dpr, halo };
    return size;
  }

  function draw(now?: number) {
    const { W, H, gap, c, dpr, halo } = fit();
    const at = (s: number, q: number) => [M + s * (c + gap), M + (q - 1) * (c + gap)];
    pen.setTransform(dpr, 0, 0, dpr, 0, 0);
    pen.clearRect(0, 0, W + 2 * M, H + 2 * M);
    pen.fillStyle = CELL;
    for (let s = 0; s < n; s += 1) for (let q = 1; q <= 6; q += 1) square(pen, ...(at(s, q) as [number, number]), c, 2);
    if (!lit) return;
    const coming: [number, number, number][] = [];
    pen.fillStyle = `rgb(${MARK})`;
    cells[current].forEach((qs, s) =>
      qs.forEach((q) => {
        const t = now === undefined || !reading ? 1 : (now - reading[s]) / FLARE;
        const [x, y] = at(s, q);
        if (t >= 1) square(pen, x, y, c, 2);
        else if (t > 0) coming.push([t, x, y]);
      })
    );
    // A question coming on: its size and strength on one curve, its colour and glow on another.
    coming.forEach(([t, x, y]) => {
      const p = out(t);
      const up = Math.min(1, p / 0.38);
      const scale = p < 0.38 ? 0.4 + 0.9 * up : 1.3 - 0.3 * ((p - 0.38) / 0.62);
      const glow = t < 0.38 ? out(t / 0.38) : 1 - out((t - 0.38) / 0.62);
      const tint = t < 0.38 ? 0 : 1 - glow;
      const mx = x + c / 2;
      const my = y + c / 2;
      const w = c * scale;
      const h = (c + 2 * M) * scale;
      if (glow > 0.01) {
        pen.globalAlpha = up * glow;
        pen.drawImage(halo, mx - h / 2, my - h / 2, h, h);
      }
      pen.globalAlpha = up;
      pen.fillStyle = `rgb(${FLASH.map((v, i) => Math.round(v + (MARK[i] - v) * tint))})`;
      square(pen, mx - w / 2, my - w / 2, w, 2 * scale);
      pen.globalAlpha = 1;
    });
  }

  const still = () => {
    cancelAnimationFrame(raf);
    raf = 0;
    reading = null;
    counting.forEach(clearTimeout);
    counting = [];
    box.dataset.lit = lit ? String(current) : "";
  };
  const say = (row: number, t: number) => (counts[row].textContent = String(t));

  function read(i: number, duration = 1500) {
    const my = ++run;
    resting += 1;
    current = i;
    lit = true;
    still();
    const { W } = fit();
    rows.forEach((row, k) => {
      row.classList.toggle("is-on", k === i);
      row.setAttribute("aria-pressed", String(k === i));
      say(k, totals[k]);
    });
    if (reduced.matches) {
      draw();
      return;
    }
    say(i, 0);
    const at = cells[i].map((_, s) => timeOf(((s * W) / n + BAND / 2) / (W + BAND)) * duration);
    reading = at;
    let found = 0;
    cells[i].forEach((qs, s) => {
      if (!qs.length) return;
      found += 1;
      const count = found;
      counting.push(
        window.setTimeout(() => {
          if (my !== run) return;
          say(i, count);
          counts[i].animate([{ transform: "translateY(45%)", opacity: 0.2 }, { transform: "none", opacity: 1 }], { duration: 170, easing: OUT });
        }, at[s])
      );
    });
    let from = 0;
    const frame = (now: number) => {
      if (my !== run) return;
      from = from || now;
      if (now - from < duration + FLARE) {
        draw(now - from);
        raf = requestAnimationFrame(frame);
        return;
      }
      still();
      draw();
      say(i, totals[i]);
      rest(400, my);
    };
    draw(0);
    raf = requestAnimationFrame(frame);
  }

  // At rest: one lit box at a time, at no fixed beat, swells from within and settles; the stronger ones let go a point
  // of light.
  type Spark = { el: HTMLElement; busy: boolean; at: string };
  const sparks = (sel: string): Spark[] => Array.from(box.querySelectorAll<HTMLElement>(sel), (el) => ({ el, busy: false, at: "" }));
  const lamps = sparks(".qr-lamp");
  const motes = sparks(".qr-mote");
  const calm = () => !reading && lit && !document.hidden && seen();
  const spend = (spark: Spark, frames: Keyframe[], how: KeyframeAnimationOptions) => {
    spark.busy = true;
    spark.el.animate(frames, how).finished.catch(() => {}).then(() => (spark.busy = false));
  };
  const rest = (wait: number, my: number) =>
    window.setTimeout(() => {
      if (my === run) embers(++resting);
    }, wait);
  function embers(my: number) {
    const loop = () => {
      if (!card.isConnected || my !== resting) return;
      const lamp = lamps.find((l) => !l.busy);
      const pool = cells[current].flatMap((qs, s) => qs.map((q) => [s, q])).filter(([s, q]) => !lamps.some((l) => l.busy && l.at === `${s}.${q}`));
      if (calm() && lamp && pool.length) {
        const { c, gap } = fit();
        const [s, q] = pool[Math.floor(Math.random() * pool.length)];
        const peak = rand(0.5, 1);
        const x = s * (c + gap);
        const y = (q - 1) * (c + gap);
        const to = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
        lamp.at = `${s}.${q}`;
        lamp.el.style.width = lamp.el.style.height = `${c}px`;
        spend(
          lamp,
          [
            { opacity: 0, transform: `${to} scale(0.4)` },
            { opacity: peak, transform: `${to} scale(1)`, offset: 0.45 },
            { opacity: 0, transform: `${to} scale(1.06)` },
          ],
          { duration: rand(1700, 2900), easing: "ease-in-out" }
        );
        if (peak > 0.78 && Math.random() < 0.4) {
          window.setTimeout(() => {
            const mote = motes.find((m) => !m.busy);
            if (my !== resting || !calm() || !mote) return;
            const a = x + c / 2;
            const b = y + 2;
            spend(
              mote,
              [
                { opacity: 0, transform: `translate3d(${a.toFixed(1)}px, ${b.toFixed(1)}px, 0) scale(1)` },
                { opacity: 0.95, offset: 0.2 },
                { opacity: 0, transform: `translate3d(${(a + rand(-7, 7)).toFixed(1)}px, ${(b - rand(15, 24)).toFixed(1)}px, 0) scale(0.4)` },
              ],
              { duration: rand(1100, 1700), easing: "cubic-bezier(0.2, 0.6, 0.3, 1)" }
            );
          }, 640);
        }
      }
      window.setTimeout(loop, rand(380, 1050));
    };
    loop();
  }

  return {
    read,
    settle() {
      if (!reading) return;
      const my = ++run;
      still();
      draw();
      say(current, totals[current]);
      rest(900, my);
    },
    clear() {
      run += 1;
      resting += 1;
      current = 0;
      lit = false;
      still();
      draw();
      rows.forEach((row, k) => {
        row.classList.toggle("is-on", k === 0);
        row.setAttribute("aria-pressed", String(k === 0));
        say(k, k ? totals[k] : 0);
      });
    },
    stop() {
      run += 1;
      resting += 1;
      still();
    },
  };
}
