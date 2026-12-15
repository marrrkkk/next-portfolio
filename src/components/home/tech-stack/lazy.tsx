"use client";

import dynamic from "next/dynamic";
import { useNearViewport } from "@/lib/hooks/use-near-viewport";

const TechStack = dynamic(
  () => import("@/components/home/tech-stack/index").then((m) => m.TechStack),
  {
    ssr: false,
    loading: () => <TechStackFallback />,
  },
);

function TechStackFallback() {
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
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute top-11 left-1/2 h-px w-screen -translate-x-1/2 border-t border-dashed border-border sm:top-12"
      />
    </section>
  );
}

/** Icon set + synth load near the viewport. */
export function LazyTechStack() {
  const [ref, near] = useNearViewport<HTMLDivElement>();
  return <div ref={ref}>{near ? <TechStack /> : <TechStackFallback />}</div>;
}
