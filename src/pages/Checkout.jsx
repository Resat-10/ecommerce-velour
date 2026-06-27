import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Check, CreditCard, Truck, ChevronRight } from "lucide-react";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/helpers";
import { toast } from "../utils/toast";

const steps = ["Shipping", "Payment", "Review"];

export default function Checkout() {
  const { items, subtotal, discount, shipping, total, coupon, clearCart } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [placing, setPlacing] = useState(false);

  const [shipping_info, setShippingInfo] = useState({
    firstName: "", lastName: "", email: "", phone: "",
    address: "", city: "", state: "", zip: "", country: "US"
  });
  const [payment, setPayment] = useState({
    cardName: "", cardNumber: "", expiry: "", cvv: ""
  });

  const updateShipping = e => setShippingInfo(p => ({ ...p, [e.target.name]: e.target.value }));
  const updatePayment = e => setPayment(p => ({ ...p, [e.target.name]: e.target.value }));

  const formatCard = val => val.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
  const formatExpiry = val => val.replace(/\D/g, "").slice(0, 4).replace(/^(.{2})(.+)/, "$1/$2");

  const isShippingValid = Object.values(shipping_info).every(v => v.trim());
  const isPaymentValid = Object.values(payment).every(v => v.trim());

  const placeOrder = async () => {
    setPlacing(true);
    await new Promise(r => setTimeout(r, 1500));
    clearCart();
    toast.success("Order placed successfully! 🎉");
    navigate("/order-success");
  };

  if (items.length === 0) return (
    <div className="max-w-7xl mx-auto px-4 py-20 text-center">
      <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-4">No items to checkout</h2>
      <Link to="/products" className="text-brand-500 hover:underline">← Shop now</Link>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="font-display text-3xl font-bold text-gray-900 dark:text-white mb-8">Checkout</h1>

      {/* Steps */}
      <div className="flex items-center mb-10">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center">
            <div className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                i < step ? "bg-emerald-500 text-white" :
                i === step ? "bg-brand-500 text-white" :
                "bg-gray-100 dark:bg-gray-800 text-gray-400"
              }`}>
                {i < step ? <Check size={14} /> : i + 1}
              </div>
              <span className={`text-sm font-medium hidden sm:block ${i === step ? "text-gray-900 dark:text-white" : "text-gray-400"}`}>{s}</span>
            </div>
            {i < steps.length - 1 && (
              <div className={`h-px w-12 sm:w-20 mx-2 ${i < step ? "bg-emerald-500" : "bg-gray-200 dark:bg-gray-700"}`} />
            )}
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="lg:col-span-2">
          {step === 0 && (
            <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl p-6">
              <h2 className="font-semibold text-gray-900 dark:text-white mb-5 flex items-center gap-2">
                <Truck size={18} className="text-brand-500" /> Shipping Information
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { name: "firstName", label: "First Name", type: "text" },
                  { name: "lastName", label: "Last Name", type: "text" },
                  { name: "email", label: "Email", type: "email", full: true },
                  { name: "phone", label: "Phone", type: "tel" },
                  { name: "address", label: "Address", type: "text", full: true },
                  { name: "city", label: "City", type: "text" },
                  { name: "state", label: "State", type: "text" },
                  { name: "zip", label: "ZIP Code", type: "text" },
                ].map(f => (
                  <div key={f.name} className={f.full ? "sm:col-span-2" : ""}>
                    <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5">{f.label}</label>
                    <input
                      type={f.type}
                      name={f.name}
                      value={shipping_info[f.name]}
                      onChange={updateShipping}
                      className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl text-sm bg-transparent text-gray-900 dark:text-white outline-none focus:border-brand-400 transition-colors"
                    />
                  </div>
                ))}
              </div>
              <button
                onClick={() => isShippingValid ? setStep(1) : toast.error("Please fill all fields")}
                className="mt-6 flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white px-6 py-3 rounded-xl font-medium text-sm transition-all"
              >
                Continue to Payment <ChevronRight size={16} />
              </button>
            </div>
          )}

          {step === 1 && (
            <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl p-6">
              <h2 className="font-semibold text-gray-900 dark:text-white mb-5 flex items-center gap-2">
                <CreditCard size={18} className="text-brand-500" /> Payment Details
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5">Name on Card</label>
                  <input name="cardName" value={payment.cardName} onChange={updatePayment}
                    className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl text-sm bg-transparent text-gray-900 dark:text-white outline-none focus:border-brand-400" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5">Card Number</label>
                  <input
                    name="cardNumber"
                    value={payment.cardNumber}
                    onChange={e => setPayment(p => ({ ...p, cardNumber: formatCard(e.target.value) }))}
                    placeholder="1234 5678 9012 3456"
                    maxLength={19}
                    className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl text-sm bg-transparent text-gray-900 dark:text-white outline-none focus:border-brand-400 font-mono tracking-wider"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5">Expiry</label>
                    <input
                      name="expiry"
                      value={payment.expiry}
                      onChange={e => setPayment(p => ({ ...p, expiry: formatExpiry(e.target.value) }))}
                      placeholder="MM/YY"
                      maxLength={5}
                      className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl text-sm bg-transparent text-gray-900 dark:text-white outline-none focus:border-brand-400"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5">CVV</label>
                    <input
                      name="cvv"
                      value={payment.cvv}
                      onChange={e => setPayment(p => ({ ...p, cvv: e.target.value.replace(/\D/g, "").slice(0, 4) }))}
                      placeholder="123"
                      maxLength={4}
                      className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl text-sm bg-transparent text-gray-900 dark:text-white outline-none focus:border-brand-400"
                    />
                  </div>
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={() => setStep(0)} className="px-5 py-3 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 rounded-xl text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800">
                  Back
                </button>
                <button
                  onClick={() => isPaymentValid ? setStep(2) : toast.error("Please fill all fields")}
                  className="flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white px-6 py-3 rounded-xl font-medium text-sm transition-all"
                >
                  Review Order <ChevronRight size={16} />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl p-6">
              <h2 className="font-semibold text-gray-900 dark:text-white mb-5">Review Your Order</h2>
              <div className="space-y-3 mb-6">
                {items.map(item => (
                  <div key={item.id} className="flex gap-3 items-center">
                    <img src={item.image} alt={item.name} className="w-14 h-14 object-cover rounded-xl" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 dark:text-white line-clamp-1">{item.name}</p>
                      <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                    </div>
                    <span className="text-sm font-bold text-gray-900 dark:text-white">{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-100 dark:border-gray-800 pt-4 mb-5 text-sm space-y-1.5">
                <div className="flex justify-between text-gray-500"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
                {discount > 0 && <div className="flex justify-between text-emerald-500"><span>Discount</span><span>-{formatPrice(discount)}</span></div>}
                <div className="flex justify-between text-gray-500"><span>Shipping</span><span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span></div>
                <div className="flex justify-between font-bold text-gray-900 dark:text-white text-base pt-2 border-t border-gray-100 dark:border-gray-800">
                  <span>Total</span><span>{formatPrice(total)}</span>
                </div>
              </div>
              <div className="flex gap-3">
                <button onClick={() => setStep(1)} className="px-5 py-3 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 rounded-xl text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800">
                  Back
                </button>
                <button
                  onClick={placeOrder}
                  disabled={placing}
                  className="flex-1 flex items-center justify-center gap-2 bg-brand-500 hover:bg-brand-600 disabled:opacity-70 text-white py-3 rounded-xl font-semibold text-sm transition-all"
                >
                  {placing ? "Placing Order…" : `Place Order · ${formatPrice(total)}`}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Order Summary Sidebar */}
        <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl p-5 h-fit">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Order Summary</h3>
          <div className="space-y-3 mb-4">
            {items.map(item => (
              <div key={item.id} className="flex gap-2 text-sm">
                <img src={item.image} alt={item.name} className="w-10 h-10 object-cover rounded-lg flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-gray-700 dark:text-gray-300 line-clamp-1 text-xs">{item.name}</p>
                  <p className="text-gray-400 text-xs">× {item.quantity}</p>
                </div>
                <span className="text-xs font-medium text-gray-900 dark:text-white">{formatPrice(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-100 dark:border-gray-800 pt-3 space-y-1.5 text-sm">
            <div className="flex justify-between text-gray-500"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
            {discount > 0 && <div className="flex justify-between text-emerald-500"><span>Coupon ({coupon?.code})</span><span>-{formatPrice(discount)}</span></div>}
            <div className="flex justify-between text-gray-500"><span>Shipping</span><span>{shipping === 0 ? <span className="text-emerald-500">Free</span> : formatPrice(shipping)}</span></div>
            <div className="flex justify-between font-bold text-gray-900 dark:text-white pt-2 border-t border-gray-100 dark:border-gray-800">
              <span>Total</span><span>{formatPrice(total)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
