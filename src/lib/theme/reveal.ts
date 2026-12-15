import { flushSync } from "react-dom";

/**
 * Circular view-transition reveal for theme changes. The mask uses the
 * `--reveal-x/y/r/feather` custom properties defined in globals.css
 * (`html.theme-reveal::view-transition-new(root)` + `@property --reveal-r`),
 * which is why those rules must stay in CSS.
 */
export function revealTheme(x: number, y: number, apply: () => void) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || reduced) {
    apply();
    return;
  }

  const root = document.documentElement;
  const endRadius =
    Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y)) + 80;
  root.style.setProperty("--reveal-x", `${x}px`);
  root.style.setProperty("--reveal-y", `${y}px`);
  root.style.setProperty("--reveal-feather", "80px");
  root.classList.add("theme-reveal");

  const transition = document.startViewTransition(() => flushSync(apply));
  transition.ready
    .then(() =>
      root.animate(
        { "--reveal-r": ["0px", `${endRadius}px`] },
        {
          duration: 900,
          easing: "cubic-bezier(0.32, 0.72, 0, 1)",
          fill: "forwards",
          pseudoElement: "::view-transition-new(root)",
        },
      ),
    )
    .catch(() => {});
  transition.finished.finally(() => {
    root.classList.remove("theme-reveal");
  });
}
