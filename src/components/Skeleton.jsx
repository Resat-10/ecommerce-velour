export function ProductCardSkeleton() {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 animate-pulse">
      <div className="h-52 bg-gray-100 dark:bg-gray-800" />
      <div className="p-4 space-y-3">
        <div className="h-3 w-20 bg-gray-100 dark:bg-gray-800 rounded" />
        <div className="h-4 w-full bg-gray-100 dark:bg-gray-800 rounded" />
        <div className="h-4 w-3/4 bg-gray-100 dark:bg-gray-800 rounded" />
        <div className="h-3 w-28 bg-gray-100 dark:bg-gray-800 rounded" />
        <div className="h-6 w-24 bg-gray-100 dark:bg-gray-800 rounded" />
        <div className="h-10 w-full bg-gray-100 dark:bg-gray-800 rounded-xl" />
      </div>
    </div>
  );
}

export function ProductGridSkeleton({ count = 8 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, i) => <ProductCardSkeleton key={i} />)}
    </div>
  );
}
