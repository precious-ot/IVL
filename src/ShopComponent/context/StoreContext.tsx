import React, { createContext, useContext, ReactNode } from 'react';
import { useStore } from '../hooks/useStore';
import { Product, CartItem } from '../types/product';

type StoreContextType = {
  cart: CartItem[];
  wishlist: Product[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: number) => void;
  toggleWishlist: (product: Product) => void;
  updateQuantity: (id: number, quantity: number) => void;
  shipping: number;
  clearCart: () => void;
  clearWishlist: () => void;
  subtotal: number;
  discount: number;
  total: number;
  isLoaded: boolean;
};

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const store = useStore();
  
  return (
    <StoreContext.Provider value={store}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStoreContext = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStoreContext must be used within a StoreProvider');
  }
  return context;
};
