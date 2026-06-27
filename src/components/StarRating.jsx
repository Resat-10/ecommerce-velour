export default function StarRating({ rating, reviews, size = "sm" }) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  const sizes = { sm: "text-sm", md: "text-base", lg: "text-lg" };

  return (
    <div className="flex items-center gap-1.5">
      <div className={`flex ${sizes[size]}`}>
        {[1,2,3,4,5].map(i => (
          <span key={i} className={i <= full ? "text-amber-400" : i === full + 1 && half ? "text-amber-300" : "text-gray-300"}>
            ★
          </span>
        ))}
      </div>
      {reviews !== undefined && (
        <span className="text-gray-500 dark:text-gray-400 text-xs">({reviews.toLocaleString()})</span>
      )}
    </div>
  );
}
