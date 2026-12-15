import type { MotionProps, Transition } from "motion/react";

/**
 * Shared entrance motion for the site.
 *
 * Timing is deliberately split per value, which is what makes it feel snappy
 * rather than slow:
 *   - opacity lands first (fast), so nothing lingers as a ghost
 *   - y settles on a critically damped spring, so it stops without wobble
 *
 * Reduced motion: callers gate the reveal with `useReducedMotion()` and skip
 * the hidden state entirely, so no inline transform is left behind.
 */

const MOTION_EASE = [0.22, 1, 0.36, 1] as const;

/** Damping ratio is ~1.03, so `y` never overshoots into a bounce. */
const REVEAL_SPRING = {
  type: "spring",
  stiffness: 420,
  damping: 34,
  mass: 0.7,
} satisfies Transition;

const OPACITY_DURATION = 0.18;

export type RevealOptions = {
  /** Rise distance in px. Keep it small: this is a settle, not a slide. */
  y?: number;
  /** Seconds to hold before starting. Use `revealDelay()` for lists. */
  delay?: number;
  /** Intersection root margin for scroll-triggered reveals. */
  margin?: string;
  /** How much of the element must be visible before it fires. */
  amount?: "some" | "all" | number;
};

type RevealProps = Pick<
  MotionProps,
  "initial" | "animate" | "whileInView" | "viewport" | "transition"
> & {
  "data-reveal": "";
};

function hiddenState(y: number) {
  return { opacity: 0, y };
}

function resolvedState() {
  return { opacity: 1, y: 0 };
}

function revealTransition(delay: number): Transition {
  return {
    default: { ...REVEAL_SPRING, delay },
    opacity: { duration: OPACITY_DURATION, ease: MOTION_EASE, delay },
  };
}

/**
 * Scroll-triggered fade + rise. Fires once.
 */
export function reveal({
  y = 8,
  delay = 0,
  margin = "-40px",
  amount,
}: RevealOptions = {}): RevealProps {
  return {
    "data-reveal": "",
    initial: hiddenState(y),
    whileInView: resolvedState(),
    viewport: { once: true, margin, amount },
    transition: revealTransition(delay),
  };
}

/**
 * Capped stagger for lists. Without the cap a long list leaves the last item
 * waiting a second to appear, which reads as sluggish.
 */
export function revealDelay(index: number, step = 0.04, max = 0.2) {
  return Math.min(index * step, max);
}
