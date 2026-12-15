import type { SpineFont } from "@/lib/data/albums";

export const SHELF_TRANSITION = {
  duration: 0.38,
  ease: [0.22, 1, 0.36, 1] as const,
};

export const LIFT_TRANSITION = {
  type: "spring",
  stiffness: 340,
  damping: 25,
  mass: 0.7,
} as const;

/** Closed-sleeve hover lift in pixels. */
export const LIFT_AMOUNT = 10;

export const EMPTY_MESSAGE = "More records will find their way here.";

/** Ring drawn on top of the artwork, matching the 1px inset border. */
export const frameClass =
  "after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:shadow-[inset_0_0_0_1px_var(--border)] after:content-['']";

/** Lettering lifted from each sleeve, printed flat onto the spine. */
export const SPINE_FONTS: Record<SpineFont, string> = {
  sans: "font-sans font-light",
  "sans-bold": "font-sans font-bold",
  serif: "font-serif",
  "serif-italic": "font-serif italic",
  mono: "font-mono",
  hand: "font-hand",
};
