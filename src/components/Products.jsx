
import { useState, useEffect, useMemo } from "react";
import ProductCard from "./ProductCard";
import Hero from "./Hero";

function ProductSkeleton() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden animate-pulse">
      <div className="h-52 sm:h-60 bg-gray-200" />

      <div className="p-4 space-y-4">
        <div className="h-4 bg-gray-200 rounded w-3/4" />
        <div className="h-3 bg-gray-200 rounded w-1/3" />
        <div className="h-6 bg-gray-200 rounded w-1/2" />

        <div className="grid grid-cols-2 gap-2 pt-2">
          <div className="h-10 bg-gray-200 rounded-lg" />
          <div className="h-10 bg-gray-200 rounded-lg" />
        </div>
      </div>
    </div>
  );
}

const categoryIcons = {
  All: "🛍️",
  Electronics: "📱",
  Fashion: "👕",
  Shoes: "👟",
  Accessories: "⌚",
  Home: "🏠",
  Beauty: "✨",
  Books: "📚",
  Sports: "⚽",
  Grocery: "🛒",
};

function Products({
  products = [],
  onAddToCart,
  searchQuery = "",
  selectedCategory,
  setSelectedCategory,
  wishlist = [],
  onToggleWishlist,
}) {
  const [sortBy, setSortBy] = useState("default");
  const [ratingFilter, setRatingFilter] = useState("all");
  const [isLoading, setIsLoading] = useState(true);

  const categories = useMemo(
    () => [
      "All",
      ...new Set(products.map((product) => product.category).filter(Boolean)),
    ],
    [products]
  );

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    const matchesRating =
      ratingFilter === "all" ||
      Number(product.rating) >= Number(ratingFilter);

    return matchesSearch && matchesCategory && matchesRating;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "price-low") return a.price - b.price;
    if (sortBy === "price-high") return b.price - a.price;
    if (sortBy === "rating-high") return b.rating - a.rating;
    return 0;
  });

  // Recommended: highest-rated products
  const recommendedProducts = [...products]
    .sort((a, b) => Number(b.rating || 0) - Number(a.rating || 0))
    .slice(0, 4);

  // Trending: other products from the store
  const recommendedIds = new Set(
    recommendedProducts.map((product) => product.id)
  );

  const trendingProducts = products
    .filter((product) => !recommendedIds.has(product.id))
    .slice(0, 4);

  function resetFilters() {
    setSelectedCategory("All");
    setRatingFilter("all");
    setSortBy("default");
  }

  function selectCategory(category) {
    setSelectedCategory(category);
    document.getElementById("products")?.scrollIntoView({
      behavior: "smooth",
    });
  }

  const cardProps = {
    onAddToCart,
    onToggleWishlist,
  };

  function renderProductCard(product) {
    return (
      <ProductCard
        key={product.id}
        product={product}
        onAddToCart={cardProps.onAddToCart}
        isFavourite={wishlist.some((item) => item.id === product.id)}
        onToggleWishlist={cardProps.onToggleWishlist}
      />
    );
  }

  return (
    <main className="min-h-screen bg-gray-100">

      {/* Hero Banner */}
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 pt-4">
        <div className="overflow-hidden rounded-2xl sm:rounded-3xl">
          <Hero />
        </div>
      </div>

      {/* Homepage content */}
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 py-5 sm:py-8 space-y-5 sm:space-y-7">

        {/* Categories */}
        <section
          id="categories"
          className="bg-white rounded-2xl shadow-sm p-4 sm:p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg sm:text-xl font-bold text-gray-900">
              Shop by Category
            </h2>
          </div>

          <div className="flex gap-3 sm:gap-5 overflow-x-auto py-2  scrollbar-hide pb-1">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => selectCategory(category)}
                className="group flex flex-col items-center gap-2 shrink-0 min-w-[76px] sm:min-w-[100px]"
              >
                <div
                  className={`w-[64px] h-[64px] sm:w-[82px] sm:h-[82px] rounded-2xl flex items-center justify-center text-2xl sm:text-3xl transition-all ${
                    selectedCategory === category
                      ? "bg-blue-100 ring-2 ring-blue-500"
                      : "bg-gray-100 group-hover:bg-blue-50 group-hover:-translate-y-1"
                  }`}
                >
                  {categoryIcons[category] || "🏷️"}
                </div>

                <span
                  className={`text-[11px] sm:text-sm font-medium text-center ${
                    selectedCategory === category
                      ? "text-blue-600"
                      : "text-gray-700"
                  }`}
                >
                  {category}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Recommended Products */}
        {!searchQuery.trim() && recommendedProducts.length > 0 && (
          <section className="rounded-2xl sm:rounded-3xl overflow-hidden bg-gradient-to-br from-indigo-950 via-purple-950 to-blue-950 p-4 sm:p-6 lg:p-8">

            <div className="flex items-center justify-between mb-5 gap-3">
              <div>
                <p className="text-purple-300 text-[10px] sm:text-xs font-bold tracking-[0.15em] uppercase">
                  Handpicked for you
                </p>

                <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">
                  Recommended Products ✨
                </h2>
              </div>

              <button
                onClick={() => selectCategory("All")}
                className="shrink-0 text-xs sm:text-sm text-white bg-white/10 hover:bg-white/20 px-3 sm:px-4 py-2 rounded-xl transition"
              >
                View All
              </button>
            </div>

            <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-2">
              {recommendedProducts.map((product) => (
                <div
                  key={product.id}
                  className="w-[230px] sm:w-[270px] shrink-0"
                >
                  {renderProductCard(product)}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Trending Products */}
        {!searchQuery.trim() && trendingProducts.length > 0 && (
          <section className="bg-white rounded-2xl shadow-sm p-4 sm:p-6">
            <div className="flex items-center justify-between mb-5 gap-3">
              <div>
                <p className="text-orange-500 text-[10px] sm:text-xs font-bold tracking-[0.15em] uppercase">
                  Popular right now
                </p>

                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mt-1">
                  Trending Products 🔥
                </h2>
              </div>

              <button
                onClick={() => selectCategory("All")}
                className="shrink-0 text-xs sm:text-sm text-blue-600 font-semibold hover:text-blue-800"
              >
                See All →
              </button>
            </div>

            <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-2">
              {trendingProducts.map((product) => (
                <div
                  key={product.id}
                  className="w-[230px] sm:w-[270px] shrink-0"
                >
                  {renderProductCard(product)}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* All Products */}
        <section
          id="products"
          className="bg-white rounded-2xl shadow-sm p-4 sm:p-6 lg:p-8 scroll-mt-28"
        >
          {/* Heading */}
          <div className="mb-5 sm:mb-7">
            <p className="text-blue-600 font-semibold text-[10px] sm:text-xs tracking-[0.15em] mb-1.5">
              SHOPNOW COLLECTION
            </p>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
                Explore Products
              </h2>

              <span className="text-xs sm:text-sm text-gray-500">
                {isLoading
                  ? "Loading products..."
                  : `${sortedProducts.length} products found`}
              </span>
            </div>

            <p className="text-gray-500 text-sm mt-2">
              Find the perfect products for your everyday needs.
            </p>
          </div>

          {/* Category Pills */}
          <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2 mb-5">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                  selectedCategory === category
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div className="grid grid-cols-2 gap-3 w-full sm:max-w-[420px]">
              {/* Sort */}
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">
                  Sort By
                </label>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 text-xs sm:text-sm text-gray-700 outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="default">Default</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating-high">Highest Rated</option>
                </select>
              </div>

              {/* Rating */}
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">
                  Rating
                </label>

                <select
                  value={ratingFilter}
                  onChange={(e) => setRatingFilter(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 text-xs sm:text-sm text-gray-700 outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Ratings</option>
                  <option value="4">4★ & Above</option>
                  <option value="4.5">4.5★ & Above</option>
                </select>
              </div>
            </div>

            {(sortBy !== "default" || ratingFilter !== "all" || selectedCategory !== "All") && (
              <button
                onClick={resetFilters}
                className="text-xs sm:text-sm font-medium text-red-500 hover:text-red-700 px-2 py-2 shrink-0"
              >
                Reset Filters ✕
              </button>
            )}
          </div>

          {/* Loading */}
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
              {Array.from({ length: 4 }).map((_, index) => (
                <ProductSkeleton key={index} />
              ))}
            </div>
          ) : sortedProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
              {sortedProducts.map((product) => (
                <div
                  key={product.id}
                  className="animate-[fadeIn_0.4s_ease-out] min-w-0"
                >
                  {renderProductCard(product)}
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-gray-50 rounded-2xl p-6 sm:p-10 text-center animate-[fadeIn_0.3s_ease-out]">
              <div className="text-4xl sm:text-5xl mb-4">🔍</div>

              <h3 className="text-lg sm:text-xl font-bold text-gray-800">
                No products found
              </h3>

              <p className="text-gray-500 text-sm mt-2">
                Try changing your search or filters.
              </p>

              <button
                onClick={resetFilters}
                className="mt-5 bg-blue-600 text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-blue-700 active:scale-95 transition"
              >
                Reset Filters
              </button>
            </div>
          )}
        </section>

      </div>
    </main>
  );
}

export default Products;
