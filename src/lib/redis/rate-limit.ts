import { cacheService } from "./client";

export async function rateLimit(
  identifier: string,
  limit: number = 60,
  windowSeconds: number = 60
): Promise<{ success: boolean; remaining: number }> {
  const key = `ratelimit:${identifier}`;
  const currentVal = await cacheService.get(key);

  if (!currentVal) {
    await cacheService.set(key, "1", windowSeconds);
    return { success: true, remaining: limit - 1 };
  }

  const count = parseInt(currentVal, 10);
  if (count >= limit) {
    return { success: false, remaining: 0 };
  }

  await cacheService.set(key, (count + 1).toString(), windowSeconds);
  return { success: true, remaining: limit - (count + 1) };
}
