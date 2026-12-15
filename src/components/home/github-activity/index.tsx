"use client";

import { useEffect, useRef, useState } from "react";
import { ActivityCalendar } from "react-activity-calendar";
import { GithubActivitySkeleton } from "@/components/home/github-activity/skeleton";
import {
  CONTRIBUTIONS_CACHE_KEY,
  contributionTheme,
  fetchContributions,
  readContributionsCache,
} from "@/lib/github/contributions";
import { useCachedFetch } from "@/lib/github/use-cached-fetch";

function writeContributionsCache(contributions: Awaited<ReturnType<typeof fetchContributions>>) {
  return { contributions };
}

export function GithubActivity() {
  const [mounted, setMounted] = useState(false);
  const [colorScheme, setColorScheme] = useState<"light" | "dark">("light");
  const scrollerRef = useRef<HTMLDivElement>(null);
  // Public API rate-limits bursts, so retry twice before giving up.
  const { data: contributions, loading } = useCachedFetch({
    cacheKey: CONTRIBUTIONS_CACHE_KEY,
    readCached: readContributionsCache,
    writeCached: writeContributionsCache,
    fetchFresh: fetchContributions,
    retries: 2,
    logLabel: "GitHub contributions fetch failed:",
  });

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const update = () =>
      setColorScheme(root.classList.contains("dark") ? "dark" : "light");

    update();
    const observer = new MutationObserver(update);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const element = scrollerRef.current;
    if (!element) return;

    const scrollToEnd = () => {
      element.scrollLeft = element.scrollWidth;
    };
    const observer = new ResizeObserver(scrollToEnd);

    observer.observe(element);
    scrollToEnd();

    return () => observer.disconnect();
  }, [contributions]);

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
        {mounted && (!loading || contributions) ? (
          <div
            ref={scrollerRef}
            className="flex w-full justify-start overflow-x-auto scroll-smooth scrollbar-hide [-webkit-overflow-scrolling:touch] md:justify-center"
          >
            <div className="flex w-[800px] justify-center p-2 font-sans">
              {contributions && contributions.length > 0 ? (
                <ActivityCalendar
                  data={contributions}
                  colorScheme={colorScheme}
                  theme={contributionTheme}
                  blockSize={11}
                  blockMargin={3}
                  fontSize={13}
                  showColorLegend
                  labels={{
                    totalCount: "{{count}} contributions in the last year",
                  }}
                  maxLevel={4}
                  className="font-sans leading-[1.5]"
                />
              ) : null}
            </div>
          </div>
        ) : (
          <GithubActivitySkeleton />
        )}
      </div>
    </section>
  );
}
