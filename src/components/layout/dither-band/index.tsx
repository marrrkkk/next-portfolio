"use client";

import { useEffect, useRef } from "react";
import { FRAME_MS } from "@/components/layout/dither-band/bayer";
import {
  createDitherState,
  deposit,
  diffuseField,
  drawDither,
  setupDither,
} from "@/components/layout/dither-band/engine";

/**
 * A grid of tiny dots dithered with an 8x8 Bayer matrix. The word is
 * rasterised into the grid as an alpha mask, so the letterforms appear as
 * denser clusters of dots. A diffusing pointer field and a slow sine wave
 * disturb the grid around it.
 */
const WORD = "markalvarez";

export function DitherBand() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const state = createDitherState(canvas, WORD);
    if (!state) return;

    const root = document.documentElement;
    const reduceMotion = state.reduceMotion;
    let startedAt = 0;
    let nextDropAt = 0;
    let visible = false;
    let started = false;
    let frame = 0;
    let lastFrame = 0;
    let prevX = -1;
    let prevY = -1;

    const step = (now: number) => {
      if (!visible || document.hidden) {
        frame = 0;
        return;
      }
      frame = requestAnimationFrame(step);
      if (now - lastFrame < FRAME_MS - 2) return;
      lastFrame = now;

      if (state.reveal < 1) {
        const progress = reduceMotion.matches
          ? 1
          : Math.min(1, (now - startedAt) / 1100);
        state.reveal = 1 - Math.pow(1 - progress, 3);
      }
      if (reduceMotion.matches) {
        drawDither(state, now);
        return;
      }

      if (now > nextDropAt) {
        nextDropAt = now + 1600 + 2600 * Math.random();
        deposit(
          state,
          state.width * (0.12 + 0.76 * Math.random()),
          state.height * (0.3 + 0.45 * Math.random()),
          0.55,
        );
      }

      diffuseField(state);
      drawDither(state, now);
    };

    const start = () => {
      if (!frame && visible && !document.hidden) {
        lastFrame = 0;
        frame = requestAnimationFrame(step);
      }
    };
    const stop = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
    };
    const refresh = () => {
      setupDither(state);
      if (reduceMotion.matches) drawDither(state, performance.now());
    };

    const point = (event: PointerEvent): [number, number] => {
      const rect = canvas.getBoundingClientRect();
      return [event.clientX - rect.left, event.clientY - rect.top];
    };
    const onPointerMove = (event: PointerEvent) => {
      if (!visible || reduceMotion.matches) return;
      if (
        event.pointerType !== "mouse" &&
        !event.buttons &&
        event.pressure === 0
      ) {
        return;
      }
      const [x, y] = point(event);
      if (y < -20 || y > state.height + 20) {
        prevX = -1;
        return;
      }
      if (prevX >= 0) {
        const distance = Math.hypot(x - prevX, y - prevY);
        const steps = Math.max(1, Math.min(12, Math.round(distance / (2 * state.cell))));
        const strength = Math.min(0.5, 0.06 + 0.012 * distance);
        for (let i = 1; i <= steps; i++) {
          deposit(
            state,
            prevX + ((x - prevX) * i) / steps,
            prevY + ((y - prevY) * i) / steps,
            strength / steps + 0.03,
            1,
          );
        }
      }
      prevX = x;
      prevY = y;
    };
    const onPointerDown = (event: PointerEvent) => {
      if (reduceMotion.matches) return;
      const [x, y] = point(event);
      deposit(state, x, y, 1.6, 3);
      start();
    };
    const onPointerUp = () => {
      prevX = -1;
    };
    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !started) {
        started = true;
        startedAt = performance.now();
        nextDropAt = startedAt + 900;
      }
      if (visible) start();
      else stop();
    });
    intersection.observe(canvas);

    const resize = new ResizeObserver(refresh);
    resize.observe(canvas);
    const theme = new MutationObserver(refresh);
    theme.observe(root, { attributes: true, attributeFilter: ["class"] });
    reduceMotion.addEventListener("change", refresh);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointerdown", onPointerDown);
    document.fonts?.load(`700 100px ${state.fontFamily}`).then(refresh, () => {});

    setupDither(state);

    return () => {
      stop();
      intersection.disconnect();
      resize.disconnect();
      theme.disconnect();
      reduceMotion.removeEventListener("change", refresh);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="block h-[250px] w-full touch-manipulation sm:h-[340px]"
    />
  );
}
