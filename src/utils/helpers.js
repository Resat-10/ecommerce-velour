export const formatPrice = (price) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(price);

export const getDiscount = (original, current) =>
  Math.round(((original - current) / original) * 100);

export const truncate = (str, len = 60) =>
  str.length > len ? str.slice(0, len) + "…" : str;

export const recentlyViewed = {
  get: () => JSON.parse(localStorage.getItem("velour_recent") || "[]"),
  add: (product) => {
    let items = recentlyViewed.get();
    items = [product, ...items.filter(i => i.id !== product.id)].slice(0, 6);
    localStorage.setItem("velour_recent", JSON.stringify(items));
  },
};
