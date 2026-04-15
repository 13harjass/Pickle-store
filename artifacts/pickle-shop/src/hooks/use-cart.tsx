import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Product, calculatePrice } from "@/lib/data";

export type CartItem = {
  product: Product;
  grams: number;
};

type CartContextType = {
  items: CartItem[];
  addToCart: (product: Product, grams: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, grams: number) => void;
  clearCart: () => void;
  cartTotal: number;
  itemCount: number;
  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Calculate total price
  const cartTotal = items.reduce((total, item) => {
    return total + calculatePrice(item.grams);
  }, 0);

  // Total distinct items (could also sum up grams if preferred, but usually it's distinct items)
  const itemCount = items.length;

  const addToCart = (product: Product, grams: number) => {
    setItems((currentItems) => {
      const existingItemIndex = currentItems.findIndex(
        (item) => item.product.id === product.id
      );

      if (existingItemIndex >= 0) {
        // Update existing item quantity
        const newItems = [...currentItems];
        newItems[existingItemIndex].grams += grams;
        // Cap at 1000g if needed, though usually just add it
        if (newItems[existingItemIndex].grams > 1000) {
          newItems[existingItemIndex].grams = 1000;
        }
        return newItems;
      } else {
        // Add new item
        return [...currentItems, { product, grams }];
      }
    });
    
    // Open cart to provide feedback
    setIsCartOpen(true);
  };

  const removeFromCart = (productId: string) => {
    setItems((current) => current.filter((item) => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, grams: number) => {
    if (grams <= 0) {
      removeFromCart(productId);
      return;
    }
    
    setItems((current) =>
      current.map((item) =>
        item.product.id === productId ? { ...item, grams } : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartTotal,
        itemCount,
        isCartOpen,
        setIsCartOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
