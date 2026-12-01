import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { VAULT_PRODUCTS } from '../data/products';
import { CartItem, OrderDetails, Product, ShippingAddress } from '../types';
import {
  calculateCartTotals,
  CartTotals,
  formatSerialNumber,
  mergeCartItem,
  removeCartLineItem,
  updateCartItemQuantity
} from '../utils/catalog';
import { readStorage, STORAGE_KEYS, writeStorage } from '../utils/storage';

interface CreateOrderInput {
  items?: CartItem[];
  customerName?: string;
  email?: string;
  shippingAddress?: ShippingAddress;
  paymentMethod?: string;
  clearReserveAfterOrder?: boolean;
}

interface ShopContextValue {
  products: Product[];
  cartItems: CartItem[];
  cartTotals: CartTotals;
  addToCart: (
    product: Product,
    options?: { size?: number; colorway?: string; quantity?: number }
  ) => void;
  updateCartQuantity: (productId: number, size: number, colorway: string, delta: number) => void;
  removeFromCart: (productId: number, size: number, colorway: string) => void;
  clearCart: () => void;
  favorites: number[];
  toggleFavorite: (id: number, e?: React.MouseEvent) => void;
  purchaseProduct: Product;
  setPurchaseProduct: (product: Product) => void;
  completedOrders: OrderDetails[];
  completedOrder: OrderDetails | null;
  createOrder: (input: CreateOrderInput) => OrderDetails;
  vipSubscribers: string[];
  subscribeVip: (email: string) => boolean;
  searchQuery: string;
  setSearchQuery: React.Dispatch<React.SetStateAction<string>>;
}

const DEFAULT_SHIPPING: ShippingAddress = {
  street: 'Via Montenapoleone 27, Apt 4B',
  city: 'Milan',
  country: 'Italy',
  postalCode: '20121'
};

function hydrateCartItems(raw: unknown): CartItem[] {
  if (!Array.isArray(raw)) return [];
  const hydrated: CartItem[] = [];

  for (const entry of raw) {
    if (!entry || typeof entry !== 'object') continue;
    const record = entry as Partial<CartItem> & { id?: number };
    const productId = record.product?.id ?? record.id;
    const matchedProduct = VAULT_PRODUCTS.find((p) => p.id === productId);
    if (!matchedProduct) continue;

    hydrated.push({
      product: matchedProduct,
      size: typeof record.size === 'number' ? record.size : 42,
      colorway:
        typeof record.colorway === 'string' && record.colorway.trim()
          ? record.colorway
          : matchedProduct.defaultColorway,
      quantity:
        typeof record.quantity === 'number' && record.quantity > 0
          ? Math.floor(record.quantity)
          : 1
    });
  }

  return hydrated;
}

function hydrateOrders(raw: unknown): OrderDetails[] {
  if (!Array.isArray(raw)) return [];

  return raw
    .filter((entry): entry is OrderDetails => Boolean(entry && typeof entry === 'object' && 'orderId' in entry))
    .map((order) => ({
      ...order,
      items: Array.isArray(order.items)
        ? order.items.map((item) => {
            const matched = VAULT_PRODUCTS.find((p) => p.id === item.id);
            return {
              ...item,
              image: matched ? matched.image : item.image,
              editorialImage: matched ? matched.editorialImage : item.editorialImage,
              colorway: item.colorway || matched?.defaultColorway || 'Sand / Sage',
              quantity: item.quantity || 1
            };
          })
        : []
    }));
}

const ShopContext = createContext<ShopContextValue | undefined>(undefined);

interface ShopProviderProps {
  children: React.ReactNode;
  initialPurchaseProduct?: Product;
}

