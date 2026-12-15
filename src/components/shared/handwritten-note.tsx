import { cn } from "@/lib/utils";

interface HandwrittenNoteProps {
  text: string;
  side?: "left" | "right";
  className?: string;
}

/**
 * Margin note from akoder.xyz, reproduced with its exact Caveat font,
 * 1.5rem type, 9rem column and hand-drawn arrow geometry. `side` mirrors the
 * source's left/right variants: the arrow always points at the content.
 */
export function HandwrittenNote({
  text,
  side = "right",
  className,
}: HandwrittenNoteProps) {
  const onLeft = side === "left";

  return (
    <aside
      aria-label={text}
      data-side={side}
      className={cn(
        "font-note pointer-events-none absolute top-4 [z-index:1] hidden w-36 flex-col items-center justify-end gap-[0.125rem] text-center font-normal tracking-normal text-[1.5rem] leading-[1.1] text-muted-foreground xl:flex",
        onLeft ? "right-[calc(100%+1.5rem)]" : "left-[calc(100%+1.5rem)]",
        className,
      )}
    >
      <span
        className={cn(
          "whitespace-pre-line",
          onLeft ? "[transform:rotate(-4deg)]" : "[transform:rotate(4deg)]",
        )}
      >
        {text}
      </span>
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 72 52"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.25}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={cn(
          "h-[3.25rem] w-[4.5rem] shrink-0",
          onLeft ? "self-end" : "self-start [transform:scaleX(-1)]",
        )}
      >
        <path d="M12 4C8 22 24 41 59 38M50 30C53 34 57 37 61 38C57 40 53 42 49 46" />
      </svg>
    </aside>
  );
}
