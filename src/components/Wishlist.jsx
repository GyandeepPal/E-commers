
import {
  Heart,
  ShoppingCart,
  Trash2,
  ArrowLeft,
  Star,
  ShoppingBag,
} from "lucide-react";
import { Link } from "react-router-dom";

function Wishlist({ wishlist = [], onRemove, onAddToCart, onBack }) {
  function formatPrice(price) {
    return Number(price || 0).toLocaleString("en-IN");
  }

  return (
    <section className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 sm:py-10 lg:px-10">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 mb-8">
          <div>
            <div className="flex items-center gap-2 text-red-500 text-sm font-medium">
              <Heart size={16} className="fill-red-500" />
              Your Favorites
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-2">
              My Wishlist
            </h1>

            <p className="text-gray-500 text-sm mt-2">
              {wishlist.length} saved {wishlist.length === 1 ? "product" : "products"}
            </p>
          </div>

          <button
            onClick={onBack}
            className="inline-flex items-center justify-center gap-2 self-start px-4 py-2.5 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 hover:border-gray-300 transition text-sm font-medium text-gray-700"
          >
            <ArrowLeft size={17} />
            Continue Shopping
          </button>
        </div>

        {/* Empty Wishlist */}
        {wishlist.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm text-center py-16 sm:py-20 px-5">
            <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-5">
              <Heart size={34} className="text-red-400" />
            </div>

            <h2 className="text-xl font-bold text-gray-900">
              Your wishlist is empty
            </h2>

            <p className="text-sm text-gray-500 mt-2 max-w-sm mx-auto leading-6">
              Save the products you love and keep them all in one place.
              Your next favorite might be waiting for you!
            </p>

            <button
              onClick={onBack}
              className="inline-flex items-center gap-2 mt-6 bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 active:scale-[0.98] transition font-semibold text-sm shadow-sm"
            >
              <ShoppingBag size={17} />
              Explore Products
            </button>
          </div>
        ) : (
          <>
            {/* Wishlist Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {wishlist.map((product) => {
                const stockTracked = typeof product.stock === "number";
                const outOfStock = stockTracked && product.stock <= 0;
                const lowStock =
                  stockTracked && product.stock > 0 && product.stock <= 10;

                return (
                  <div
                    key={product.id}
                    className="group flex flex-col bg-white rounded-2xl border border-gray-100 overflow-hidden hover:border-gray-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                  >
                    {/* Product Image */}
                    <div className="relative aspect-[4/3] bg-gray-100 overflow-hidden">
                      <Link
                        to={`/products/${product.id}`}
                        className="block w-full h-full"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </Link>

                      {/* Category */}
                      <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm text-gray-700 text-xs font-semibold px-3 py-1.5 rounded-full shadow-sm max-w-[70%] truncate">
                        {product.category}
                      </span>

                      {/* Remove Wishlist */}
                      <button
                        onClick={() => onRemove(product)}
                        aria-label={`Remove ${product.name} from wishlist`}
                        className="absolute top-3 right-3 w-10 h-10 flex items-center justify-center bg-white rounded-full shadow-md text-red-500 hover:bg-red-50 hover:scale-110 active:scale-95 transition-all duration-200"
                      >
                        <Heart size={18} className="fill-red-500" />
                      </button>

                      {/* Stock Badge */}
                      {stockTracked && (
                        <span
                          className={`absolute bottom-3 left-3 text-xs font-semibold px-3 py-1.5 rounded-full shadow-sm ${
                            outOfStock
                              ? "bg-red-100 text-red-700"
                              : lowStock
                              ? "bg-orange-100 text-orange-700"
                              : "bg-green-100 text-green-700"
                          }`}
                        >
                          {outOfStock
                            ? "Out of Stock"
                            : lowStock
                            ? `Only ${product.stock} left`
                            : "In Stock"}
                        </span>
                      )}
                    </div>

                    {/* Product Info */}
                    <div className="flex flex-col flex-1 p-4">
                      <Link to={`/products/${product.id}`}>
                        <h3 className="text-base font-semibold text-gray-800 line-clamp-2 min-h-[3rem] hover:text-blue-600 transition-colors">
                          {product.name}
                        </h3>
                      </Link>

                      {/* Rating */}
                      <div className="flex items-center gap-1.5 mt-2">
                        <Star size={14} className="text-yellow-500 fill-yellow-500" />
                        <span className="text-sm font-medium text-gray-700">
                          {product.rating || "N/A"}
                        </span>
                        <span className="text-xs text-gray-400">/ 5</span>
                      </div>

                      {/* Price */}
                      <div className="mt-3">
                        <p className="text-xl font-bold text-gray-900">
                          ₹{formatPrice(product.price)}
                        </p>

                        {stockTracked && (
                          <p className="text-xs text-gray-500 mt-1">
                            {product.stock} units available
                          </p>
                        )}
                      </div>

                      {/* Actions */}
                      <div className="grid grid-cols-[1fr_auto] gap-2 mt-auto pt-5">
                        <button
                          onClick={() => !outOfStock && onAddToCart(product)}
                          disabled={outOfStock}
                          className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold transition-all active:scale-[0.97] ${
                            outOfStock
                              ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                              : "bg-blue-600 text-white hover:bg-blue-700 shadow-sm hover:shadow-md"
                          }`}
                        >
                          <ShoppingCart size={16} />
                          {outOfStock ? "Unavailable" : "Add to Cart"}
                        </button>

                        <button
                          onClick={() => onRemove(product)}
                          aria-label="Remove from wishlist"
                          title="Remove from wishlist"
                          className="w-11 flex items-center justify-center border border-gray-200 rounded-xl text-gray-500 hover:text-red-600 hover:bg-red-50 hover:border-red-200 transition-all active:scale-95"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </section>
  );
}

export default Wishlist;
