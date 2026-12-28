// Small in-memory sliding-window rate limiter.
//
// State lives in one server instance: it resets on deploy or cold start and
// isn't shared between instances. That stops casual spam; a hard guarantee
// needs a Vercel Firewall rule or a shared store.
export function createRateLimiter(max: number, windowMs: number) {
  const hits = new Map<string, number[]>();

  /** Records an attempt. Returns 0 if allowed, else seconds until retry. */
  return function check(key: string, now = Date.now()): number {
    const cutoff = now - windowMs;

    // Drop expired entries so the map can't grow forever.
    for (const [k, times] of hits) {
      if (times[times.length - 1] <= cutoff) hits.delete(k);
    }

    const recent = (hits.get(key) ?? []).filter((t) => t > cutoff);
    if (recent.length >= max) {
      return Math.ceil((recent[0] + windowMs - now) / 1000);
    }
    hits.set(key, [...recent, now]);
    return 0;
  };
}
