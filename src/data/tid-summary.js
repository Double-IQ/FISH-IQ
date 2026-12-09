import { describeTidCode } from "./grid-pairing.js";

/**
 * Summarise a sampled GEBCO TID raster without treating its codes as depths.
 * Percentages are based only on valid integer source-class samples.
 */
export function summarizeTidPreview(values, noDataValue = null) {
  if (!values || typeof values[Symbol.iterator] !== "function") {
    throw new TypeError("TID preview values must be an iterable of numeric cells.");
  }

  const counts = new Map();
  let validCount = 0;
  let noDataCount = 0;
  let invalidCount = 0;

  for (const raw of values) {
    const value = Number(raw);
    if (!Number.isFinite(value)) {
      invalidCount += 1;
      continue;
    }
    if (noDataValue !== null && value === noDataValue) {
      noDataCount += 1;
      continue;
    }
    if (!Number.isInteger(value)) {
      invalidCount += 1;
      continue;
    }
    counts.set(value, (counts.get(value) || 0) + 1);
    validCount += 1;
  }

  const categories = [...counts.entries()]
    .map(([code, count]) => ({
      code,
      classification: describeTidCode(code),
      count,
      percent: validCount ? Number((count / validCount * 100).toFixed(2)) : 0
    }))
    .sort((a, b) => b.count - a.count || a.code - b.code);

  return Object.freeze({
    sampleCount: validCount + noDataCount + invalidCount,
    validCount,
    noDataCount,
    invalidCount,
    categories: Object.freeze(categories.map((item) => Object.freeze(item)))
  });
}
