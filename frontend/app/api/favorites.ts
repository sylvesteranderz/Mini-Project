import { getMarketplaceProviders, type MarketplaceProvider } from "./marketplace";

const STORAGE_KEY = "servlink.favoriteProviders";

function isBrowser() {
  return typeof window !== "undefined";
}

function readFavoriteIds() {
  if (!isBrowser()) {
    return [] as string[];
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [] as string[];
  }
}

function writeFavoriteIds(ids: string[]) {
  if (!isBrowser()) {
    return;
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
}

export function getFavoriteProviderIds() {
  return readFavoriteIds();
}

export function isFavoriteProvider(providerId: string) {
  return readFavoriteIds().includes(providerId);
}

export function toggleFavoriteProvider(providerId: string) {
  const current = readFavoriteIds();
  const next = current.includes(providerId) ? current.filter((id) => id !== providerId) : [providerId, ...current];
  writeFavoriteIds(next);
  return next;
}

export function getFavoriteProviders(): MarketplaceProvider[] {
  const ids = new Set(readFavoriteIds());
  return getMarketplaceProviders().filter((provider) => ids.has(provider.id));
}
