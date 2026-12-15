"use client";

import { useMemo, useState } from "react";
import {
  techIconHover,
  techIconSizeOverrides,
  techIcons,
} from "@/components/home/tech-stack/icons";
import { TECH_NOTES, useNoteSynth } from "@/components/home/tech-stack/synth";
import { techStack, type TechCategory } from "@/lib/data/tech-stack";
import { cn } from "@/lib/utils";

const filters = [
  { id: "all", label: "All" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "ai", label: "AI" },
  { id: "tools", label: "Tools" },
] as const;

type Filter = (typeof filters)[number]["id"];

export function TechStack() {
  const [filter, setFilter] = useState<Filter>("all");
  const play = useNoteSynth();

  const items = useMemo(
    () =>
      filter === "all"
        ? techStack
        : techStack.filter((item) =>
            item.categories.includes(filter as TechCategory),
          ),
    [filter],
  );

  return (
    <section className="relative min-h-74 w-full px-3 md:min-h-48 lg:min-h-60">
      <div className="flex h-auto w-full flex-col justify-between gap-3 pb-2 sm:h-12 sm:flex-row sm:items-center md:pb-0">
        <div className="flex flex-row items-baseline gap-2">
          <h2 className="font-serif text-3xl">Tech Stack</h2>
          <span className="select-none font-mono text-[10px] text-neutral-500 dark:text-neutral-400">
            <span className="hidden lg:inline">( hover to play )</span>
            <span className="inline lg:hidden">( click to play )</span>
          </span>
        </div>

        <div className="hidden flex-wrap gap-1 sm:flex">
          {filters.map(({ id, label }) => {
            const active = filter === id;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  play();
                  setFilter(id);
                }}
                className={cn(
                  "cursor-pointer rounded-sm border px-2.5 py-1 font-sans text-xs font-semibold transition-all duration-200",
                  active
                    ? "scale-[1.02] border-neutral-200 bg-black/4 font-bold text-black shadow-xs inset-shadow-xs inset-shadow-white dark:border-neutral-800 dark:bg-white/4 dark:text-white dark:inset-shadow-white/5"
                    : "border-transparent text-neutral-500 hover:bg-black/5 dark:text-neutral-400 dark:hover:bg-white/5",
                )}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute top-11 left-1/2 h-px w-screen -translate-x-1/2 border-t border-dashed border-border sm:top-12"
      />

      <div className="mt-4 flex min-h-49 w-full flex-wrap items-start gap-2 pb-6 md:min-h-30 lg:min-h-44">
        <div className="flex w-full flex-wrap items-start gap-1 sm:gap-2">
          {items.map((item, index) => {
            const Icon = techIcons[item.icon];
            return (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group"
                onMouseEnter={() => {
                  if (window.matchMedia("(hover: hover)").matches) {
                    play(TECH_NOTES[index % TECH_NOTES.length], 0.08);
                  }
                }}
                onClick={(event) => {
                  if (window.matchMedia("(hover: none)").matches) {
                    event.preventDefault();
                    play(TECH_NOTES[index % TECH_NOTES.length], 0.08);
                  }
                }}
              >
                <div className="flex h-7 w-auto cursor-pointer items-center gap-1.5 rounded-sm border border-dotted border-neutral-300 bg-black/5 pr-3 pl-2 text-neutral-600 transition-all duration-100 hover:bg-black/8 hover:text-black dark:border-border dark:bg-white/2 dark:text-neutral-400 dark:hover:bg-white/4 dark:hover:text-white">
                  {Icon ? (
                    <Icon
                      aria-hidden
                      className={cn(
                        "shrink-0 transition-colors duration-200",
                        techIconSizeOverrides[item.icon] ?? "text-[14px]",
                        techIconHover[item.icon],
                      )}
                    />
                  ) : null}
                  <p className="font-sans text-[11px] tracking-[0.09em] sm:text-sm sm:tracking-[0.03em]">
                    {item.name}
                  </p>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
