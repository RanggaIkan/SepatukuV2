import { describe, expect, it } from 'vitest';
import { ARCHIVE_ITEMS, SILHOUETTE_SHOWCASES, VAULT_PRODUCTS } from '../data/products';
import {
  calculateCartTotals,
  filterArchiveItems,
  filterProductsByQuery,
  filterSilhouetteShowcases,
  formatSerialNumber,
  mergeCartItem,
  removeCartLineItem,
  updateCartItemQuantity
} from '../utils/catalog';
import { readStorage, removeStorage, STORAGE_KEYS, writeStorage } from '../utils/storage';

describe('Cart operations & 21% Vault discount calculations', () => {
  const runner = VAULT_PRODUCTS[0]; // €220
  const loafer = VAULT_PRODUCTS[2]; // €320

  it('adds items with size and colorway and merges identical line items by incrementing quantity', () => {
    let items = mergeCartItem([], {
      product: runner,
      size: 42,
      colorway: 'Sand / Sage',
      quantity: 1
    });
    items = mergeCartItem(items, {
      product: runner,
      size: 42,
      colorway: 'Sand / Sage',
      quantity: 2
    });
    items = mergeCartItem(items, {
      product: runner,
      size: 43,
      colorway: 'Alabaster Cream',
      quantity: 1
    });

    expect(items).toHaveLength(2);
    expect(items[0].quantity).toBe(3);
    expect(items[1].size).toBe(43);
    expect(items[1].colorway).toBe('Alabaster Cream');
  });

  it('updates item quantities, removes items reaching zero, and computes 21% Vault discount accurately', () => {
    let items = mergeCartItem([], {
      product: runner,
      size: 42,
      colorway: 'Sand / Sage',
      quantity: 2
    });
    items = mergeCartItem(items, {
      product: loafer,
      size: 41,
      colorway: 'Cognac Espresso',
      quantity: 1
    });

    // Subtotal = (220 * 2) + 320 = 760; 21% discount = round(159.6) = 160; total = 600
    const totals = calculateCartTotals(items);
    expect(totals.itemCount).toBe(3);
    expect(totals.subtotal).toBe(760);
    expect(totals.discount).toBe(160);
    expect(totals.total).toBe(600);

    // Decrement loafer to 0 -> removed automatically
    items = updateCartItemQuantity(items, loafer.id, 41, 'Cognac Espresso', -1);
    expect(items).toHaveLength(1);

    // Explicit line item removal
    items = removeCartLineItem(items, runner.id, 42, 'Sand / Sage');
    expect(items).toHaveLength(0);
    expect(calculateCartTotals(items).total).toBe(0);
  });
});

describe('Serial number formatting & localStorage persistence helpers', () => {
  it('strictly bounds serial numbers within 001–500', () => {
    expect(formatSerialNumber(0)).toBe('PORTO-042-001/500');
    expect(formatSerialNumber(-42)).toBe('PORTO-042-001/500');
    expect(formatSerialNumber(7)).toBe('PORTO-042-007/500');
    expect(formatSerialNumber(500)).toBe('PORTO-042-500/500');
    expect(formatSerialNumber(819)).toBe('PORTO-042-500/500');

    for (let i = 0; i < 100; i += 1) {
      const generated = formatSerialNumber();
      const match = /^PORTO-042-(\d{3})\/500$/.exec(generated);
      expect(match).not.toBeNull();
      const serialNum = Number(match![1]);
      expect(serialNum).toBeGreaterThanOrEqual(1);
      expect(serialNum).toBeLessThanOrEqual(500);
    }
  });

  it('safely persists, reads, and recovers from malformed JSON in localStorage', () => {
    writeStorage(STORAGE_KEYS.FAVORITES, [1, 3]);
    expect(readStorage<number[]>(STORAGE_KEYS.FAVORITES, [])).toEqual([1, 3]);

    window.localStorage.setItem(STORAGE_KEYS.CART, '{broken-json');
    expect(readStorage(STORAGE_KEYS.CART, [])).toEqual([]);

    removeStorage(STORAGE_KEYS.FAVORITES);
    expect(readStorage<number[]>(STORAGE_KEYS.FAVORITES, [])).toEqual([]);
  });
});

describe('Search, Silhouettes, and Archive filtering logic', () => {
  it('filters catalog products by title, colorway, and material keywords', () => {
    expect(filterProductsByQuery(VAULT_PRODUCTS, 'Loafer')).toHaveLength(1);
    expect(filterProductsByQuery(VAULT_PRODUCTS, 'Vatican')[0].name).toContain('VATICAN');
    expect(filterProductsByQuery(VAULT_PRODUCTS, 'nonexistent-xyz')).toHaveLength(0);
  });

  it('filters silhouette showcases by category pill and handles empty categories', () => {
    expect(filterSilhouetteShowcases(SILHOUETTE_SHOWCASES, 'All Silhouettes')).toHaveLength(3);
    expect(filterSilhouetteShowcases(SILHOUETTE_SHOWCASES, 'The Runner')).toHaveLength(1);
    expect(filterSilhouetteShowcases(SILHOUETTE_SHOWCASES, 'Court Low')).toHaveLength(1);
    expect(filterSilhouetteShowcases(SILHOUETTE_SHOWCASES, 'Mule Atelier')).toHaveLength(1);
    expect(filterSilhouetteShowcases(SILHOUETTE_SHOWCASES, 'Derby Tech')).toHaveLength(0);
  });

  it('filters archive records by year and category and returns zero for Prototypes', () => {
    expect(filterArchiveItems(ARCHIVE_ITEMS, 'All Years', 'All Categories').length).toBeGreaterThan(0);
    expect(filterArchiveItems(ARCHIVE_ITEMS, '2022', 'Derbies')).toHaveLength(1);
    expect(filterArchiveItems(ARCHIVE_ITEMS, 'All Years', 'Prototypes')).toHaveLength(0);
  });
});
