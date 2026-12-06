
import {
  Search,
  ShoppingCart,
  Menu,
  X,
  User,
  Heart,
  Package,
  Settings,
  Home,
} from "lucide-react";
import { useState } from "react";

function SearchBox({ searchQuery, setSearchQuery, products = [] }) {
  const [showSuggestions, setShowSuggestions] = useState(false);

  const suggestions = [
    ...new Set([
      ...products.map((product) => product.name).filter(Boolean),
      ...products.map((product) => product.category).filter(Boolean),
    ]),
  ]
    .filter((item) =>
      item.toLowerCase().includes(searchQuery.trim().toLowerCase())
    )
    .slice(0, 6);

  function selectSuggestion(value) {
    setSearchQuery(value);
    setShowSuggestions(false);
  }

  return (
    <div className="relative w-full">
      <div className="flex items-center w-full bg-gray-100 rounded-xl px-3 sm:px-4 border border-transparent focus-within:border-blue-400 focus-within:bg-white transition">
        <Search size={19} className="text-gray-500 shrink-0" />

        <input
          type="text"
          placeholder="Search products or categories..."
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setShowSuggestions(true);
          }}
          onFocus={() => setShowSuggestions(true)}
          onBlur={() => {
            setTimeout(() => setShowSuggestions(false), 150);
          }}
          className="w-full bg-transparent outline-none px-3 py-3 text-sm text-gray-800"
        />

        {searchQuery && (
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setShowSuggestions(false);
            }}
            className="text-gray-400 hover:text-gray-700"
            aria-label="Clear search"
          >
            <X size={18} />
          </button>
        )}
      </div>

      {showSuggestions && searchQuery.trim() && (
        <div className="absolute top-full left-0 mt-2 w-full bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-[100]">
          {suggestions.length > 0 ? (
            <>
              <p className="px-4 pt-3 pb-2 text-[10px] font-bold tracking-wider text-gray-400 uppercase">
                Search Suggestions
              </p>

              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onMouseDown={() => selectSuggestion(suggestion)}
                  className="flex items-center gap-3 w-full px-4 py-3 text-left text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition"
                >
                  <Search size={15} className="text-gray-400" />
                  <span>{suggestion}</span>
                </button>
              ))}
            </>
          ) : (
            <p className="px-4 py-4 text-sm text-gray-500">
              No suggestions found
            </p>
          )}
        </div>
      )}
    </div>
  );
}

function Navbar({
  products = [],
  cartCount = 0,
  wishlistCount = 0,
  ordersCount = 0,
  onCartClick,
  onWishlistClick,
  onOrdersClick,
  onAdminClick,
  searchQuery = "",
  setSearchQuery = () => {},
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="h-[68px] flex items-center justify-between gap-3">
          {/* Logo */}
          <a href="/" className="flex items-center gap-1.5 shrink-0">
            <div className="bg-blue-600 text-white w-9 h-9 rounded-xl flex items-center justify-center font-bold text-lg">
              S
            </div>

            <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-gray-900">
              Shop<span className="text-blue-600">Now</span>
            </span>
          </a>

          {/* Desktop Search */}
          <div className="hidden md:flex flex-1 max-w-[500px] mx-5">
            <SearchBox
              products={products}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
            />
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-1.5">
            <button
              onClick={() => {
                onOrdersClick?.();
                closeMenu();
              }}
              className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-gray-700 hover:bg-gray-100 transition"
            >
              <Package size={19} />
              <span className="text-sm font-medium">My Orders</span>

              {ordersCount > 0 && (
                <span className="bg-blue-100 text-blue-700 text-xs rounded-full px-2 py-0.5">
                  {ordersCount}
                </span>
              )}
            </button>

            <button
              onClick={onAdminClick}
              className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-gray-700 hover:bg-gray-100 transition"
            >
              <Settings size={19} />
              <span className="text-sm font-medium">Admin</span>
            </button>

            <button
              onClick={onWishlistClick}
              className="relative flex items-center gap-2 px-3 py-2.5 rounded-xl text-gray-700 hover:bg-gray-100 transition"
            >
              <Heart size={20} />
              <span className="text-sm font-medium">Wishlist</span>

              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              onClick={onCartClick}
              className="relative flex items-center gap-2 px-3 py-2.5 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition"
            >
              <ShoppingCart size={20} />
              <span className="text-sm font-semibold">Cart</span>

              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 bg-orange-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile Actions */}
          <div className="flex lg:hidden items-center gap-1">
            <button
              onClick={onWishlistClick}
              className="relative p-2.5 rounded-xl hover:bg-gray-100 text-gray-700"
            >
              <Heart size={21} />
              {wishlistCount > 0 && (
                <span className="absolute top-0 right-0 min-w-4 h-4 px-1 bg-red-500 text-white text-[10px] rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              onClick={onCartClick}
              className="relative p-2.5 rounded-xl hover:bg-gray-100 text-gray-700"
            >
              <ShoppingCart size={21} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 min-w-4 h-4 px-1 bg-blue-600 text-white text-[10px] rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl hover:bg-gray-100 text-gray-700"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden pb-3">
          <SearchBox
            products={products}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white shadow-lg">
          <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 py-3 space-y-1">
            <button
              onClick={closeMenu}
              className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-gray-100 text-gray-700"
            >
              <Home size={19} />
              <span className="font-medium text-sm">Home</span>
            </button>

            <button
              onClick={() => {
                document.getElementById("products")?.scrollIntoView({
                  behavior: "smooth",
                });
                closeMenu();
              }}
              className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-gray-100 text-gray-700"
            >
              <Search size={19} />
              <span className="font-medium text-sm">Products</span>
            </button>

            <button
              onClick={() => {
                onOrdersClick?.();
                closeMenu();
              }}
              className="flex items-center justify-between w-full p-3 rounded-xl hover:bg-gray-100 text-gray-700"
            >
              <span className="flex items-center gap-3">
                <Package size={19} />
                <span className="font-medium text-sm">My Orders</span>
              </span>
              <span className="text-xs bg-gray-100 px-2 py-1 rounded-full">
                {ordersCount}
              </span>
            </button>

            <button
              onClick={() => {
                onWishlistClick?.();
                closeMenu();
              }}
              className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-gray-100 text-gray-700"
            >
              <Heart size={19} />
              <span className="font-medium text-sm">Wishlist</span>
            </button>

            <button
              onClick={() => {
                onAdminClick?.();
                closeMenu();
              }}
              className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-gray-100 text-gray-700"
            >
              <Settings size={19} />
              <span className="font-medium text-sm">Admin Dashboard</span>
            </button>

            <button
              onClick={() => {
                onCartClick?.();
                closeMenu();
              }}
              className="flex items-center justify-between w-full p-3 rounded-xl hover:bg-blue-50 text-blue-700"
            >
              <span className="flex items-center gap-3">
                <ShoppingCart size={19} />
                <span className="font-medium text-sm">Shopping Cart</span>
              </span>
              <span className="text-xs bg-blue-100 px-2 py-1 rounded-full">
                {cartCount} items
              </span>
            </button>

            <button
              className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-gray-100 text-gray-700"
              onClick={closeMenu}
            >
              <User size={19} />
              <span className="font-medium text-sm">Login</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
