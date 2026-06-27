import { useState } from "react";
import { Link } from "react-router-dom";
import { Trash2, Plus, Minus, ShoppingBag, Tag, X } from "lucide-react";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/helpers";

export default function Cart() {
  const { items, removeItem, updateQty, subtotal, discount, shipping, total, coupon, applyCoupon, removeCoupon } = useCart();
  const [couponInput, setCouponInput] = useState("");
  const [couponError, setCouponError] = useState("");
  const [couponSuccess, setCouponSuccess] = useState("");

  const handleCoupon = () => {
    if (!couponInput.trim()) return;
    const result = applyCoupon(couponInput.trim());
    if (result.success) {
      setCouponSuccess(`${result.discount}% discount applied!`);
      setCouponError("");
    } else {
      setCouponError("Invalid coupon code. Try VELOUR10, SAVE20, or FIRST30.");
      setCouponSuccess("");
    }
  };

  if (items.length === 0) return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
      <ShoppingBag size={64} className="mx-auto text-gray-200 dark:text-gray-700 mb-6" />
      <h2 className="font-display text-3xl font-bold text-gray-900 dark:text-white mb-3">Your cart is empty</h2>
      <p className="text-gray-500 dark:text-gray-400 mb-8">Looks like you haven't added anything yet.</p>
      <Link to="/products" className="inline-flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white px-8 py-3 rounded-xl font-semibold transition-all">
        Start Shopping
      </Link>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="font-display text-3xl font-bold text-gray-900 dark:text-white mb-8">Shopping Cart</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map(item => (
            <div key={item.id} className="flex gap-4 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl p-4">
              <Link to={`/products/${item.id}`}>
                <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-xl flex-shrink-0" />
              </Link>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-brand-500 font-medium mb-0.5">{item.category}</p>
                <Link to={`/products/${item.id}`}>
                  <h3 className="font-semibold text-gray-900 dark:text-white text-sm hover:text-brand-500 transition-colors line-clamp-2">{item.name}</h3>
                </Link>
                <p className="text-xs text-gray-400 mt-1">SKU: {item.sku}</p>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
                    <button onClick={() => updateQty(item.id, item.quantity - 1)} className="px-2.5 py-1.5 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                      <Minus size={14} />
                    </button>
                    <span className="px-3 py-1.5 text-sm font-medium text-gray-900 dark:text-white">{item.quantity}</span>
                    <button onClick={() => updateQty(item.id, item.quantity + 1)} className="px-2.5 py-1.5 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                      <Plus size={14} />
                    </button>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-gray-900 dark:text-white">{formatPrice(item.price * item.quantity)}</span>
                    <button onClick={() => removeItem(item.id)} className="text-gray-400 hover:text-red-500 transition-colors">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="space-y-4">
          {/* Coupon */}
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl p-5">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
              <Tag size={16} className="text-brand-500" /> Coupon Code
            </h3>
            {coupon ? (
              <div className="flex items-center justify-between px-3 py-2 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl">
                <span className="text-sm font-medium text-emerald-600">{coupon.code} — {coupon.discount}% off</span>
                <button onClick={removeCoupon}><X size={15} className="text-emerald-500" /></button>
              </div>
            ) : (
              <>
                <div className="flex gap-2">
                  <input
                    value={couponInput}
                    onChange={e => { setCouponInput(e.target.value); setCouponError(""); setCouponSuccess(""); }}
                    onKeyDown={e => e.key === "Enter" && handleCoupon()}
                    placeholder="Enter code..."
                    className="flex-1 px-3 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg bg-transparent text-gray-900 dark:text-white outline-none focus:border-brand-400"
                  />
                  <button onClick={handleCoupon} className="px-4 py-2 bg-gray-900 dark:bg-brand-500 text-white rounded-lg text-sm font-medium hover:bg-brand-500 dark:hover:bg-brand-600 transition-colors">
                    Apply
                  </button>
                </div>
                {couponError && <p className="text-xs text-red-500 mt-2">{couponError}</p>}
                {couponSuccess && <p className="text-xs text-emerald-500 mt-2">{couponSuccess}</p>}
                <p className="text-xs text-gray-400 mt-2">Try: VELOUR10, SAVE20, FIRST30</p>
              </>
            )}
          </div>

          {/* Order Summary */}
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl p-5">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Order Summary</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-500">
                  <span>Discount ({coupon?.discount}%)</span>
                  <span>-{formatPrice(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Shipping</span>
                <span>{shipping === 0 ? <span className="text-emerald-500">Free</span> : formatPrice(shipping)}</span>
              </div>
              {shipping > 0 && (
                <p className="text-xs text-gray-400">Add {formatPrice(100 - subtotal)} more for free shipping</p>
              )}
              <div className="border-t border-gray-100 dark:border-gray-800 pt-3 flex justify-between font-bold text-gray-900 dark:text-white text-base">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>
            <Link
              to="/checkout"
              className="mt-5 w-full flex items-center justify-center gap-2 bg-brand-500 hover:bg-brand-600 text-white py-3.5 rounded-xl font-semibold text-sm transition-all shadow-lg shadow-brand-500/20"
            >
              Proceed to Checkout
            </Link>
            <Link to="/products" className="mt-3 w-full flex items-center justify-center text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">
              ← Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
