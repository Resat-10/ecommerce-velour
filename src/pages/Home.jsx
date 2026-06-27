import { Link } from "react-router-dom";
import { ArrowRight, Truck, Shield, RotateCcw, Headphones } from "lucide-react";
import { products, categories } from "../data/products";
import ProductCard from "../components/ProductCard";
import { useState, useEffect } from "react";
import { ProductGridSkeleton } from "../components/Skeleton";

const heroSlides = [
  {
    title: "Sound That Moves You",
    subtitle: "Premium audio gear for the discerning listener",
    cta: "Shop Electronics",
    category: "Electronics",
    bg: "from-gray-900 via-gray-800 to-brand-900",
    img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80",
  },
  {
    title: "Dress for Every Moment",
    subtitle: "Timeless style meets modern comfort",
    cta: "Shop Clothing",
    category: "Clothing",
    bg: "from-stone-900 via-stone-800 to-stone-700",
    img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80",
  },
  {
    title: "Live Well, Run Far",
    subtitle: "Performance sports gear for your best self",
    cta: "Shop Sports",
    category: "Sports",
    bg: "from-emerald-900 via-emerald-800 to-teal-900",
    img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80",
  },
];

const perks = [
  { Icon: Truck, title: "Free Shipping", desc: "On orders over $100" },
  { Icon: Shield, title: "Secure Payment", desc: "256-bit SSL encryption" },
  { Icon: RotateCcw, title: "Easy Returns", desc: "30-day return policy" },
  { Icon: Headphones, title: "24/7 Support", desc: "Always here to help" },
];

export default function Home() {
  const [slide, setSlide] = useState(0);
  const [loading, setLoading] = useState(true);
  const featured = products.filter(p => p.badge === "Best Seller").slice(0, 4);
  const newArrivals = products.filter(p => p.badge === "New").slice(0, 4);

  useEffect(() => {
    const t = setInterval(() => setSlide(s => (s + 1) % heroSlides.length), 5000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    setTimeout(() => setLoading(false), 800);
  }, []);

  const current = heroSlides[slide];

  return (
    <div>
      {/* Hero */}
      <section className={`relative bg-gradient-to-br ${current.bg} min-h-[560px] flex items-center transition-all duration-700`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid md:grid-cols-2 gap-12 items-center w-full">
          <div>
            <span className="inline-block text-brand-400 text-sm font-semibold uppercase tracking-widest mb-4">
              Featured Collection
            </span>
            <h1 className="font-display text-5xl md:text-6xl text-white font-bold leading-tight mb-5">
              {current.title}
            </h1>
            <p className="text-gray-300 text-lg mb-8 max-w-md">{current.subtitle}</p>
            <div className="flex gap-3 flex-wrap">
              <Link
                to={`/products?category=${current.category}`}
                className="inline-flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white px-6 py-3 rounded-xl font-semibold text-sm transition-all shadow-lg shadow-brand-500/30"
              >
                {current.cta} <ArrowRight size={16} />
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 border border-white/30 text-white hover:bg-white/10 px-6 py-3 rounded-xl font-semibold text-sm transition-all"
              >
                View All
              </Link>
            </div>
            {/* Slide dots */}
            <div className="flex gap-2 mt-8">
              {heroSlides.map((_, i) => (
                <button key={i} onClick={() => setSlide(i)}
                  className={`h-1.5 rounded-full transition-all ${i === slide ? "w-8 bg-brand-400" : "w-3 bg-white/30"}`} />
              ))}
            </div>
          </div>
          <div className="hidden md:flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-brand-500/20 rounded-full blur-3xl scale-110" />
              <img
                src={current.img}
                alt="Hero product"
                className="relative w-80 h-80 object-cover rounded-3xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Perks */}
      <section className="bg-gray-50 dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          {perks.map(({ Icon, title, desc }) => (
            <div key={title} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand-50 dark:bg-brand-900/30 flex items-center justify-center flex-shrink-0">
                <Icon size={20} className="text-brand-500" />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900 dark:text-white">{title}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="font-display text-3xl font-bold text-gray-900 dark:text-white mb-8">Browse by Category</h2>
        <div className="flex flex-wrap gap-3">
          {categories.slice(1).map(cat => (
            <Link
              key={cat}
              to={`/products?category=${encodeURIComponent(cat)}`}
              className="px-5 py-2.5 bg-gray-100 dark:bg-gray-800 hover:bg-brand-500 hover:text-white dark:hover:bg-brand-500 text-gray-700 dark:text-gray-300 rounded-full text-sm font-medium transition-all"
            >
              {cat}
            </Link>
          ))}
        </div>
      </section>

      {/* Best Sellers */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-display text-3xl font-bold text-gray-900 dark:text-white">Best Sellers</h2>
          <Link to="/products?badge=Best+Seller" className="flex items-center gap-1.5 text-brand-500 hover:text-brand-600 font-medium text-sm">
            View all <ArrowRight size={16} />
          </Link>
        </div>
        {loading ? <ProductGridSkeleton count={4} /> : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </section>

      {/* Banner */}
      <section className="bg-gradient-to-r from-brand-500 to-brand-600 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-white/80 text-sm font-semibold uppercase tracking-widest mb-3">Limited Time</p>
          <h2 className="font-display text-4xl font-bold text-white mb-3">Get 30% Off Your First Order</h2>
          <p className="text-brand-100 text-lg mb-8">Use code <strong className="text-white">FIRST30</strong> at checkout</p>
          <Link to="/products" className="inline-flex items-center gap-2 bg-white text-brand-600 hover:bg-brand-50 px-8 py-3 rounded-xl font-bold text-sm transition-all shadow-lg">
            Shop Now <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-display text-3xl font-bold text-gray-900 dark:text-white">New Arrivals</h2>
          <Link to="/products?badge=New" className="flex items-center gap-1.5 text-brand-500 hover:text-brand-600 font-medium text-sm">
            View all <ArrowRight size={16} />
          </Link>
        </div>
        {loading ? <ProductGridSkeleton count={4} /> : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivals.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </section>
    </div>
  );
}
