'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useState,
  useSyncExternalStore,
} from 'react';
import { DEFAULT_BRAND_CONFIG } from '@/lib/seed-data';
import type { BrandConfig } from '@/lib/types';

interface SiteContextValue {
  favorites: string[];
  compareIds: string[];
  brandConfig: BrandConfig;
  toggleFavorite: (propertyId: string) => void;
  toggleCompare: (propertyId: string) => { added: boolean; limitReached?: boolean };
  clearCompare: () => void;
  isFavorite: (propertyId: string) => boolean;
  isCompared: (propertyId: string) => boolean;
  updateBrandConfigState: (config: BrandConfig) => void;
}

const FAVORITES_KEY = 'pj_jaipur_favorites_v1';
const COMPARE_KEY = 'pj_jaipur_compare_v1';
const STORE_EVENT = 'pj_jaipur_store_change';
const EMPTY_ARRAY: string[] = [];

const cachedSnapshots = new Map<string, { raw: string | null; parsed: string[] }>();

function readListFromStorage(key: string, maxLen?: number): string[] {
  if (typeof window === 'undefined') return EMPTY_ARRAY;
  try {
    const raw = window.localStorage.getItem(key);
    const cached = cachedSnapshots.get(key);
    if (cached && cached.raw === raw) {
      return cached.parsed;
    }
    if (!raw) {
      cachedSnapshots.set(key, { raw: null, parsed: EMPTY_ARRAY });
      return EMPTY_ARRAY;
    }
    const parsedUnknown = JSON.parse(raw);
    const list = Array.isArray(parsedUnknown)
      ? parsedUnknown.filter((x): x is string => typeof x === 'string')
      : [];
    const finalList = typeof maxLen === 'number' ? list.slice(0, maxLen) : list;
    cachedSnapshots.set(key, { raw, parsed: finalList });
    return finalList;
  } catch {
    return EMPTY_ARRAY;
  }
}

function writeListToStorage(key: string, next: string[]) {
  if (typeof window === 'undefined') return;
  try {
    const serialized = JSON.stringify(next);
    window.localStorage.setItem(key, serialized);
    cachedSnapshots.set(key, { raw: serialized, parsed: next });
    window.dispatchEvent(new Event(STORE_EVENT));
  } catch {
    // Ignore restricted storage frames
  }
}

function subscribeStorage(callback: () => void) {
  if (typeof window === 'undefined') return () => {};
  const handler = () => callback();
  window.addEventListener('storage', handler);
  window.addEventListener(STORE_EVENT, handler);
  return () => {
    window.removeEventListener('storage', handler);
    window.removeEventListener(STORE_EVENT, handler);
  };
}

function getFavoritesSnapshot() {
  return readListFromStorage(FAVORITES_KEY);
}

function getCompareSnapshot() {
  return readListFromStorage(COMPARE_KEY, 3);
}

function getServerSnapshot(): string[] {
  return EMPTY_ARRAY;
}

const SiteContext = createContext<SiteContextValue | null>(null);

export function SiteProvider({
  initialBrandConfig,
  children,
}: {
  initialBrandConfig?: BrandConfig;
  children: React.ReactNode;
}) {
  const favorites = useSyncExternalStore(
    subscribeStorage,
    getFavoritesSnapshot,
    getServerSnapshot
  );
  const compareIds = useSyncExternalStore(
    subscribeStorage,
    getCompareSnapshot,
    getServerSnapshot
  );
  const [brandConfig, setBrandConfig] = useState<BrandConfig>(
    initialBrandConfig ?? DEFAULT_BRAND_CONFIG
  );

  const toggleFavorite = useCallback((propertyId: string) => {
    const current = readListFromStorage(FAVORITES_KEY);
    const next = current.includes(propertyId)
      ? current.filter((id) => id !== propertyId)
      : [...current, propertyId];
    writeListToStorage(FAVORITES_KEY, next);
  }, []);

  const toggleCompare = useCallback(
    (propertyId: string): { added: boolean; limitReached?: boolean } => {
      const current = readListFromStorage(COMPARE_KEY, 3);
      if (current.includes(propertyId)) {
        const next = current.filter((id) => id !== propertyId);
        writeListToStorage(COMPARE_KEY, next);
        return { added: false };
      }
      if (current.length >= 3) {
        return { added: false, limitReached: true };
      }
      const next = [...current, propertyId];
      writeListToStorage(COMPARE_KEY, next);
      return { added: true };
    },
    []
  );

  const clearCompare = useCallback(() => {
    writeListToStorage(COMPARE_KEY, []);
  }, []);

  const isFavorite = useCallback(
    (propertyId: string) => favorites.includes(propertyId),
    [favorites]
  );

  const isCompared = useCallback(
    (propertyId: string) => compareIds.includes(propertyId),
    [compareIds]
  );

  const updateBrandConfigState = useCallback((config: BrandConfig) => {
    setBrandConfig(config);
  }, []);

  return (
    <SiteContext.Provider
      value={{
        favorites,
        compareIds,
        brandConfig,
        toggleFavorite,
        toggleCompare,
        clearCompare,
        isFavorite,
        isCompared,
        updateBrandConfigState,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error('useSite must be used inside SiteProvider');
  }
  return ctx;
}
