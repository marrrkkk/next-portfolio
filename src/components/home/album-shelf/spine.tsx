import type { CSSProperties } from "react";
import { motion } from "motion/react";
import {
  SPINE_FONTS,
  frameClass,
} from "@/components/home/album-shelf/constants";
import type { Album } from "@/lib/data/albums";
import { cn } from "@/lib/utils";

/**
 * Closed-sleeve face. Accent/ink are per-album runtime data, so they are
 * passed through CSS custom properties and consumed by Tailwind colours.
 */
export function Spine({
  album,
  faded,
  instant,
}: {
  album: Album;
  faded: boolean;
  instant: boolean;
}) {
  const style = {
    "--album-accent": album.accent,
    "--album-ink": album.ink,
  } as CSSProperties;

  return (
    <motion.span
      className={cn(
        "pointer-events-none absolute inset-y-0 left-[2px] block w-[var(--depth)] overflow-hidden rounded-[calc(var(--radius-sm,0.25rem)/2)] bg-[var(--album-accent)] text-[var(--album-ink)]",
        frameClass,
      )}
      style={style}
      initial={false}
      animate={{ opacity: faded ? 0 : 1 }}
      transition={{ duration: instant ? 0 : 0.18 }}
      aria-hidden="true"
    >
      {/* Fine dot grain reads as printed card, not a glossy edge. */}
      <span className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:radial-gradient(currentColor_0.5px,transparent_0.5px)] [background-size:3px_3px]" />
      <span className="absolute inset-0 flex items-center justify-center overflow-hidden px-[calc(8px*var(--book-scale))]">
        <span className="block max-h-full overflow-hidden whitespace-nowrap text-[length:calc(10px*var(--book-scale))] leading-none tracking-[0.06em] [writing-mode:vertical-rl] [transform:rotate(180deg)]">
          <span className={SPINE_FONTS[album.artistFont]}>
            {album.spineArtist ?? album.artist}
          </span>
          {(album.spineSep ?? "·") && (
            <span className="mx-[calc(4px*var(--book-scale))] opacity-60">
              {album.spineSep ?? "·"}
            </span>
          )}
          <span className={SPINE_FONTS[album.titleFont]}>
            {album.spineTitle ?? album.title}
          </span>
        </span>
      </span>
      <span className="absolute top-[calc(12px*var(--book-scale))] right-[calc(3px*var(--book-scale))] font-mono text-[length:calc(6px*var(--book-scale))] leading-none tracking-[0.12em] opacity-60 [writing-mode:vertical-rl] [transform:rotate(180deg)]">
        {album.year}
      </span>
      <span className="absolute right-[calc(3px*var(--book-scale))] bottom-[calc(12px*var(--book-scale))] font-mono text-[length:calc(6px*var(--book-scale))] leading-none tracking-[0.12em] opacity-60 [writing-mode:vertical-rl] [transform:rotate(180deg)]">
        {album.label}
      </span>
    </motion.span>
  );
}
