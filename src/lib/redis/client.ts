import Redis from "ioredis";

const redisUrl = process.env.REDIS_URL || "redis://localhost:6379";

let redis: Redis | null = null;
let isRedisAvailable = false;

try {
  redis = new Redis(redisUrl, {
    maxRetriesPerRequest: 1,
    retryStrategy() {
      // Don't spam retries if redis is not running locally
      return null;
    },
    lazyConnect: true,
  });

  redis.connect().then(() => {
    isRedisAvailable = true;
  }).catch(() => {
    isRedisAvailable = false;
  });
} catch {
  isRedisAvailable = false;
}

// In-memory fallback map for when local Redis is not active
const memoryCache = new Map<string, { val: string; exp: number }>();

export const cacheService = {
  async get(key: string): Promise<string | null> {
    if (isRedisAvailable && redis) {
      try {
        return await redis.get(key);
      } catch {
        // Fallback to memory
      }
    }
    const item = memoryCache.get(key);
    if (!item) return null;
    if (Date.now() > item.exp) {
      memoryCache.delete(key);
      return null;
    }
    return item.val;
  },

  async set(key: string, value: string, ttlSeconds: number = 300): Promise<void> {
    if (isRedisAvailable && redis) {
      try {
        await redis.set(key, value, "EX", ttlSeconds);
        return;
      } catch {
        // Fallback to memory
      }
    }
    memoryCache.set(key, { val: value, exp: Date.now() + ttlSeconds * 1000 });
  },

  async del(key: string): Promise<void> {
    if (isRedisAvailable && redis) {
      try {
        await redis.del(key);
      } catch {}
    }
    memoryCache.delete(key);
  },
};
