import { sleep } from "./sleep";

export async function retry<T>(
  operation: (attemptCount: number) => Promise<T>,
  {
    delaysMs,
    maxAttempt = 3,
  }: {
    delaysMs: number | ((attemptCount: number) => number);
    maxAttempt?: number;
  },
): Promise<T> {
  if (!Number.isSafeInteger(maxAttempt) || maxAttempt < 1) {
    throw new RangeError("maxAttempt must be a positive integer.");
  }

  for (let attemptCount = 1; ; attemptCount += 1) {
    try {
      return await operation(attemptCount);
    } catch (error) {
      if (attemptCount === maxAttempt) throw error;

      const delay = typeof delaysMs === "number" ? delaysMs : delaysMs(attemptCount);
      await sleep(delay);
    }
  }
}
