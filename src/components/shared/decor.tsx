import { cn } from "@/lib/utils";

/** A dashed rule that runs the full width of the viewport. */
export function Rule({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none relative left-1/2 h-px w-screen -translate-x-1/2 border-t border-dashed border-border",
        className,
      )}
    />
  );
}

/** Sam's 20px ruled band, bleeding across the whole viewport. */
export function Band({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none relative left-1/2 h-5 w-screen -translate-x-1/2 border-y border-dashed border-border bg-band",
        className,
      )}
    />
  );
}
