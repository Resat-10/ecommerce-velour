import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ShoppingCart, Heart, Share2, Check, ArrowLeft, Minus, Plus } from "lucide-react";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import StarRating from "../components/StarRating";
import ProductCard from "../components/ProductCard";
import { formatPrice, getDiscount, recentlyViewed } from "../utils/helpers";

export default function ProductDetails() {
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id));
  const { addItem } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [tab, setTab] = useState("description");

  useEffect(() => {
    if (product) {
      recentlyViewed.add(product);
      setActiveImg(0);
    }
  }, [product]);

  if (!product) return (
    <div className="max-w-7xl mx-auto px-4 py-20 text-center">
      <p className="text-6xl mb-4">😕</p>
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Product not found</h2>
      <Link to="/products" className="text-brand-500 hover:underline">← Back to products</Link>
    </div>
  );

  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  const wished = isWishlisted(product.id);
  const discount = getDiscount(product.originalPrice, product.price);

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-8">
        <Link to="/" className="hover:text-brand-500">Home</Link>
        <span>/</span>
        <Link to="/products" className="hover:text-brand-500">Products</Link>
        <span>/</span>
        <Link to={`/products?category=${product.category}`} className="hover:text-brand-500">{product.category}</Link>
        <span>/</span>
        <span className="text-gray-900 dark:text-white truncate max-w-xs">{product.name}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-12 mb-16">
        {/* Images */}
        <div>
          <div className="relative rounded-3xl overflow-hidden bg-gray-50 dark:bg-gray-800 aspect-square mb-4">
            {product.badge && (
              <span className={`absolute top-4 left-4 z-10 text-xs font-semibold px-2.5 py-1 rounded-full ${
                product.badge === "Sale" ? "bg-red-500 text-white" :
                product.badge === "New" ? "bg-emerald-500 text-white" : "bg-brand-500 text-white"
              }`}>{product.badge}</span>
            )}
            <img src={product.images[activeImg]} alt={product.name} className="w-full h-full object-cover" />
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button key={i} onClick={() => setActiveImg(i)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                    i === activeImg ? "border-brand-500" : "border-transparent"
                  }`}>
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          <p className="text-brand-500 text-sm font-semibold uppercase tracking-wide mb-2">{product.category}</p>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4 leading-tight">
            {product.name}
          </h1>
          <StarRating rating={product.rating} reviews={product.reviews} size="md" />

          <div className="flex items-baseline gap-4 my-5">
            <span className="text-3xl font-bold text-gray-900 dark:text-white">{formatPrice(product.price)}</span>
            <span className="text-lg text-gray-400 line-through">{formatPrice(product.originalPrice)}</span>
            <span className="px-2.5 py-1 bg-red-50 dark:bg-red-900/30 text-red-500 dark:text-red-400 rounded-full text-sm font-bold">-{discount}%</span>
          </div>

          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">{product.description}</p>

          {/* Features */}
          <ul className="grid grid-cols-2 gap-2 mb-6">
            {product.features.map(f => (
              <li key={f} className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                <Check size={15} className="text-emerald-500 flex-shrink-0" /> {f}
              </li>
            ))}
          </ul>

          {/* SKU */}
          <p className="text-xs text-gray-400 mb-6">SKU: <span className="font-mono">{product.sku}</span></p>

          {/* Qty + Add to cart */}
          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden">
              <button onClick={() => setQty(q => Math.max(1, q - 1))} className="px-3 py-3 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                <Minus size={16} />
              </button>
              <span className="px-4 py-3 text-sm font-semibold text-gray-900 dark:text-white min-w-[3rem] text-center">{qty}</span>
              <button onClick={() => setQty(q => q + 1)} className="px-3 py-3 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                <Plus size={16} />
              </button>
            </div>
            <button
              onClick={handleAddToCart}
              className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-sm transition-all ${
                added
                  ? "bg-emerald-500 text-white"
                  : "bg-gray-900 dark:bg-brand-500 hover:bg-brand-500 dark:hover:bg-brand-600 text-white"
              }`}
            >
              {added ? <><Check size={18} /> Added!</> : <><ShoppingCart size={18} /> Add to Cart</>}
            </button>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => toggleWishlist(product)}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl border text-sm font-medium transition-all ${
                wished
                  ? "border-red-300 bg-red-50 dark:bg-red-900/20 text-red-500"
                  : "border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-red-300 hover:text-red-500"
              }`}
            >
              <Heart size={16} fill={wished ? "currentColor" : "none"} />
              {wished ? "Wishlisted" : "Wishlist"}
            </button>
            <button onClick={() => navigator.share?.({ title: product.name, url: window.location.href })}
              className="flex items-center gap-2 px-5 py-3 rounded-xl border border-gray-200 dark:border-gray-700 text-sm font-medium text-gray-600 dark:text-gray-400 hover:border-gray-300 transition-all">
              <Share2 size={16} /> Share
            </button>
          </div>

          {/* Shipping note */}
          <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl text-sm text-gray-600 dark:text-gray-400">
            🚚 <strong className="text-gray-900 dark:text-white">Free shipping</strong> on orders over $100 · Returns within 30 days
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-16">
        <div className="flex gap-0 border-b border-gray-200 dark:border-gray-700 mb-6">
          {["description", "features", "reviews"].map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-6 py-3 text-sm font-medium capitalize transition-colors border-b-2 -mb-px ${
                tab === t
                  ? "border-brand-500 text-brand-500"
                  : "border-transparent text-gray-500 hover:text-gray-900 dark:hover:text-white"
              }`}
            >{t}</button>
          ))}
        </div>

        {tab === "description" && (
          <div className="prose dark:prose-invert max-w-none">
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{product.description}</p>
          </div>
        )}
        {tab === "features" && (
          <ul className="space-y-2">
            {product.features.map(f => (
              <li key={f} className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                <Check size={16} className="text-emerald-500" /> {f}
              </li>
            ))}
          </ul>
        )}
        {tab === "reviews" && (
          <div>
            <div className="flex items-center gap-6 mb-8">
              <div className="text-center">
                <p className="text-5xl font-bold text-gray-900 dark:text-white">{product.rating}</p>
                <StarRating rating={product.rating} size="lg" />
                <p className="text-sm text-gray-500 mt-1">{product.reviews.toLocaleString()} reviews</p>
              </div>
              <div className="flex-1 space-y-2">
                {[5,4,3,2,1].map(r => (
                  <div key={r} className="flex items-center gap-3">
                    <span className="text-xs text-gray-500 w-3">{r}</span>
                    <div className="flex-1 h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-amber-400 rounded-full"
                        style={{ width: `${r === 5 ? 65 : r === 4 ? 20 : r === 3 ? 10 : r === 2 ? 3 : 2}%` }}
                      />
                    </div>
                    <span className="text-xs text-gray-400 w-8">{r === 5 ? "65%" : r === 4 ? "20%" : r === 3 ? "10%" : r === 2 ? "3%" : "2%"}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-5">
              {[
                { name: "Sarah M.", rating: 5, comment: "Absolutely love this product! Quality is amazing and it arrived fast.", date: "2 days ago" },
                { name: "John D.", rating: 4, comment: "Great value for money. Works exactly as described.", date: "1 week ago" },
                { name: "Emily R.", rating: 5, comment: "This exceeded my expectations. Will definitely buy again!", date: "2 weeks ago" },
              ].map((r, i) => (
                <div key={i} className="p-5 bg-gray-50 dark:bg-gray-800 rounded-2xl">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-9 h-9 rounded-full bg-brand-100 dark:bg-brand-900/50 flex items-center justify-center text-brand-600 font-bold text-sm">
                      {r.name[0]}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">{r.name}</p>
                      <p className="text-xs text-gray-400">{r.date}</p>
                    </div>
                    <div className="ml-auto">
                      <StarRating rating={r.rating} size="sm" />
                    </div>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">{r.comment}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <div>
          <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-6">Related Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      )}
    </div>
  );
}
