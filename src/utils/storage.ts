export const STORAGE_KEYS = {
  CART: 'sepatuku_v2_cart_v1',
  FAVORITES: 'sepatuku_v2_favorites_v1',
  ORDERS: 'sepatuku_v2_orders_v1',
  VIP_SUBSCRIBERS: 'sepatuku_v2_vip_v1',
  SELECTED_PRODUCT_ID: 'sepatuku_v2_selected_product_v1',
  AUTH: 'sepatuku_v2_auth_v1'
} as const;

export function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined' || !window.localStorage) {
    return fallback;
  }

  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as unknown;
    return parsed !== null && parsed !== undefined ? (parsed as T) : fallback;
  } catch {
    return fallback;
  }
}

export function writeStorage<T>(key: string, value: T): void {
  if (typeof window === 'undefined' || !window.localStorage) {
    return;
  }

  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private mode errors gracefully
  }
}

export function removeStorage(key: string): void {
  if (typeof window === 'undefined' || !window.localStorage) {
    return;
  }

  try {
    window.localStorage.removeItem(key);
  } catch {
    // Ignore storage removal errors gracefully
  }
}
