export interface RateLimitPolicy {
  max: number;
  windowMs: number;
}

interface Bucket {
  hits: number[];
}

export class MemoryRateLimiter {
  private readonly buckets = new Map<string, Bucket>();

  constructor(private readonly policy: RateLimitPolicy) {}

  consume(key: string, now = Date.now()): boolean {
    const bucket = this.buckets.get(key) ?? { hits: [] };
    const floor = now - this.policy.windowMs;
    bucket.hits = bucket.hits.filter((t) => t >= floor);

    if (bucket.hits.length >= this.policy.max) {
      this.buckets.set(key, bucket);
      return false;
    }

    bucket.hits.push(now);
    this.buckets.set(key, bucket);
    return true;
  }
}
