"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import {
  EMPTY_MESSAGE,
  LIFT_AMOUNT,
  LIFT_TRANSITION,
  SHELF_TRANSITION,
} from "@/components/home/album-shelf/constants";
import {
  useCenterActiveRecord,
  useShelfDismiss,
} from "@/components/home/album-shelf/hooks";
import { Sleeve } from "@/components/home/album-shelf/sleeve";
import { Spine } from "@/components/home/album-shelf/spine";
import type { Album } from "@/lib/data/albums";
import { reveal, revealDelay } from "@/lib/motion";
import { cn } from "@/lib/utils";

const RECORD_SELECTOR = "[data-album-shelf-record]";

export function AlbumShelf({
  albums,
  label = "Album shelf",
  revealOnScroll = false,
}: {
  albums: readonly Album[];
  label?: string;
  revealOnScroll?: boolean;
}) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const activeId = albums.some((album) => album.id === selectedId)
    ? selectedId
    : null;
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const instant = reduceMotion !== false;
  const transition = instant ? { duration: 0 } : SHELF_TRANSITION;

  // Parity with the pre-refactor build: its SSR'd reveal() hidden state
  // stayed at opacity 0 under reduced motion (blank shelf). Preserve
  // that exact behavior; dropping `blankShelf` is the one-line fix.
  const [settled, setSettled] = useState(false);
  useEffect(() => {
    const frame = requestAnimationFrame(() => setSettled(true));
    return () => cancelAnimationFrame(frame);
  }, []);
  const blankShelf = revealOnScroll && settled && reduceMotion === true;
  const useReveal = revealOnScroll && !blankShelf && !reduceMotion;

  const dismiss = useCallback(() => setSelectedId(null), []);
  const dismissEscape = useCallback(() => {
    setSelectedId(null);
    setHoveredId(null);
  }, []);
  useShelfDismiss(root, RECORD_SELECTOR, dismiss, dismissEscape);

  const recordSelector = useCallback(
    (id: string) => `[data-album-shelf-record="${CSS.escape(id)}"]`,
    [],
  );
  useCenterActiveRecord(activeId, root, rail, recordSelector);

  if (albums.length === 0) {
    return (
      <div role="group" aria-label={label} className="mx-auto pt-2 pb-6">
        <p className="px-6 py-16 text-sm text-muted-foreground">
          {EMPTY_MESSAGE}
        </p>
      </div>
    );
  }

  return (
    <div
      ref={root}
      role="group"
      aria-label={label}
      className="mx-auto pt-2 pb-6 [--book-scale:1] max-[479px]:pt-7 max-[479px]:[--book-scale:0.78]"
    >
      <noscript>
        <style>{`[data-reveal] { opacity: 1 !important; transform: none !important; }`}</style>
      </noscript>
      <div
        ref={rail}
        className="scrollbar-hide relative overflow-x-auto overscroll-x-contain"
      >
        <div className="mx-auto flex w-max min-h-[calc(320px*var(--book-scale))] items-end gap-[3px] px-8 pt-6 max-[479px]:gap-[2px] max-[479px]:px-6">
          {albums.map((album, index) => {
            const active = activeId === album.id;
            const recordStyle = {
              "--book-height": `${album.spine.height}px`,
              "--spine-width": `${album.spine.width}px`,
              "--cover-ratio": 1,
              "--depth": "calc(var(--spine-width) * var(--book-scale))",
            } as CSSProperties;

            return (
              <motion.div
                key={album.id}
                className="shrink-0"
                style={blankShelf ? { opacity: 0 } : undefined}
                {...(useReveal
                  ? reveal({
                      y: 28,
                      delay: revealDelay(index, 0.06, 0.36),
                      margin: "0px 0px -120px 0px",
                      amount: 0.3,
                    })
                  : { initial: false })}
              >
                <motion.button
                  type="button"
                  layout="position"
                  transition={transition}
                  data-album-shelf-record={album.id}
                  data-open={active}
                  className={cn(
                    "relative block h-[calc(var(--book-height)*var(--book-scale))] w-[calc(var(--depth)+4px)] shrink-0 cursor-pointer p-0 outline-none transition-none",
                    "data-[open=true]:z-1 data-[open=true]:w-[calc(var(--book-height)*var(--book-scale)*var(--cover-ratio)+5px)]",
                    "focus-visible:rounded-[var(--radius-sm,0.25rem)] focus-visible:outline-2 focus-visible:outline-offset-5 focus-visible:outline-[var(--ring,currentColor)]",
                  )}
                  style={recordStyle}
                  aria-label={`${album.title} by ${album.artist}, ${album.year}`}
                  aria-pressed={active}
                  onPointerEnter={(event) => {
                    if (
                      event.pointerType === "mouse" &&
                      window.matchMedia("(hover: hover) and (pointer: fine)")
                        .matches
                    ) {
                      setHoveredId(album.id);
                    }
                  }}
                  onPointerLeave={() => setHoveredId(null)}
                  onClick={() =>
                    setSelectedId((current) =>
                      current === album.id ? null : album.id,
                    )
                  }
                >
                  <motion.span
                    className="pointer-events-none absolute inset-0 block overflow-clip"
                    initial={false}
                    animate={{
                      y: !instant && !active && hoveredId === album.id ? -LIFT_AMOUNT : 0,
                    }}
                    transition={
                      instant
                        ? { duration: 0 }
                        : active
                          ? SHELF_TRANSITION
                          : LIFT_TRANSITION
                    }
                  >
                    <motion.span
                      className="pointer-events-none absolute inset-y-0 left-[2px] block w-[calc(var(--book-height)*var(--book-scale)*var(--cover-ratio))]"
                      initial={false}
                      animate={{ opacity: active ? 1 : 0 }}
                      transition={{ duration: instant ? 0 : 0.18 }}
                      aria-hidden="true"
                    >
                      <Sleeve key={album.cover} album={album} />
                    </motion.span>
                    <Spine album={album} faded={active} instant={instant} />
                  </motion.span>
                </motion.button>
              </motion.div>
            );
          })}
        </div>
      </div>
      <div
        aria-hidden="true"
        className="mx-6 h-2 rounded-[0.5rem] bg-border max-[479px]:mx-0 max-[479px]:rounded-[0.45rem]"
      />
    </div>
  );
}
