import React, { createContext, useContext, useState } from 'react';
import { OrderDetails, Product } from '../types';

interface ShopContextValue {
  cartItems: Product[];
  setCartItems: React.Dispatch<React.SetStateAction<Product[]>>;
  addToCart: (product: Product) => void;
  removeFromCart: (index: number) => void;
  clearCart: () => void;
  favorites: number[];
  setFavorites: React.Dispatch<React.SetStateAction<number[]>>;
  toggleFavorite: (id: number, e?: React.MouseEvent) => void;
  purchaseProduct: Product;
  setPurchaseProduct: React.Dispatch<React.SetStateAction<Product>>;
  completedOrder: OrderDetails | null;
  setCompletedOrder: React.Dispatch<React.SetStateAction<OrderDetails | null>>;
}

const ShopContext = createContext<ShopContextValue | undefined>(undefined);

interface ShopProviderProps {
  children: React.ReactNode;
  initialPurchaseProduct: Product;
}

export function ShopProvider({ children, initialPurchaseProduct }: ShopProviderProps) {
  const [cartItems, setCartItems] = useState<Product[]>([]);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [purchaseProduct, setPurchaseProduct] = useState<Product>(initialPurchaseProduct);
  const [completedOrder, setCompletedOrder] = useState<OrderDetails | null>(null);

  const addToCart = (product: Product) => {
    setCartItems((prev) => [...prev, product]);
  };

  const removeFromCart = (indexToRemove: number) => {
    setCartItems((prev) => prev.filter((_, index) => index !== indexToRemove));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const toggleFavorite = (id: number, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setFavorites((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  return (
    <ShopContext.Provider
      value={{
        cartItems,
        setCartItems,
        addToCart,
        removeFromCart,
        clearCart,
        favorites,
        setFavorites,
        toggleFavorite,
        purchaseProduct,
        setPurchaseProduct,
        completedOrder,
        setCompletedOrder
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