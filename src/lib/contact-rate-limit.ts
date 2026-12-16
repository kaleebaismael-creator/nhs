type RateLimitBucket = {
  count: number;
  expiresAt: number;
};

const buckets = new Map<string, RateLimitBucket>();
const maxTrackedClients = 5_000;

export function checkContactRateLimit(
  clientKey: string,
  now = Date.now(),
) {
  for (const [key, bucket] of buckets) {
    if (bucket.expiresAt <= now) buckets.delete(key);
  }

  const bucket = buckets.get(clientKey);
  if (!bucket) {
    if (buckets.size >= maxTrackedClients) {
      const oldestKey = buckets.keys().next().value;
      if (oldestKey) buckets.delete(oldestKey);
    }
    buckets.set(clientKey, { count: 1, expiresAt: now + 15 * 60 * 1000 });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  if (bucket.count >= 5) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((bucket.expiresAt - now) / 1000)),
    };
  }

  bucket.count += 1;
  return { allowed: true, retryAfterSeconds: 0 };
}
