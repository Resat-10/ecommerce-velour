import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { ShoppingCart, Heart, User, Search, Moon, Sun, Menu, X, LogOut } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

export default function Navbar() {
  const { itemCount } = useCart();
  const { items: wishItems } = useWishlist();
  const { user, logout } = useAuth();
  const { dark, toggle } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/products?search=${encodeURIComponent(search.trim())}`);
      setSearch("");
      setSearchOpen(false);
    }
  };

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/products", label: "Shop" },
    { to: "/wishlist", label: "Wishlist" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/90 dark:bg-gray-950/90 backdrop-blur-md border-b border-gray-100 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="font-display font-bold text-2xl text-gray-900 dark:text-white tracking-tight">
            Vel<span className="text-brand-500">our</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map(l => (
              <NavLink key={l.to} to={l.to} end={l.to === "/"}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors ${isActive ? "text-brand-500" : "text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"}`
                }>
                {l.label}
              </NavLink>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1">
            {/* Search */}
            {searchOpen ? (
              <form onSubmit={handleSearch} className="hidden md:flex items-center">
                <input
                  autoFocus
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search products..."
                  className="w-48 text-sm border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-1.5 bg-white dark:bg-gray-900 text-gray-900 dark:text-white outline-none focus:border-brand-400"
                />
                <button type="button" onClick={() => setSearchOpen(false)} className="ml-1 p-2 text-gray-500 hover:text-gray-900 dark:hover:text-white">
                  <X size={18} />
                </button>
              </form>
            ) : (
              <button onClick={() => setSearchOpen(true)} className="hidden md:flex p-2 text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors">
                <Search size={20} />
              </button>
            )}

            <button onClick={toggle} className="p-2 text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors">
              {dark ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <Link to="/wishlist" className="relative p-2 text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors">
              <Heart size={20} />
              {wishItems.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                  {wishItems.length}
                </span>
              )}
            </Link>

            <Link to="/cart" className="relative p-2 text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors">
              <ShoppingCart size={20} />
              {itemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-brand-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                  {itemCount}
                </span>
              )}
            </Link>

            {user ? (
              <div className="flex items-center gap-1">
                <span className="hidden md:block text-sm text-gray-600 dark:text-gray-300 px-2">{user.name}</span>
                <button onClick={logout} className="p-2 text-gray-500 hover:text-red-500 transition-colors">
                  <LogOut size={18} />
                </button>
              </div>
            ) : (
              <Link to="/login" className="hidden md:flex items-center gap-1.5 ml-1 px-4 py-2 bg-gray-900 dark:bg-brand-500 hover:bg-brand-500 text-white rounded-xl text-sm font-medium transition-colors">
                <User size={16} /> Sign In
              </Link>
            )}

            <button onClick={() => setMenuOpen(o => !o)} className="md:hidden p-2 text-gray-500">
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-gray-100 dark:border-gray-800 py-3 space-y-1">
            {navLinks.map(l => (
              <NavLink key={l.to} to={l.to} end={l.to === "/"} onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-lg text-sm font-medium ${isActive ? "bg-brand-50 text-brand-500" : "text-gray-700 dark:text-gray-300"}`
                }>
                {l.label}
              </NavLink>
            ))}
            <form onSubmit={handleSearch} className="flex gap-2 px-3 pt-2">
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search..."
                className="flex-1 text-sm border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2 bg-white dark:bg-gray-900 text-gray-900 dark:text-white outline-none"
              />
              <button type="submit" className="px-3 py-2 bg-brand-500 text-white rounded-lg text-sm">Go</button>
            </form>
            {!user && (
              <Link to="/login" onClick={() => setMenuOpen(false)} className="block mx-3 mt-2 text-center px-4 py-2 bg-gray-900 text-white rounded-xl text-sm font-medium">
                Sign In
              </Link>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
