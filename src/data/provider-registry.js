/**
 * Central registry. Registering a source does not imply that its data has
 * been downloaded, licensed for every use, or validated.
 */

const providers = [
  {
    id: "gebco",
    name: "GEBCO 2026",
    category: "bathymetry",
    role: "initial-demo-candidate",
    status: "pending-data",
    statusLabel: "PENDING DATA",
    description: "Regional elevation and matching Type Identifier grids; download and validation outstanding."
  },
  {
    id: "noaa-mv1112",
    name: "NOAA MV1112",
    category: "bathymetry",
    role: "optional-test-provider",
    status: "raw-files-unprocessed",
    statusLabel: "RAW FILES · UNPROCESSED",
    description: "Local EM122 multibeam collection; supplied raw files have not yet been parsed or validated."
  }
];

export function listProviders() {
  return providers.map((provider) => ({ ...provider }));
}

export function getProvider(providerId) {
  const provider = providers.find((item) => item.id === providerId);
  return provider ? { ...provider } : null;
}

export function registerProvider(provider) {
  if (!provider || typeof provider.id !== "string" || !provider.id.trim()) {
    throw new TypeError("A provider requires a non-empty id.");
  }
  if (providers.some((item) => item.id === provider.id)) {
    throw new Error(`Provider already registered: ${provider.id}`);
  }
  providers.push({ ...provider });
  return getProvider(provider.id);
}
