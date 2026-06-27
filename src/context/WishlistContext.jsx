import { createContext, useContext, useReducer, useEffect } from "react";
import { toast } from "../utils/toast";

const WishlistContext = createContext();

function wishlistReducer(state, action) {
  switch (action.type) {
    case "TOGGLE":
      if (state.items.find(i => i.id === action.payload.id)) {
        return { items: state.items.filter(i => i.id !== action.payload.id) };
      }
      return { items: [...state.items, action.payload] };
    case "SET":
      return { items: action.payload };
    default:
      return state;
  }
}

export function WishlistProvider({ children }) {
  const [state, dispatch] = useReducer(wishlistReducer, { items: [] });

  useEffect(() => {
    const saved = localStorage.getItem("velour_wishlist");
    if (saved) dispatch({ type: "SET", payload: JSON.parse(saved) });
  }, []);

  useEffect(() => {
    localStorage.setItem("velour_wishlist", JSON.stringify(state.items));
  }, [state.items]);

  const toggleWishlist = (product) => {
    const isIn = state.items.find(i => i.id === product.id);
    dispatch({ type: "TOGGLE", payload: product });
    toast.success(isIn ? "Removed from wishlist" : "Added to wishlist");
  };

  const isWishlisted = (id) => !!state.items.find(i => i.id === id);

  return (
    <WishlistContext.Provider value={{ items: state.items, toggleWishlist, isWishlisted }}>
      {children}
    </WishlistContext.Provider>
  );
}

export const useWishlist = () => useContext(WishlistContext);
