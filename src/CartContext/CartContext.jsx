// Issue #3 fix: Cart persisted to localStorage — survives page refresh.
// Issue #8 fix: Removed console.log("cart items is ", cart).
// Dead commented-out removeFromCart block cleaned up.
import React, { createContext, useContext, useState, useEffect } from "react";

// Create Context for Cart
const CartContext = createContext();

// Cart Provider Component
export const CartProvider = ({ children }) => {
  // Lazy initializer rehydrates cart from localStorage on mount
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("cart")) || [];
    } catch {
      return [];
    }
  });

  // Sync cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (item, quantity = 1) => {
    const qtyToAdd = Math.max(1, Number(quantity) || 1);
    const existingItem = cart.find((cartItem) => cartItem.id === item.id);

    if (existingItem) {
      setCart(
        cart.map((cartItem) =>
          cartItem.id === item.id
            ? {
                ...cartItem,
                quantity: (cartItem.quantity || 1) + qtyToAdd,
                company_id: item.company_id,
                location_id: item.location_id,
              }
            : cartItem
        )
      );
    } else {
      setCart([...cart, { ...item, quantity: qtyToAdd }]);
    }
  };

  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const increaseQty = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: (item.quantity || 1) + 1 }
          : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, quantity: (item.quantity || 1) - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const updateQty = (id, quantity) => {
    const nextQty = Math.max(1, Number(quantity) || 1);
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: nextQty } : item
      )
    );
  };

  const getCartItemCount = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, getCartItemCount, increaseQty, decreaseQty, updateQty }}
    >
      {children}
    </CartContext.Provider>
  );
};

// Custom hook to use Cart Context
export const useCart = () => useContext(CartContext);
