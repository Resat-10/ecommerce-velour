import { Link } from "react-router-dom";
import { Heart, ShoppingCart } from "lucide-react";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/helpers";
import StarRating from "../components/StarRating";

export default function Wishlist() {
  const { items, toggleWishlist } = useWishlist();
  const { addItem } = useCart();

  if (items.length === 0) return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
      <Heart size={64} className="mx-auto text-gray-200 dark:text-gray-700 mb-6" />
      <h2 className="font-display text-3xl font-bold text-gray-900 dark:text-white mb-3">Your wishlist is empty</h2>
      <p className="text-gray-500 dark:text-gray-400 mb-8">Save items you love to come back to them later.</p>
      <Link to="/products" className="inline-flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white px-8 py-3 rounded-xl font-semibold transition-all">
        Discover Products
      </Link>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="font-display text-3xl font-bold text-gray-900 dark:text-white mb-2">Wishlist</h1>
      <p className="text-gray-500 dark:text-gray-400 mb-8">{items.length} item{items.length !== 1 ? "s" : ""} saved</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {items.map(product => (
          <div key={product.id} className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
            <div className="relative">
              <Link to={`/products/${product.id}`}>
                <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
              </Link>
              <button
                onClick={() => toggleWishlist(product)}
                className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md text-red-500 hover:bg-red-50 transition-colors"
              >
                <Heart size={16} fill="currentColor" />
              </button>
            </div>
            <div className="p-4">
              <p className="text-xs text-brand-500 font-medium mb-1">{product.category}</p>
              <Link to={`/products/${product.id}`}>
                <h3 className="font-semibold text-gray-900 dark:text-white text-sm hover:text-brand-500 transition-colors line-clamp-2 mb-2">
                  {product.name}
                </h3>
              </Link>
              <StarRating rating={product.rating} reviews={product.reviews} />
              <div className="flex items-center gap-2 mt-2 mb-3">
                <span className="font-bold text-gray-900 dark:text-white">{formatPrice(product.price)}</span>
                <span className="text-sm text-gray-400 line-through">{formatPrice(product.originalPrice)}</span>
              </div>
              <button
                onClick={() => addItem(product)}
                className="w-full flex items-center justify-center gap-2 bg-gray-900 dark:bg-brand-500 hover:bg-brand-500 dark:hover:bg-brand-600 text-white py-2.5 rounded-xl text-sm font-medium transition-colors"
              >
                <ShoppingCart size={15} /> Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
