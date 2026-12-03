/**
 * Small provider adapter contract. Implementations own native file/API parsing;
 * the rest of FishIQ receives validated descriptors and canonical records.
 */

import { validateDatasetDescriptor } from "./provider-contract.js";

export function createProviderAdapter({ providerId, describe, read }) {
  if (typeof providerId !== "string" || !providerId.trim()) throw new TypeError("providerId is required.");
  if (typeof describe !== "function" || typeof read !== "function") {
    throw new TypeError("An adapter requires describe() and read() functions.");
  }
  return Object.freeze({
    providerId,
    async inspect(source) {
      const descriptor = await describe(source);
      if (descriptor.providerId !== providerId) {
        throw new Error("Adapter descriptor providerId does not match the adapter.");
      }
      const result = validateDatasetDescriptor(descriptor);
      if (!result.valid) throw new Error(`Invalid dataset descriptor: ${result.errors.join(" ")}`);
      return descriptor;
    },
    async read(source, descriptor) {
      const records = await read(source, descriptor);
      if (!Array.isArray(records)) throw new TypeError("Adapter read() must return an array of canonical records.");
      return records;
    }
  });
}

/**
 * Canonical point record. Depth remains in source units/convention until an
 * explicit, recorded transformation is applied.
 */
export function createCanonicalSounding({ longitude, latitude, depth, timestamp = null, quality = null, sourceRef }) {
  if (![longitude, latitude, depth].every(Number.isFinite)) {
    throw new TypeError("Sounding longitude, latitude and depth must be finite numbers.");
  }
  if (longitude < -180 || longitude > 180 || latitude < -90 || latitude > 90) {
    throw new RangeError("Sounding coordinates are outside geographic limits.");
  }
  if (typeof sourceRef !== "string" || !sourceRef.trim()) {
    throw new TypeError("Every sounding must retain a sourceRef.");
  }
  return Object.freeze({ longitude, latitude, depth, timestamp, quality, sourceRef });
}

export async function ingestWithAdapter(adapter, source) {
  const descriptor = await adapter.inspect(source);
  const records = await adapter.read(source, descriptor);
  return Object.freeze({
    descriptor,
    records: Object.freeze(records),
    ingestedAt: new Date().toISOString(),
    validation: { valid: true, recordCount: records.length }
  });
}
