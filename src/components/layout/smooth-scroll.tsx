"use client";

import type { ReactNode } from "react";
import { ReactLenis } from "lenis/react";

/**
 * Smooth scrolling, matching marwieang.com's ReactLenis setup
 * (verified via REA bundle inspection): library defaults,
 * lerp 0.1 (smooth but responsive), smoothWheel, autoRaf,
 * reduced-motion respected. `anchors` additionally smooths our
 * same-page hash navigation (#experience / #projects).
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <ReactLenis
      root
      options={{ lerp: 0.1, smoothWheel: true, anchors: true }}
    >
      {children}
    </ReactLenis>
  );
}
