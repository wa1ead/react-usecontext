/* eslint-disable react-refresh/only-export-components */
import { useState, createContext } from "react";

// Create Context
export const CartContext = createContext();

// Create Provider
export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  return (
    <CartContext.Provider value={{ cart, addToCart }}>
      {children}
    </CartContext.Provider>
  );
}
