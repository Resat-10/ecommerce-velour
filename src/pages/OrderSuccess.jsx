import { Link } from "react-router-dom";
import { CheckCircle, Package, Mail } from "lucide-react";

export default function OrderSuccess() {
  const orderId = `VLR-${Math.floor(Math.random() * 900000 + 100000)}`;

  return (
    <div className="max-w-2xl mx-auto px-4 py-20 text-center">
      <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
        <CheckCircle size={40} className="text-emerald-500" />
      </div>
      <h1 className="font-display text-4xl font-bold text-gray-900 dark:text-white mb-3">Order Placed!</h1>
      <p className="text-gray-500 dark:text-gray-400 text-lg mb-2">Thank you for shopping with Velour.</p>
      <p className="text-gray-400 dark:text-gray-500 mb-8">
        Order ID: <span className="font-mono font-semibold text-gray-900 dark:text-white">{orderId}</span>
      </p>

      <div className="grid sm:grid-cols-2 gap-4 mb-10">
        <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-5 text-left">
          <Package size={20} className="text-brand-500 mb-3" />
          <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-1">Estimated Delivery</h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm">3–5 business days</p>
        </div>
        <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-5 text-left">
          <Mail size={20} className="text-brand-500 mb-3" />
          <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-1">Confirmation Email</h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm">Sent to your email address</p>
        </div>
      </div>

      <div className="flex gap-3 justify-center">
        <Link to="/products" className="px-6 py-3 bg-brand-500 hover:bg-brand-600 text-white rounded-xl font-medium text-sm transition-all">
          Continue Shopping
        </Link>
        <Link to="/" className="px-6 py-3 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-xl font-medium text-sm transition-all">
          Go Home
        </Link>
      </div>
    </div>
  );
}
