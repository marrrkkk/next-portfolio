"use client";

import { useState } from "react";
import { frameClass } from "@/components/home/album-shelf/constants";
import type { Album } from "@/lib/data/albums";
import { cn } from "@/lib/utils";

export function Sleeve({ album }: { album: Album }) {
  const [failed, setFailed] = useState(false);

  return (
    <span
      className={cn(
        "absolute inset-0 block overflow-hidden rounded-r-[calc(var(--radius-sm,0.25rem)/2)] bg-card",
        frameClass,
      )}
    >
      {failed ? (
        <span className="flex h-full flex-col items-center justify-center gap-2 bg-secondary p-4 text-center">
          <span className="font-serif text-2xl leading-tight text-secondary-foreground">
            {album.title}
          </span>
          <span className="font-mono text-[11px] text-muted-foreground">
            {album.artist} · {album.year}
          </span>
        </span>
      ) : (
        // Local artwork served as-is (not through the image optimizer):
        // pixel-identical to the original delivery. See
        // docs/shrike-1.8.0-analysis.md (verification).
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={album.cover}
          alt={`${album.title} by ${album.artist}`}
          width={600}
          height={600}
          loading="lazy"
          decoding="async"
          className="block h-full w-full object-cover"
          onError={() => setFailed(true)}
        />
      )}
      <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-black/70 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-white/90">
        <span className="truncate">{album.artist}</span>
        <span className="shrink-0 tabular-nums">{album.year}</span>
      </span>
    </span>
  );
}
