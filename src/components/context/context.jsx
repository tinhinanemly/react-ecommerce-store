import { useReducer, useEffect } from "react";
import { productContext, cartContext } from "./contextCreator";
import products from "../../data/products";

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD":
      return [...state, action.payload];
    case "INCREASE":
      return state.map((item) =>
        item.id === action.payload.productId && item.size === action.payload.size
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    case "DECREASE":
      return state.map((item) =>
        item.id === action.payload.productId &&
        item.size === action.payload.size &&
        item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      );
    case "REMOVE":
      return state.filter(
        (item) =>
          item.id !== action.payload.productId || item.size !== action.payload.size
      );
    case "CLEAR":
      return [];
    default:
      return state;
  }
}

function initCart() {
  try {
    const stored = localStorage.getItem("arvena_cart");
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function CartContextProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, null, initCart);

  useEffect(() => {
    localStorage.setItem("arvena_cart", JSON.stringify(cart));
  }, [cart]);

  return (
    <cartContext.Provider value={{ cart, dispatch }}>
      {children}
    </cartContext.Provider>
  );
}

export default function ContextProvider({ children }) {
  return (
    <productContext.Provider value={{ products }}>
      {children}
    </productContext.Provider>
  );
}
