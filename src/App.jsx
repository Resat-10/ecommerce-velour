import { Routes, Route, ScrollRestoration } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import Login from "./pages/Login";
import Register from "./pages/Register";

function ScrollToTop() {
  // Scroll to top on route change
  if (typeof window !== "undefined") {
    const { pathname } = window.location;
    const last = ScrollToTop._last;
    if (last !== pathname) {
      ScrollToTop._last = pathname;
      setTimeout(() => window.scrollTo(0, 0), 0);
    }
  }
  return null;
}

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex flex-col">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order-success" element={<OrderSuccess />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={
            <div className="text-center py-20">
              <p className="text-6xl mb-4">404</p>
              <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-4">Page not found</h2>
              <a href="/" className="text-brand-500 hover:underline">← Go home</a>
            </div>
          } />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
