// A canvas that draws a text picture and animates it by swapping characters.
// Twinkle: small star shaped patches of characters step a shade lighter or darker, then settle back.
// Scatter: characters near the pointer run away from it, then drift home.
// Intro: on load the picture rebuilds from the top right corner, characters drifting in and sharpening as a wave sweeps across.
// Nothing here knows about React. The component in components/ui/AsciiHero.tsx drives it.

const RAMP = "@%#*+=-:. "; // index 0 is the darkest, the last one is blank
const BLANK = RAMP.length - 1;
const CELL_ASPECT = 0.55; // glyph width divided by glyph height

export type FieldOptions = {
  padCols: number;
  padRows: number;
  twinkle: number;
  scatter: number;
  flower: readonly (readonly number[])[];
  imageBox: { x: number; y: number; width: number; height: number };
};

export type FieldSize = { width: number; height: number };

type Patch = { c: number; r: number; reach: number; t0: number; dur: number };

export function createAsciiField(
  canvas: HTMLCanvasElement,
  art: readonly string[],
  opt: FieldOptions,
) {
  const artRows = art.length;
  const artCols = art[0].length;
  const rows = artRows + 2 * opt.padRows;
  const cols = artCols + 2 * opt.padCols;
  const N = rows * cols;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas is not supported");

  // What every cell should show when nothing is moving.
  const level = new Uint8Array(N).fill(BLANK);
  for (let r = 0; r < artRows; r++) {
    for (let c = 0; c < artCols; c++) {
      const k = RAMP.indexOf(art[r][c]);
      level[(r + opt.padRows) * cols + c + opt.padCols] = k < 0 ? BLANK : k;
    }
  }

  const flower = new Uint8Array(N);
  const box = opt.imageBox;
  for (let i = 0; i < N; i++) {
    const x = box.x + ((i % cols) - opt.padCols) * (box.width / artCols);
    const y = box.y + (Math.floor(i / cols) - opt.padRows) * (box.height / artRows);
    for (const [cx, cy, rx, ry] of opt.flower) {
      if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 < 1) {
        flower[i] = 1;
        break;
      }
    }
  }

  // Per cell randomness is fixed once, so a cell always twinkles the same way.
  const sign = new Int8Array(N);
  const jitter = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    sign[i] = Math.random() < 0.5 ? -1 : 1;
    jitter[i] = 0.4 + Math.random() * 0.6;
  }

  const shown = new Uint8Array(N); // what is on the canvas right now
  const want = new Uint8Array(N); // what each touched cell should show after this frame
  const twinkleShift = new Int8Array(N);
  const twinkleCells: number[] = [];
  const offX = new Float32Array(N); // how far a pushed cell has moved, in cells
  const offY = new Float32Array(N);
  const landing = new Int32Array(N).fill(-1);
  const pushed = new Uint8Array(N);
  const pushedCells: number[] = [];
  const touchedStamp = new Uint32Array(N);
  const touched: number[] = [];
  const ease = new Float32Array(257);
  for (let k = 0; k <= 256; k++) ease[k] = (k / 256) ** 1.2;

  let stamp = 0;
  let patches: Patch[] = [];
  let nextPatch = 0;
  let lastFrame = 0;
  let lastTwinkle = 0;
  let scanX = -1;
  let scanY = -1;
  let raf = 0;
  let pointer: { x: number; y: number } | null = null; // css pixels, inside the canvas

  let cw = 1;
  let ch = 1;
  let dpr = 1;
  let atlas: HTMLCanvasElement | null = null;
  let colX = new Float32Array(0);
  let rowY = new Float32Array(0);
  let cssArtHeight = 0;
  let ink = "#0e0e10";

  const touch = (i: number) => {
    if (i >= 0 && touchedStamp[i] !== stamp) {
      touchedStamp[i] = stamp;
      touched.push(i);
    }
  };

  // One small picture of every shade, so drawing a cell is a single copy.
  function buildAtlas() {
    const a = document.createElement("canvas");
    a.width = cw * BLANK;
    a.height = ch;
    const g = a.getContext("2d");
    if (!g) return;
    g.font = `${ch * 0.95}px Consolas, 'Courier New', monospace`;
    g.textBaseline = "top";
    g.fillStyle = ink;
    for (let k = 0; k < BLANK; k++) g.fillText(RAMP[k], k * cw, 0);
    atlas = a;
  }

  function paint(i: number, lv: number) {
    shown[i] = lv;
    const x = (i % cols) * cw;
    const y = Math.floor(i / cols) * ch;
    ctx!.clearRect(x, y, cw, ch);
    if (lv < BLANK && atlas) ctx!.drawImage(atlas, lv * cw, 0, cw, ch, x, y, cw, ch);
  }

  // Forget all motion and record that nothing is drawn yet. Drawing is separate, so the intro can skip it.
  function resetState() {
    for (let i = 0; i < N; i++) {
      shown[i] = BLANK;
      want[i] = level[i];
    }
    // forget any motion that was in flight
    for (const i of twinkleCells) twinkleShift[i] = 0;
    twinkleCells.length = 0;
    for (const i of pushedCells) {
      offX[i] = offY[i] = 0;
      pushed[i] = 0;
      landing[i] = -1;
    }
    pushedCells.length = 0;
    patches = [];
  }

  function paintAll() {
    ctx!.clearRect(0, 0, canvas.width, canvas.height);
    resetState();
    for (let i = 0; i < N; i++) if (level[i] < BLANK) paint(i, level[i]);
  }

  // A blank canvas, for when the intro is about to draw the picture itself.
  function clearAll() {
    ctx!.clearRect(0, 0, canvas.width, canvas.height);
    resetState();
  }

  // Sizes the picture so the art is about `height` css pixels tall. Returns the art size, which is what the page lays out.
  // With `draw` false the canvas is left blank, for when playIntro follows straight away.
  function resize(height: number, draw = true): FieldSize {
    cssArtHeight = height;
    dropIntro();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    ch = Math.max(2, Math.round((height * dpr) / artRows));
    cw = Math.max(1, Math.round(ch * CELL_ASPECT));
    canvas.width = cols * cw;
    canvas.height = rows * ch;
    const cssW = canvas.width / dpr;
    const cssH = canvas.height / dpr;
    canvas.style.width = `${cssW}px`;
    canvas.style.height = `${cssH}px`;
    // The blank margin hangs outside the art box.
    canvas.style.left = `${-(opt.padCols * cw) / dpr}px`;
    canvas.style.top = `${-(opt.padRows * ch) / dpr}px`;
    colX = new Float32Array(cols);
    for (let c = 0; c < cols; c++) colX[c] = (c + 0.5) * cw;
    rowY = new Float32Array(rows);
    for (let r = 0; r < rows; r++) rowY[r] = (r + 0.5) * ch;
    buildAtlas();
    if (draw) paintAll();
    else clearAll();
    return { width: (artCols * cw) / dpr, height: (artRows * ch) / dpr };
  }

  function setInk(color: string) {
    if (color === ink) return;
    ink = color;
    if (!ch || !cw) return;
    buildAtlas();
    for (let i = 0; i < N; i++) if (shown[i] < BLANK) paint(i, shown[i]);
  }

  // The intro draws each character onto the picture once, when it lands. Characters still travelling are drawn
  // on a second canvas laid over the first, which is cleared only where it was drawn on. Nothing is redrawn per frame
  // except the characters in flight, and none is placed between pixels, so the edges stay crisp and the work stays small.
  type Intro = {
    t0: number;
    order: Int32Array;
    startAt: Float32Array;
    fx: Float32Array;
    fy: Float32Array;
    next: number;
    active: number[];
    flight: number;
    layer: HTMLCanvasElement;
    lctx: CanvasRenderingContext2D;
    // the part of the layer drawn on last frame
    dx0: number;
    dy0: number;
    dx1: number;
    dy1: number;
  };
  let intro: Intro | null = null;
  const BUCKET = 16; // start times are rounded to a frame, so the order can be made without sorting

  function dropIntro() {
    if (intro) {
      intro.layer.remove();
      intro = null;
    }
  }

  /** wave: ms for the wave to reach the far corner. flight: ms each character takes to land. */
  function playIntro(wave = 1700, flight = 800) {
    if (!cw || !atlas) return;
    dropIntro();
    clearAll();
    const c0 = cols - opt.padCols; // right edge of the art
    const r0 = opt.padRows; // top edge of the art
    const startAt = new Float32Array(N);
    const fx = new Float32Array(N);
    const fy = new Float32Array(N);
    const dist = new Float32Array(N);
    let far = 1;
    let count = 0;
    for (let i = 0; i < N; i++) {
      if (level[i] >= BLANK) continue;
      count++;
      const c = i % cols;
      const r = (i - c) / cols;
      const dx = (c0 - c) * cw;
      const dy = (r0 - r) * ch;
      const d = Math.sqrt(dx * dx + dy * dy);
      dist[i] = d;
      if (d > far) far = d;
    }
    const buckets = Math.ceil((wave * 1.2) / BUCKET) + 2;
    const tally = new Int32Array(buckets + 1);
    for (let i = 0; i < N; i++) {
      if (level[i] >= BLANK) continue;
      const c = i % cols;
      const r = (i - c) / cols;
      // Each character starts up and to the right of its spot, then drifts into place.
      const ux = (c0 - c) * cw;
      const uy = (r0 - r) * ch;
      const len = Math.sqrt(ux * ux + uy * uy) || 1;
      const reach = 5 + jitter[i] * 11;
      const spin = sign[i] * (1 - jitter[i]) * 0.9;
      const cos = Math.cos(spin);
      const sin = Math.sin(spin);
      fx[i] = ((ux / len) * cos - (uy / len) * sin) * reach;
      fy[i] = (((uy / len) * cos + (ux / len) * sin) * reach * cw) / ch;
      const b = Math.min(buckets - 1, Math.floor(((dist[i] / far) * wave + jitter[i] * wave * 0.15) / BUCKET));
      startAt[i] = b * BUCKET;
      tally[b + 1]++;
    }
    for (let b = 0; b < buckets; b++) tally[b + 1] += tally[b];
    const order = new Int32Array(count);
    for (let i = 0; i < N; i++) {
      if (level[i] >= BLANK) continue;
      order[tally[Math.floor(startAt[i] / BUCKET)]++] = i;
    }
    const layer = document.createElement("canvas");
    layer.className = canvas.className;
    layer.style.cssText = canvas.style.cssText;
    layer.width = canvas.width;
    layer.height = canvas.height;
    const lctx = layer.getContext("2d");
    if (!lctx) return;
    lctx.imageSmoothingEnabled = false;
    canvas.after(layer);
    intro = { t0: 0, order, startAt, fx, fy, next: 0, active: [], flight, layer, lctx, dx0: 0, dy0: 0, dx1: 0, dy1: 0 };
  }

  function introStep(now: number) {
    const it = intro!;
    if (!it.t0) it.t0 = now;
    const t = now - it.t0;
    while (it.next < it.order.length && it.startAt[it.order[it.next]] <= t) it.active.push(it.order[it.next++]);
    it.lctx.clearRect(it.dx0, it.dy0, it.dx1 - it.dx0, it.dy1 - it.dy0);
    let x0 = Infinity;
    let y0 = Infinity;
    let x1 = 0;
    let y1 = 0;
    let w = 0;
    for (const i of it.active) {
      const p = (t - it.startAt[i]) / it.flight;
      const cx = (i % cols) * cw;
      const cy = Math.floor(i / cols) * ch;
      // Near the end of its flight a character is within a pixel of its spot and its shade has settled,
      // so it goes straight onto the picture instead of being drawn on the moving layer.
      if (p >= 0.8) {
        ctx!.drawImage(atlas!, level[i] * cw, 0, cw, ch, cx, cy, cw, ch);
        shown[i] = level[i];
        continue;
      }
      it.active[w++] = i;
      const rest = (1 - p) ** 3;
      const lv = Math.min(BLANK - 1, level[i] + Math.floor(rest * 14));
      const x = Math.round(cx + it.fx[i] * rest * cw);
      const y = Math.round(cy + it.fy[i] * rest * ch);
      it.lctx.drawImage(atlas!, lv * cw, 0, cw, ch, x, y, cw, ch);
      if (x < x0) x0 = x;
      if (y < y0) y0 = y;
      if (x + cw > x1) x1 = x + cw;
      if (y + ch > y1) y1 = y + ch;
    }
    it.active.length = w;
    it.dx0 = Math.max(0, x0);
    it.dy0 = Math.max(0, y0);
    it.dx1 = Math.min(canvas.width, x1);
    it.dy1 = Math.min(canvas.height, y1);
    if (it.next >= it.order.length && w === 0) {
      // Everything has landed and is already on the picture, so there is nothing to repaint.
      dropIntro();
      lastFrame = 0;
    }
  }

  function step(now: number) {
    if (intro) return introStep(now);
    if (!lastFrame) lastFrame = now;
    const dt = Math.min((now - lastFrame) / 1000, 0.05);
    lastFrame = now;
    stamp++;
    touched.length = 0;

    // Twinkle, about 30 times a second.
    const tk = opt.twinkle;
    if (now - lastTwinkle >= 33) {
      lastTwinkle = now;
      for (const i of twinkleCells) {
        twinkleShift[i] = 0;
        touch(i);
      }
      twinkleCells.length = 0;
      if (tk > 0 && now > nextPatch) {
        for (let n = 0; n < 40; n++) {
          const i = Math.floor(Math.random() * N);
          if (level[i] <= 7 && !flower[i]) {
            patches.push({
              c: i % cols,
              r: Math.floor(i / cols),
              reach: 5 + Math.random() * 4,
              t0: now,
              dur: 2200 + Math.random() * 1800,
            });
            break;
          }
        }
        nextPatch = now + (110 + Math.random() * 120) / tk;
      }
      let w = 0;
      for (const p of patches) if (now - p.t0 < p.dur) patches[w++] = p;
      patches.length = w;
      for (const p of patches) {
        const env = Math.sin(Math.PI * ((now - p.t0) / p.dur)) ** 2;
        // A four point star: it reaches `reach` characters up, down, left and right
        // (the same distance on screen), and half that on the diagonals.
        const far = p.reach * ch;
        const far23 = Math.cbrt(far * far);
        const spanCols = far / cw;
        for (let r = Math.max(0, Math.floor(p.r - p.reach)); r <= Math.min(rows - 1, Math.ceil(p.r + p.reach)); r++) {
          for (let c = Math.max(0, Math.floor(p.c - spanCols)); c <= Math.min(cols - 1, Math.ceil(p.c + spanCols)); c++) {
            const i = r * cols + c;
            if (level[i] > 8 || flower[i]) continue;
            const sx = (c - p.c) * cw;
            const sy = (r - p.r) * ch;
            const u = (Math.cbrt(sx * sx) + Math.cbrt(sy * sy)) / far23;
            if (u >= 1) continue;
            const s = Math.round(env * (1 - u) * 3.6 * jitter[i]) * sign[i];
            if (s !== 0 && Math.abs(s) > Math.abs(twinkleShift[i])) {
              if (twinkleShift[i] === 0) twinkleCells.push(i);
              twinkleShift[i] = s;
              touch(i);
            }
          }
        }
      }
    }

    // Scatter.
    const sk = opt.scatter;
    const R = artRows * ch * 0.1; // radius of the clear circle, in device pixels
    const R2 = R * R;
    const P = R * sk; // how far characters get pushed
    const px = pointer ? pointer.x * dpr : 0;
    const py = pointer ? pointer.y * dpr : 0;
    if (pointer && sk > 0 && (pointer.x !== scanX || pointer.y !== scanY)) {
      scanX = pointer.x;
      scanY = pointer.y;
      const pc = px / cw;
      const pr = py / ch;
      for (let r = Math.max(0, Math.floor(pr - R / ch)); r <= Math.min(rows - 1, Math.ceil(pr + R / ch)); r++) {
        for (let c = Math.max(0, Math.floor(pc - R / cw)); c <= Math.min(cols - 1, Math.ceil(pc + R / cw)); c++) {
          const i = r * cols + c;
          if (pushed[i] || level[i] > 8) continue;
          const sx = (c + 0.5 - pc) * cw;
          const sy = (r + 0.5 - pr) * ch;
          if (sx * sx + sy * sy < R2) {
            pushed[i] = 1;
            pushedCells.push(i);
          }
        }
      }
    }
    const kIn = 1 - Math.exp(-dt * 7);
    const kOut = 1 - Math.exp(-dt * 2.6);
    const iR = 1 / R;
    for (let n = pushedCells.length - 1; n >= 0; n--) {
      const a = pushedCells[n];
      const c = a % cols;
      const r = (a - c) / cols;
      let tx = 0;
      let ty = 0;
      if (pointer && sk > 0) {
        let dx = colX[c] - px;
        let dy = rowY[r] - py;
        const d2 = dx * dx + dy * dy;
        if (d2 < R2) {
          const d = Math.sqrt(d2);
          if (d < 0.001) {
            dx = Math.cos(a);
            dy = Math.sin(a);
          } else {
            dx /= d;
            dy /= d;
          }
          const f = ease[((1 - d * iR) * 256) | 0];
          const m = P * (0.55 + 0.9 * jitter[a]) * f;
          tx = (dx * m) / cw;
          ty = (dy * m) / ch;
        }
      }
      const k = tx !== 0 || ty !== 0 ? kIn : kOut;
      offX[a] += (tx - offX[a]) * k;
      offY[a] += (ty - offY[a]) * k;
      touch(a);
      if (landing[a] >= 0) touch(landing[a]);
      if (tx === 0 && ty === 0 && Math.abs(offX[a]) < 0.05 && Math.abs(offY[a]) < 0.05) {
        offX[a] = offY[a] = 0;
        pushed[a] = 0;
        landing[a] = -1;
        pushedCells[n] = pushedCells[pushedCells.length - 1];
        pushedCells.pop();
        continue;
      }
      const tc = Math.round(c + offX[a]);
      const tr = Math.round(r + offY[a]);
      landing[a] = tc < 0 || tc >= cols || tr < 0 || tr >= rows ? -1 : tr * cols + tc;
      if (landing[a] >= 0) touch(landing[a]);
    }

    // What every touched cell shows now. A pushed cell leaves a faint ghost that fades out as it travels,
    // so the middle of the circle is clear and only a thin soft edge is left.
    const ghostSpan = P * 0.9 + 1;
    for (const i of touched) {
      if (pushed[i]) {
        const mx = offX[i] * cw;
        const my = offY[i] * ch;
        const fade = Math.min(1, Math.sqrt(mx * mx + my * my) / ghostSpan);
        want[i] = Math.min(BLANK, level[i] + Math.floor(fade * 30));
      } else {
        want[i] = Math.min(BLANK, Math.max(0, level[i] + twinkleShift[i]));
      }
    }
    for (const a of pushedCells) {
      const mx = offX[a] * cw;
      const my = offY[a] * ch;
      const lv = Math.min(BLANK - 1, level[a] + Math.floor(Math.sqrt(mx * mx + my * my) / (P * 0.22 + 1)));
      const t = landing[a];
      if (t >= 0 && lv < want[t]) want[t] = lv;
    }
    for (const i of touched) if (want[i] !== shown[i]) paint(i, want[i]);
  }

  function loop(now: number) {
    raf = requestAnimationFrame(loop);
    step(now);
  }

  return {
    resize,
    setInk,
    /** css pixels from the top left of the art, or null when the pointer is away */
    setPointer(x: number | null, y: number | null) {
      pointer =
        x === null || y === null ? null : { x: x + (opt.padCols * cw) / dpr, y: y + (opt.padRows * ch) / dpr };
    },
    start() {
      if (raf) return;
      lastFrame = 0;
      raf = requestAnimationFrame(loop);
    },
    stop() {
      cancelAnimationFrame(raf);
      raf = 0;
    },
    /** the picture builds itself from the top right corner; call after resize */
    playIntro,
    /** back to the plain picture, nothing moving */
    reset() {
      if (cssArtHeight) paintAll();
    },
    destroy() {
      cancelAnimationFrame(raf);
      raf = 0;
    },
  };
}

export type AsciiField = ReturnType<typeof createAsciiField>;
