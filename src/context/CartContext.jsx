import { createContext, useContext, useReducer, useEffect } from "react";
import { toast } from "../utils/toast";

const CartContext = createContext();

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_ITEM": {
      const existing = state.items.find(i => i.id === action.payload.id);
      if (existing) {
        return {
          ...state,
          items: state.items.map(i =>
            i.id === action.payload.id ? { ...i, quantity: i.quantity + 1 } : i
          ),
        };
      }
      return { ...state, items: [...state.items, { ...action.payload, quantity: 1 }] };
    }
    case "REMOVE_ITEM":
      return { ...state, items: state.items.filter(i => i.id !== action.payload) };
    case "UPDATE_QTY":
      if (action.payload.qty < 1) {
        return { ...state, items: state.items.filter(i => i.id !== action.payload.id) };
      }
      return {
        ...state,
        items: state.items.map(i =>
          i.id === action.payload.id ? { ...i, quantity: action.payload.qty } : i
        ),
      };
    case "CLEAR_CART":
      return { ...state, items: [] };
    case "APPLY_COUPON":
      return { ...state, coupon: action.payload };
    case "REMOVE_COUPON":
      return { ...state, coupon: null };
    case "SET_ITEMS":
      return { ...state, items: action.payload };
    default:
      return state;
  }
}

const COUPONS = { VELOUR10: 10, SAVE20: 20, FIRST30: 30 };

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [], coupon: null });

  useEffect(() => {
    const saved = localStorage.getItem("velour_cart");
    if (saved) dispatch({ type: "SET_ITEMS", payload: JSON.parse(saved) });
  }, []);

  useEffect(() => {
    localStorage.setItem("velour_cart", JSON.stringify(state.items));
  }, [state.items]);

  const addItem = (product) => {
    dispatch({ type: "ADD_ITEM", payload: product });
    toast.success(`${product.name} added to cart`);
  };

  const removeItem = (id) => dispatch({ type: "REMOVE_ITEM", payload: id });
  const updateQty = (id, qty) => dispatch({ type: "UPDATE_QTY", payload: { id, qty } });
  const clearCart = () => dispatch({ type: "CLEAR_CART" });

  const applyCoupon = (code) => {
    const discount = COUPONS[code.toUpperCase()];
    if (discount) {
      dispatch({ type: "APPLY_COUPON", payload: { code: code.toUpperCase(), discount } });
      return { success: true, discount };
    }
    return { success: false };
  };

  const removeCoupon = () => dispatch({ type: "REMOVE_COUPON" });

  const subtotal = state.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const discount = state.coupon ? (subtotal * state.coupon.discount) / 100 : 0;
  const shipping = subtotal > 100 ? 0 : 9.99;
  const total = subtotal - discount + shipping;
  const itemCount = state.items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider value={{ ...state, addItem, removeItem, updateQty, clearCart, applyCoupon, removeCoupon, subtotal, discount, shipping, total, itemCount }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
