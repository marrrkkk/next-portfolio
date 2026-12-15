"use client";

import { useEffect, useState } from "react";
import { isFresh, readCache, writeCache } from "@/lib/github/cache";
import { GITHUB_CACHE_TTL } from "@/lib/github/config";

type Options<T> = {
  cacheKey: string;
  /** Extracts (and validates) the payload from a parsed cache entry. */
  readCached: (parsed: Record<string, unknown>) => T | null;
  /** Serialises a fresh payload for storage. */
  writeCached: (value: T) => Record<string, unknown>;
  /** Fetches and validates fresh data; throw to trigger a retry. */
  fetchFresh: () => Promise<T>;
  /** Extra retries after the first failure (public APIs rate-limit bursts). */
  retries: number;
  ttl?: number;
  logLabel: string;
};

/**
 * Cache-then-fetch loading shared by the GitHub widgets: show a fresh
 * cached payload immediately, refresh it in the background once stale,
 * and retry transient failures with backoff before giving up (keeping
 * any stale payload on screen).
 */
export function useCachedFetch<T>({
  cacheKey,
  readCached,
  writeCached,
  fetchFresh,
  retries,
  ttl = GITHUB_CACHE_TTL,
  logLabel,
}: Options<T>) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    let retryTimer: ReturnType<typeof setTimeout> | undefined;

    async function load(attempt = 0) {
      try {
        const value = await fetchFresh();
        if (cancelled) return;
        setData(value);
        setLoading(false);
        writeCache(cacheKey, { ...writeCached(value), timestamp: Date.now() });
      } catch (error) {
        if (cancelled) return;
        if (attempt < retries) {
          retryTimer = setTimeout(() => void load(attempt + 1), 1500 * (attempt + 1));
          return;
        }
        console.warn(logLabel, error);
        setLoading(false);
      }
    }

    const timer = setTimeout(() => {
      if (cancelled) return;
      const cached = readCache<T>(cacheKey, readCached);
      if (cached) {
        setData(cached.value);
        setLoading(false);
        if (isFresh(cached.timestamp, ttl)) return;
      }
      void load();
    }, 0);

    return () => {
      cancelled = true;
      clearTimeout(timer);
      if (retryTimer) clearTimeout(retryTimer);
    };
  }, [cacheKey, fetchFresh, readCached, retries, ttl, writeCached, logLabel]);

  return { data, loading };
}
