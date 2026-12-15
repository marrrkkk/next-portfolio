"use client";

import dynamic from "next/dynamic";
import type { Album } from "@/lib/data/albums";
import { useNearViewport } from "@/lib/hooks/use-near-viewport";

const AlbumShelf = dynamic(
  () => import("@/components/home/album-shelf/index").then((m) => m.AlbumShelf),
  {
    ssr: false,
    loading: () => <AlbumShelfFallback />,
  },
);

function AlbumShelfFallback() {
  return (
    <div
      role="group"
      aria-label="Album shelf"
      className="mx-auto pt-2 pb-6 [--book-scale:1] max-[479px]:pt-7 max-[479px]:[--book-scale:0.78]"
    >
      <div className="relative">
        <div className="mx-auto flex w-max min-h-[calc(320px*var(--book-scale))] items-end gap-[3px] px-8 pt-6 max-[479px]:gap-[2px] max-[479px]:px-6" />
      </div>
      <div
        aria-hidden="true"
        className="mx-6 h-2 rounded-[0.5rem] bg-border max-[479px]:mx-0 max-[479px]:rounded-[0.45rem]"
      />
    </div>
  );
}

/** Shelf artwork + motion load near the viewport. */
export function LazyAlbumShelf({
  albums,
  label,
  revealOnScroll,
}: {
  albums: readonly Album[];
  label?: string;
  revealOnScroll?: boolean;
}) {
  const [ref, near] = useNearViewport<HTMLDivElement>();
  return (
    <div ref={ref}>
      {near ? (
        <AlbumShelf albums={albums} label={label} revealOnScroll={revealOnScroll} />
      ) : (
        <AlbumShelfFallback />
      )}
    </div>
  );
}
