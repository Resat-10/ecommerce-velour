import { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal, X, ChevronDown } from "lucide-react";
import { products, categories } from "../data/products";
import ProductCard from "../components/ProductCard";
import { ProductGridSkeleton } from "../components/Skeleton";

const sortOptions = [
  { label: "Featured", value: "featured" },
  { label: "Price: Low to High", value: "price_asc" },
  { label: "Price: High to Low", value: "price_desc" },
  { label: "Best Rating", value: "rating" },
  { label: "Most Reviews", value: "reviews" },
  { label: "Newest", value: "newest" },
];

const priceRanges = [
  { label: "Under $50", min: 0, max: 50 },
  { label: "$50 – $100", min: 50, max: 100 },
  { label: "$100 – $300", min: 100, max: 300 },
  { label: "$300+", min: 300, max: Infinity },
];

const ITEMS_PER_PAGE = 8;

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [sort, setSort] = useState("featured");
  const [selectedCat, setSelectedCat] = useState(searchParams.get("category") || "All");
  const [priceRange, setPriceRange] = useState(null);
  const [minRating, setMinRating] = useState(0);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const search = searchParams.get("search") || "";
  const badge = searchParams.get("badge") || "";

  useEffect(() => {
    const cat = searchParams.get("category");
    if (cat) setSelectedCat(cat);
  }, [searchParams]);

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(t);
  }, [selectedCat, sort, priceRange, minRating, search]);

  useEffect(() => { setPage(1); }, [selectedCat, sort, priceRange, minRating, search]);

  const filtered = useMemo(() => {
    let items = [...products];
    if (search) items = items.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase()));
    if (badge) items = items.filter(p => p.badge === badge);
    if (selectedCat !== "All") items = items.filter(p => p.category === selectedCat);
    if (priceRange) items = items.filter(p => p.price >= priceRange.min && p.price < priceRange.max);
    if (minRating > 0) items = items.filter(p => p.rating >= minRating);

    switch (sort) {
      case "price_asc": return items.sort((a, b) => a.price - b.price);
      case "price_desc": return items.sort((a, b) => b.price - a.price);
      case "rating": return items.sort((a, b) => b.rating - a.rating);
      case "reviews": return items.sort((a, b) => b.reviews - a.reviews);
      default: return items;
    }
  }, [search, badge, selectedCat, priceRange, minRating, sort]);

  const paginated = filtered.slice(0, page * ITEMS_PER_PAGE);
  const hasMore = paginated.length < filtered.length;

  const clearFilters = () => {
    setSelectedCat("All");
    setPriceRange(null);
    setMinRating(0);
    setSort("featured");
    setSearchParams({});
  };

  const activeFilters = [selectedCat !== "All" && selectedCat, priceRange && priceRange.label, minRating > 0 && `${minRating}+ Stars`].filter(Boolean);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-3xl font-bold text-gray-900 dark:text-white">
            {search ? `Results for "${search}"` : selectedCat !== "All" ? selectedCat : "All Products"}
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">{filtered.length} products found</p>
        </div>
        <div className="flex items-center gap-3">
          {/* Sort */}
          <div className="relative hidden md:block">
            <select
              value={sort}
              onChange={e => setSort(e.target.value)}
              className="appearance-none pl-4 pr-8 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 outline-none cursor-pointer"
            >
              {sortOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
          <button
            onClick={() => setFiltersOpen(o => !o)}
            className="flex items-center gap-2 px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
          >
            <SlidersHorizontal size={16} /> Filters
            {activeFilters.length > 0 && (
              <span className="w-5 h-5 bg-brand-500 text-white rounded-full text-xs flex items-center justify-center">{activeFilters.length}</span>
            )}
          </button>
        </div>
      </div>

      {/* Active filters */}
      {activeFilters.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-5">
          {activeFilters.map(f => (
            <span key={f} className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-50 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 rounded-full text-xs font-medium">
              {f}
              <button onClick={clearFilters}><X size={12} /></button>
            </span>
          ))}
          <button onClick={clearFilters} className="text-xs text-gray-500 hover:text-gray-900 dark:hover:text-white underline ml-1">
            Clear all
          </button>
        </div>
      )}

      <div className="flex gap-8">
        {/* Filter Panel */}
        <aside className={`${filtersOpen ? "block" : "hidden"} md:block w-full md:w-56 flex-shrink-0`}>
          <div className="space-y-7">
            {/* Categories */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-3">Category</h3>
              <div className="space-y-1">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => { setSelectedCat(cat); setSearchParams(cat !== "All" ? { category: cat } : {}); }}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                      selectedCat === cat
                        ? "bg-brand-50 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 font-medium"
                        : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Price */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-3">Price Range</h3>
              <div className="space-y-1">
                {priceRanges.map(r => (
                  <button
                    key={r.label}
                    onClick={() => setPriceRange(priceRange?.label === r.label ? null : r)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                      priceRange?.label === r.label
                        ? "bg-brand-50 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 font-medium"
                        : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800"
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Rating */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-3">Min Rating</h3>
              <div className="space-y-1">
                {[4, 3, 2].map(r => (
                  <button
                    key={r}
                    onClick={() => setMinRating(minRating === r ? 0 : r)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                      minRating === r
                        ? "bg-brand-50 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 font-medium"
                        : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800"
                    }`}
                  >
                    {"★".repeat(r)} & up
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile sort */}
            <div className="md:hidden">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-3">Sort by</h3>
              <select
                value={sort}
                onChange={e => setSort(e.target.value)}
                className="w-full pl-3 pr-8 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 outline-none"
              >
                {sortOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </div>
          </div>
        </aside>

        {/* Products */}
        <div className="flex-1 min-w-0">
          {loading ? (
            <ProductGridSkeleton count={ITEMS_PER_PAGE} />
          ) : filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-6xl mb-4">🔍</p>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No products found</h3>
              <p className="text-gray-500 mb-6">Try adjusting your filters or search terms.</p>
              <button onClick={clearFilters} className="px-6 py-2.5 bg-brand-500 text-white rounded-xl font-medium">
                Clear Filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {paginated.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
              {hasMore && (
                <div className="text-center mt-10">
                  <button
                    onClick={() => setPage(p => p + 1)}
                    className="px-8 py-3 border-2 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-brand-500 hover:text-brand-500 rounded-xl font-medium transition-all"
                  >
                    Load More ({filtered.length - paginated.length} remaining)
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
