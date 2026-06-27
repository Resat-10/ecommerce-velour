import { Link } from "react-router-dom";
import { Heart, ShoppingCart } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import StarRating from "./StarRating";
import { formatPrice, getDiscount } from "../utils/helpers";

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const wished = isWishlisted(product.id);
  const discount = getDiscount(product.originalPrice, product.price);

  return (
    <div className="group relative bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-800">
      {/* Badge */}
      {product.badge && (
        <span className={`absolute top-3 left-3 z-10 text-xs font-semibold px-2.5 py-1 rounded-full ${
          product.badge === "Sale" ? "bg-red-500 text-white" :
          product.badge === "New" ? "bg-emerald-500 text-white" :
          "bg-brand-500 text-white"
        }`}>{product.badge}</span>
      )}

      {/* Discount badge */}
      <span className="absolute top-3 right-10 z-10 text-xs font-semibold px-2 py-1 rounded-full bg-gray-900/80 text-white">
        -{discount}%
      </span>

      {/* Wishlist */}
      <button
        onClick={(e) => { e.preventDefault(); toggleWishlist(product); }}
        className={`absolute top-3 right-3 z-10 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
          wished ? "bg-red-50 text-red-500" : "bg-white/80 text-gray-400 hover:text-red-500"
        }`}
      >
        <Heart size={16} fill={wished ? "currentColor" : "none"} />
      </button>

      {/* Image */}
      <Link to={`/products/${product.id}`}>
        <div className="relative overflow-hidden h-52 bg-gray-50 dark:bg-gray-800">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        </div>
      </Link>

      {/* Info */}
      <div className="p-4">
        <p className="text-xs text-brand-500 font-medium mb-1 uppercase tracking-wide">{product.category}</p>
        <Link to={`/products/${product.id}`}>
          <h3 className="font-semibold text-gray-900 dark:text-white text-sm leading-snug hover:text-brand-500 transition-colors line-clamp-2 mb-2">
            {product.name}
          </h3>
        </Link>
        <StarRating rating={product.rating} reviews={product.reviews} />
        <div className="flex items-center gap-2 mt-2 mb-3">
          <span className="text-lg font-bold text-gray-900 dark:text-white">{formatPrice(product.price)}</span>
          <span className="text-sm text-gray-400 line-through">{formatPrice(product.originalPrice)}</span>
        </div>
        <button
          onClick={() => addItem(product)}
          className="w-full flex items-center justify-center gap-2 bg-gray-900 dark:bg-brand-500 hover:bg-brand-500 dark:hover:bg-brand-600 text-white py-2.5 rounded-xl text-sm font-medium transition-colors"
        >
          <ShoppingCart size={15} />
          Add to Cart
        </button>
      </div>
    </div>
  );
}
