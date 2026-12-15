"use client";

import dynamic from "next/dynamic";
import { GitMerge } from "lucide-react";
import { RecentPullRequestsSkeleton } from "@/components/home/recent-pull-requests/skeleton";
import { useNearViewport } from "@/lib/hooks/use-near-viewport";

const RecentPullRequests = dynamic(
  () =>
    import("@/components/home/recent-pull-requests/index").then(
      (m) => m.RecentPullRequests,
    ),
  {
    ssr: false,
    loading: () => <RecentPullRequestsFallback />,
  },
);

function RecentPullRequestsFallback() {
  return (
    <section className="w-full px-5 sm:px-6" aria-label="Recent pull requests">
      <div className="flex flex-col gap-6">
        <div className="flex h-9 items-center gap-2 border-b border-dashed border-border font-sans text-[13px] text-muted-foreground">
          <GitMerge className="size-4" strokeWidth={1.8} />
          Recent Pull Requests
        </div>
        <div className="pb-2">
          <RecentPullRequestsSkeleton />
        </div>
      </div>
    </section>
  );
}

/** Pull-request list + its fetch logic loads near the viewport. */
export function LazyRecentPullRequests() {
  const [ref, near] = useNearViewport<HTMLDivElement>();
  return (
    <div ref={ref}>
      {near ? <RecentPullRequests /> : <RecentPullRequestsFallback />}
    </div>
  );
}