export function ShopProvider({
  children,
  initialPurchaseProduct = VAULT_PRODUCTS[0]
}: ShopProviderProps) {
  const [cartItems, setCartItems] = useState<CartItem[]>(() =>
    hydrateCartItems(readStorage<unknown>(STORAGE_KEYS.CART, []))
  );

  const [favorites, setFavorites] = useState<number[]>(() => {
    const stored = readStorage<unknown>(STORAGE_KEYS.FAVORITES, []);
    return Array.isArray(stored) ? stored.filter((id): id is number => typeof id === 'number') : [];
  });

  const [purchaseProductState, setPurchaseProductState] = useState<Product>(() => {
    const savedId = readStorage<number | null>(STORAGE_KEYS.SELECTED_PRODUCT_ID, null);
    return VAULT_PRODUCTS.find((p) => p.id === savedId) ?? initialPurchaseProduct;
  });

  const [completedOrders, setCompletedOrders] = useState<OrderDetails[]>(() =>
    hydrateOrders(readStorage<unknown>(STORAGE_KEYS.ORDERS, []))
  );

  const [vipSubscribers, setVipSubscribers] = useState<string[]>(() => {
    const stored = readStorage<unknown>(STORAGE_KEYS.VIP_SUBSCRIBERS, []);
    return Array.isArray(stored) ? stored.filter((em): em is string => typeof em === 'string') : [];
  });

  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    writeStorage(STORAGE_KEYS.CART, cartItems);
  }, [cartItems]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.FAVORITES, favorites);
  }, [favorites]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.SELECTED_PRODUCT_ID, purchaseProductState.id);
  }, [purchaseProductState]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.ORDERS, completedOrders);
  }, [completedOrders]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.VIP_SUBSCRIBERS, vipSubscribers);
  }, [vipSubscribers]);

  const setPurchaseProduct = (product: Product) => {
    setPurchaseProductState(product);
  };

  const addToCart = (
    product: Product,
    options?: { size?: number; colorway?: string; quantity?: number }
  ) => {
    const size = options?.size ?? 42;
    const colorway = options?.colorway ?? product.defaultColorway;
    const quantity = options?.quantity ?? 1;

    setCartItems((prev) =>
      mergeCartItem(prev, {
        product,
        size,
        colorway,
        quantity
      })
    );
  };

  const updateCartQuantity = (productId: number, size: number, colorway: string, delta: number) => {
    setCartItems((prev) => updateCartItemQuantity(prev, productId, size, colorway, delta));
  };

  const removeFromCart = (productId: number, size: number, colorway: string) => {
    setCartItems((prev) => removeCartLineItem(prev, productId, size, colorway));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const toggleFavorite = (id: number, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setFavorites((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const subscribeVip = (rawEmail: string): boolean => {
    const normalized = rawEmail.trim().toLowerCase();
    if (!normalized || !normalized.includes('@')) return false;

    setVipSubscribers((prev) => (prev.includes(normalized) ? prev : [...prev, normalized]));
    return true;
  };

  const cartTotals = useMemo(() => calculateCartTotals(cartItems), [cartItems]);

  const createOrder = ({
    items,
    customerName,
    email,
    shippingAddress,
    paymentMethod = 'Express Reserve (•••• 8842)',
    clearReserveAfterOrder = false
  }: CreateOrderInput): OrderDetails => {
    const sourceItems: CartItem[] =
      items && items.length > 0
        ? items
        : cartItems.length > 0
        ? cartItems
        : [
            {
              product: purchaseProductState,
              size: 42,
              colorway: purchaseProductState.defaultColorway,
              quantity: 1
            }
          ];

    const totals = calculateCartTotals(sourceItems);
    const now = new Date();
    const formattedDate = now.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
    const formattedTime = now.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });

    const nextOrder: OrderDetails = {
      orderId: `SPT-${Math.floor(100000 + Math.random() * 900000)}`,
      date: formattedDate,
      time: formattedTime,
      items: sourceItems.map((entry) => ({
        id: entry.product.id,
        name: entry.product.name,
        category: entry.product.category,
        price: entry.product.price,
        image: entry.product.image,
        editorialImage: entry.product.editorialImage,
        size: entry.size,
        colorway: entry.colorway,
        quantity: entry.quantity
      })),
      subtotal: totals.subtotal,
      discount: totals.discount,
      shipping: totals.shipping,
      total: totals.total,
      customerName: customerName?.trim() || 'Guest Collector',
      email: email?.trim() || 'guest@sepatuku-vault.io',
      shippingAddress: shippingAddress ?? DEFAULT_SHIPPING,
      serialNumber: formatSerialNumber(),
      paymentMethod
    };

    setCompletedOrders((prev) => [nextOrder, ...prev]);

    if (clearReserveAfterOrder) {
      setCartItems([]);
    }

    return nextOrder;
  };

  const completedOrder = completedOrders[0] ?? null;

  return (
    <ShopContext.Provider
      value={{
        products: VAULT_PRODUCTS,
        cartItems,
        cartTotals,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        favorites,
        toggleFavorite,
        purchaseProduct: purchaseProductState,
        setPurchaseProduct,
        completedOrders,
        completedOrder,
        createOrder,
        vipSubscribers,
        subscribeVip,
        searchQuery,
        setSearchQuery
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
}
