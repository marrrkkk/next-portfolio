"use client";

import { GitMerge } from "lucide-react";
import { ExperienceList } from "@/components/experience/experience-list";
import { RecentPullRequestsSkeleton } from "@/components/home/recent-pull-requests/skeleton";
import {
  RECENT_PRS_CACHE_KEY,
  fetchRecentPrs,
  readRecentPrsCache,
} from "@/lib/github/recent-prs";
import { useCachedFetch } from "@/lib/github/use-cached-fetch";

function writeRecentPrsCache(groups: Awaited<ReturnType<typeof fetchRecentPrs>>) {
  return { groups };
}

export function RecentPullRequests() {
  const { data: groups, loading } = useCachedFetch({
    cacheKey: RECENT_PRS_CACHE_KEY,
    readCached: readRecentPrsCache,
    writeCached: writeRecentPrsCache,
    fetchFresh: fetchRecentPrs,
    retries: 1,
    logLabel: "Recent pull requests fetch failed:",
  });

  if (!loading && !groups) return null;

  const showSkeleton = !groups;

  return (
    <section className="w-full px-5 sm:px-6" aria-label="Recent pull requests">
      <div className="flex flex-col gap-6">
        <div className="flex h-9 items-center gap-2 border-b border-dashed border-border font-sans text-[13px] text-muted-foreground">
          <GitMerge className="size-4" strokeWidth={1.8} />
          Recent Pull Requests
        </div>

        <div className="pb-2">
          {groups && !showSkeleton ? (
            <ExperienceList groups={groups} />
          ) : (
            <RecentPullRequestsSkeleton />
          )}
        </div>
      </div>
    </section>
  );
}
