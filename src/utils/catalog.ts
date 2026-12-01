import { ArchiveModalData, CartItem, Product, SilhouetteShowcase } from '../types';

export const VAULT_DISCOUNT_RATE = 0.21;
export const MAX_EDITION_PAIRS = 500;

export interface CartTotals {
  itemCount: number;
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
}

export function calculateCartTotals(items: CartItem[]): CartTotals {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const discount = Math.round(subtotal * VAULT_DISCOUNT_RATE);
  const total = Math.max(0, subtotal - discount);

  return {
    itemCount,
    subtotal,
    discount,
    shipping: 0,
    total
  };
}

export function mergeCartItem(items: CartItem[], incoming: CartItem): CartItem[] {
  const normalizedQty = Math.max(1, Math.floor(incoming.quantity || 1));
  const existingIndex = items.findIndex(
    (entry) =>
      entry.product.id === incoming.product.id &&
      entry.size === incoming.size &&
      entry.colorway === incoming.colorway
  );

  if (existingIndex === -1) {
    return [...items, { ...incoming, quantity: normalizedQty }];
  }

  return items.map((entry, idx) =>
    idx === existingIndex ? { ...entry, quantity: entry.quantity + normalizedQty } : entry
  );
}

export function updateCartItemQuantity(
  items: CartItem[],
  productId: number,
  size: number,
  colorway: string,
  delta: number
): CartItem[] {
  return items
    .map((entry) => {
      if (entry.product.id === productId && entry.size === size && entry.colorway === colorway) {
        return { ...entry, quantity: entry.quantity + delta };
      }
      return entry;
    })
    .filter((entry) => entry.quantity > 0);
}

export function removeCartLineItem(
  items: CartItem[],
  productId: number,
  size: number,
  colorway: string
): CartItem[] {
  return items.filter(
    (entry) => !(entry.product.id === productId && entry.size === size && entry.colorway === colorway)
  );
}

export function formatSerialNumber(rawNumber?: number): string {
  const candidate =
    typeof rawNumber === 'number' && Number.isFinite(rawNumber)
      ? Math.floor(rawNumber)
      : Math.floor(Math.random() * MAX_EDITION_PAIRS) + 1;

  const clamped = Math.min(MAX_EDITION_PAIRS, Math.max(1, candidate));
  return `PORTO-042-${String(clamped).padStart(3, '0')}/${MAX_EDITION_PAIRS}`;
}

export function filterProductsByQuery(products: Product[], query: string): Product[] {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) return products;

  return products.filter((product) => {
    const haystack = [
      product.name,
      product.category,
      product.silhouetteGroup,
      product.description,
      product.defaultColorway,
      product.upperSpec,
      ...product.colorways.map((c) => c.name)
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(trimmed);
  });
}

export function filterSilhouetteShowcases(
  showcases: SilhouetteShowcase[],
  selectedCategory: string,
  query = ''
): SilhouetteShowcase[] {
  const trimmedQuery = query.trim().toLowerCase();

  return showcases.filter((item) => {
    const matchesCategory =
      selectedCategory === 'All Silhouettes' || item.silhouetteCategory === selectedCategory;

    if (!matchesCategory) return false;
    if (!trimmedQuery) return true;

    const haystack = `${item.title} ${item.seriesLabel} ${item.silhouetteCategory} ${item.material} ${item.coreTech}`.toLowerCase();
    return haystack.includes(trimmedQuery);
  });
}

const ARCHIVE_CATEGORY_MAP: Record<string, string> = {
  'Court Low': 'COURT SILHOUETTE',
  Runners: 'AERODYNAMIC RUNNER',
  Loafers: 'ATELIER LOAFER',
  Derbies: 'DERBIES',
  Prototypes: 'PROTOTYPE'
};

export function filterArchiveItems(
  items: ArchiveModalData[],
  year: string,
  category: string,
  query = ''
): ArchiveModalData[] {
  const trimmedQuery = query.trim().toLowerCase();

  return items.filter((item) => {
    const matchesYear = year === 'All Years' || item.year === year;
    const mappedCategory = ARCHIVE_CATEGORY_MAP[category];
    const matchesCategory =
      category === 'All Categories' ||
      (mappedCategory ? item.category.includes(mappedCategory) : false);

    if (!matchesYear || !matchesCategory) return false;
    if (!trimmedQuery) return true;

    const haystack = `${item.title} ${item.year} ${item.category} ${item.leather} ${item.notes}`.toLowerCase();
    return haystack.includes(trimmedQuery);
  });
}
