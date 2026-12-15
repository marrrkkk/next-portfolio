export type CacheEntry<T> = {
  value: T;
  timestamp: number;
};

/**
 * Reads a `{ timestamp, ... }` localStorage entry and extracts the payload
 * with `pick`. Returns null for missing, malformed, or empty payloads.
 * Storage may be unavailable (private mode, quota), treated as a miss.
 */
export function readCache<T>(
  key: string,
  pick: (parsed: Record<string, unknown>) => T | null,
): CacheEntry<T> | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Record<string, unknown> | null;
    if (!parsed || typeof parsed !== "object") return null;
    const value = pick(parsed);
    if (value === null) return null;
    return {
      value,
      timestamp: typeof parsed.timestamp === "number" ? parsed.timestamp : 0,
    };
  } catch {
    return null;
  }
}

export function writeCache(key: string, payload: Record<string, unknown>) {
  try {
    localStorage.setItem(key, JSON.stringify(payload));
  } catch {
    /* storage may be unavailable */
  }
}

export function isFresh(timestamp: number, ttl: number) {
  return Date.now() - timestamp < ttl;
}
