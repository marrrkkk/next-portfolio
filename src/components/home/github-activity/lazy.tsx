"use client";

import dynamic from "next/dynamic";
import { GithubActivitySkeleton } from "@/components/home/github-activity/skeleton";
import { useNearViewport } from "@/lib/hooks/use-near-viewport";

const GithubActivity = dynamic(
  () => import("@/components/home/github-activity/index").then((m) => m.GithubActivity),
  {
    ssr: false,
    loading: () => <GithubActivityFallback />,
  },
);

function GithubActivityFallback() {
  return (
    <section className="relative h-57 w-full px-3">
      <div className="flex h-12 w-full items-center">
        <h2 className="font-serif text-3xl">GitHub Activity</h2>
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute top-12 left-1/2 h-px w-screen -translate-x-1/2 border-t border-dashed border-border"
      />
      <div className="mt-2">
        <GithubActivitySkeleton />
      </div>
    </section>
  );
}

/** The activity calendar (and its data library) loads near the viewport. */
export function LazyGithubActivity() {
  const [ref, near] = useNearViewport<HTMLDivElement>();
  return (
    <div ref={ref}>{near ? <GithubActivity /> : <GithubActivityFallback />}</div>
  );
}
