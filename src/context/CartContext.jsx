import { createContext, useContext, useReducer, useEffect } from "react";

const CartContext = createContext();
const STORAGE_KEY = "product-explorer-cart";

// Reducer: takes the current cart + an action, returns the NEW cart.
// Cart is an array of { id, title, price, thumbnail, quantity }.
function cartReducer(state, action) {
  switch (action.type) {
    case "ADD": {
      const exists = state.find((item) => item.id === action.payload.id);
      if (exists) {
        // already in cart -> just increase quantity
        return state.map((item) =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...state, { ...action.payload, quantity: 1 }];
    }
    case "REMOVE":
      return state.filter((item) => item.id !== action.payload);
    case "UPDATE_QTY": {
      const { id, quantity } = action.payload;
      if (quantity < 1) return state.filter((item) => item.id !== id);
      return state.map((item) => (item.id === id ? { ...item, quantity } : item));
    }
    case "CLEAR":
      return [];
    default:
      return state;
  }
}

// Runs once on first load: read saved cart from localStorage
function loadCart() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, [], loadCart);

  // Save to localStorage whenever the cart changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // helper functions so components don't need to know action names
  const addToCart = (product) =>
    dispatch({
      type: "ADD",
      payload: {
        id: product.id,
        title: product.title,
        price: product.price,
        thumbnail: product.thumbnail,
      },
    });
  const removeFromCart = (id) => dispatch({ type: "REMOVE", payload: id });
  const updateQuantity = (id, quantity) =>
    dispatch({ type: "UPDATE_QTY", payload: { id, quantity } });
  const clearCart = () => dispatch({ type: "CLEAR" });

  return (
    <CartContext.Provider
      value={{ cart, totalItems, totalPrice, addToCart, removeFromCart, updateQuantity, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
}

// Custom hook so components can write: const { cart } = useCart();
export function useCart() {
  return useContext(CartContext);
}
