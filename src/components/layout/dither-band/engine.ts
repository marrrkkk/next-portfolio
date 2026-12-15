import { BAYER } from "@/components/layout/dither-band/bayer";

type DitherState = {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  text: string;
  fontFamily: string;
  reduceMotion: MediaQueryList;
  width: number;
  height: number;
  cell: number;
  cols: number;
  rows: number;
  mask: Float32Array;
  fade: Float32Array;
  field: Float32Array;
  next: Float32Array;
  color: string;
  reveal: number;
};

const FALLBACK_COLOR = "#1746d5";
const DITHER_FONT = "ui-monospace, Menlo, monospace";

export function createDitherState(
  canvas: HTMLCanvasElement,
  text: string,
): DitherState | null {
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  return {
    canvas,
    ctx,
    text,
    fontFamily: DITHER_FONT,
    reduceMotion: window.matchMedia("(prefers-reduced-motion: reduce)"),
    width: 0,
    height: 0,
    cell: 4,
    cols: 0,
    rows: 0,
    mask: new Float32Array(0),
    fade: new Float32Array(0),
    field: new Float32Array(0),
    next: new Float32Array(0),
    color: FALLBACK_COLOR,
    reveal: 0,
  };
}

export function setupDither(state: DitherState) {
  const { canvas, ctx } = state;
  const rect = canvas.getBoundingClientRect();
  if (!rect.width) return;

  state.width = rect.width;
  state.height = rect.height;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.round(state.width * dpr);
  canvas.height = Math.round(state.height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  state.cell = state.width < 520 ? 3 : 4;
  state.cols = Math.ceil(state.width / state.cell);
  state.rows = Math.ceil(state.height / state.cell);
  const size = state.cols * state.rows;
  state.mask = new Float32Array(size);
  state.field = new Float32Array(size);
  state.next = new Float32Array(size);
  state.fade = new Float32Array(state.rows);

  for (let y = 0; y < state.rows; y++) {
    const t = Math.min(1, y / (0.22 * state.rows));
    state.fade[y] = t * t * (3 - 2 * t);
  }

  // One pixel per grid cell: sample the rendered word's alpha channel.
  const offscreen = document.createElement("canvas");
  offscreen.width = state.cols;
  offscreen.height = state.rows;
  const offCtx = offscreen.getContext("2d", { willReadFrequently: true });
  if (offCtx) {
    offCtx.font = `700 100px ${state.fontFamily}`;
    const measured = offCtx.measureText(state.text).width || 420;
    const fontSize = Math.min(
      ((Math.min(state.width - 32, 1080) / state.cell) * 100) / measured,
      (state.rows - 96 / state.cell) * 1.18,
    );
    offCtx.font = `700 ${fontSize}px ${state.fontFamily}`;
    offCtx.textAlign = "center";
    offCtx.textBaseline = "alphabetic";
    offCtx.fillStyle = "#000";
    offCtx.fillText(
      state.text,
      state.cols / 2,
      Math.min(0.66 * state.rows, state.rows - 92 / state.cell),
    );
    const pixels = offCtx.getImageData(0, 0, state.cols, state.rows).data;
    for (let i = 0; i < state.mask.length; i++) {
      state.mask[i] = pixels[i * 4 + 3] / 255;
    }
  }

  state.color =
    getComputedStyle(document.documentElement)
      .getPropertyValue("--dither")
      .trim() || state.color;
}

export function deposit(
  state: DitherState,
  x: number,
  y: number,
  strength: number,
  radius = 2,
) {
  const cx = Math.round(x / state.cell);
  const cy = Math.round(y / state.cell);
  for (let dy = -radius; dy <= radius; dy++) {
    for (let dx = -radius; dx <= radius; dx++) {
      const gx = cx + dx;
      const gy = cy + dy;
      if (gx < 1 || gy < 1 || gx >= state.cols - 1 || gy >= state.rows - 1) continue;
      const dist = Math.hypot(dx, dy) / (radius + 0.5);
      if (dist < 1) {
        state.field[gy * state.cols + gx] += strength * (1 - dist * dist);
      }
    }
  }
}

/** One diffusion pass of the pointer field (swaps the two buffers). */
export function diffuseField(state: DitherState) {
  const { cols, rows, field, next } = state;
  for (let y = 1; y < rows - 1; y++) {
    const offset = y * cols;
    for (let x = 1; x < cols - 1; x++) {
      const i = offset + x;
      next[i] =
        0.972 *
        ((field[i - 1] + field[i + 1] + field[i - cols] + field[i + cols]) * 0.5 -
          next[i]);
    }
  }
  state.field = next;
  state.next = field;
}

export function drawDither(state: DitherState, now: number) {
  const { ctx, cell, cols, rows, mask, fade, field } = state;
  ctx.clearRect(0, 0, state.width, state.height);
  ctx.fillStyle = state.color;
  const dot = cell - 1;
  const time = now * 0.001;
  const still = state.reduceMotion.matches;
  const bright: number[] = [];

  ctx.globalAlpha = 0.5;
  ctx.beginPath();
  for (let y = 0; y < rows; y++) {
    const alpha = fade[y] * state.reveal;
    if (alpha <= 0) continue;
    const ratio = y / rows;
    const base = 0.03 + ratio * ratio * 0.07;
    const bayerRow = (y & 7) * 8;
    for (let x = 0; x < cols; x++) {
      const i = y * cols + x;
      const glyph = mask[i];
      const wave = still
        ? 0
        : Math.sin(0.045 * x + 0.55 * time) *
            Math.sin(0.11 * y - 0.4 * time) +
          0.6 * Math.sin((x + y) * 0.028 - 0.3 * time);
      const f = field[i];
      const density =
        (base + 0.58 * glyph + wave * (0.04 + 0.1 * glyph) + f * (0.55 + 0.5 * glyph)) *
        alpha;
      const threshold = BAYER[bayerRow + (x & 7)] + 0.5;
      if (64 * density > threshold) {
        if (f > 0.16 && 64 * density > threshold + 10) {
          bright.push(x, y);
        } else {
          ctx.rect(x * cell, y * cell, dot, dot);
        }
      }
    }
  }
  ctx.fill();

  if (bright.length) {
    ctx.globalAlpha = 1;
    ctx.beginPath();
    for (let i = 0; i < bright.length; i += 2) {
      ctx.rect(bright[i] * cell, bright[i + 1] * cell, dot, dot);
    }
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}
