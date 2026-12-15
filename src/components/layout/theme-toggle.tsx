"use client";

import { useId, useSyncExternalStore } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useTheme } from "next-themes";
import { revealTheme } from "@/lib/theme/reveal";
import { cn } from "@/lib/utils";

const SPRING = { type: "spring", visualDuration: 0.4, bounce: 0 } as const;
const RAY_EASE: [number, number, number, number] = [0.23, 1, 0.32, 1];

const SUN_RAYS = { inner: 7.5, outer: 10 };
const MOON_RAYS = { inner: 3.5, outer: 5 };

// The mask cut-out travels radially outward along a -5deg ray:
// at distance 7.5 it bites a crescent out of the disc (moon),
// at distance 20 it no longer overlaps the sun core (sun).
const maskPosition = (distance: number) => ({
  cx: 12 + distance * Math.cos((-5 * Math.PI) / 180),
  cy: 12 + distance * Math.sin((-5 * Math.PI) / 180),
});
const LIGHT_MASK = maskPosition(20);
const DARK_MASK = maskPosition(7.5);

const RAYS = Array.from({ length: 8 }, (_, index) => {
  const angle = (index * Math.PI) / 4;
  return { cos: Math.cos(angle), sin: Math.sin(angle) };
});

function MorphThemeButton({
  dark,
  onChange,
  label,
}: {
  dark: boolean;
  onChange: (nextDark: boolean) => void;
  label: string;
}) {
  const reduced = useReducedMotion();
  const maskId = `moon-${useId().replace(/[^\w-]/g, "")}`;
  const transition = reduced ? { duration: 0 } : SPRING;

  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={dark}
      onClick={() => onChange(!dark)}
      className={cn(
        "relative flex size-8 touch-manipulation items-center justify-center rounded-full bg-transparent text-muted-foreground shadow-none outline-hidden select-none transition-[scale,background-color] duration-150 ease-out hover:bg-hover hover:text-foreground active:scale-[0.96] motion-reduce:transition-[background-color]",
        "focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-foreground [&_svg]:size-[18px]",
      )}
    >
      <motion.svg
        aria-hidden
        viewBox="0 0 24 24"
        className="size-5"
        initial={false}
        animate={{ rotate: dark ? -40 : 0 }}
        transition={transition}
      >
        <defs>
          <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
            <rect width="24" height="24" fill="white" />
            <motion.circle
              r={7.5}
              fill="black"
              initial={false}
              animate={dark ? DARK_MASK : LIGHT_MASK}
              transition={transition}
            />
          </mask>
        </defs>
        <motion.circle
          cx={12}
          cy={12}
          fill="currentColor"
          mask={`url(#${maskId})`}
          initial={false}
          animate={{ r: dark ? 8 : 4.5 }}
          transition={transition}
        />
        <g stroke="currentColor" strokeWidth={2} strokeLinecap="round">
          {RAYS.map((ray, index) => {
            const { inner, outer } = dark ? MOON_RAYS : SUN_RAYS;
            const delay = reduced
              ? 0
              : dark
                ? 0.018 * index
                : 0.06 + (RAYS.length - 1 - index) * 0.018;
            return (
              <motion.line
                key={index}
                initial={false}
                animate={{
                  x1: 12 + ray.cos * inner,
                  y1: 12 + ray.sin * inner,
                  x2: 12 + ray.cos * outer,
                  y2: 12 + ray.sin * outer,
                  opacity: dark ? 0 : 1,
                }}
                transition={{
                  ...transition,
                  delay,
                  opacity: { duration: dark ? 0.12 : 0.18, ease: RAY_EASE, delay },
                }}
              />
            );
          })}
        </g>
      </motion.svg>
    </button>
  );
}

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  if (!mounted) {
    return <span className="size-8" aria-hidden />;
  }

  const dark = resolvedTheme === "dark";

  return (
    <MorphThemeButton
      dark={dark}
      label={dark ? "Switch to light theme" : "Switch to dark theme"}
      onChange={(nextDark) => {
        const next = nextDark ? "dark" : "light";
        const active = document.activeElement;
        const target =
          active?.matches("button[aria-pressed]")
            ? active
            : [...document.querySelectorAll("header button[aria-pressed]")].find(
                (el) => el.getBoundingClientRect().width > 0,
              );
        if (!target) {
          setTheme(next);
          return;
        }
        const rect = target.getBoundingClientRect();
        revealTheme(rect.left + rect.width / 2, rect.top + rect.height / 2, () =>
          setTheme(next),
        );
      }}
    />
  );
}
