type RateEntry = { count: number; resetAt: number };

const globalStore = globalThis as unknown as { rateLimit?: Map<string, RateEntry> };

const store = globalStore.rateLimit ?? new Map<string, RateEntry>();
if (!globalStore.rateLimit) globalStore.rateLimit = store;

export function rateLimit(key: string, limit = 10, windowMs = 60_000) {
  const now = Date.now();
  const existing = store.get(key);

  if (!existing || existing.resetAt <= now) {
    store.set(key, { count: 1, resetAt: now + windowMs });
    return { ok: true, remaining: limit - 1, resetAt: now + windowMs };
  }

  if (existing.count >= limit) {
    return { ok: false, remaining: 0, resetAt: existing.resetAt };
  }

  existing.count += 1;
  store.set(key, existing);
  return { ok: true, remaining: limit - existing.count, resetAt: existing.resetAt };
}
