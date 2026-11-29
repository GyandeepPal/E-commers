
import { Heart, ShoppingCart, Eye, Star } from "lucide-react";
import { Link } from "react-router-dom";

function ProductCard({
  product,
  onAddToCart,
  isFavourite,
  onToggleWishlist,
}) {
  const stock = product.stock;
  const stockTracked = typeof stock === "number";
  const outOfStock = stockTracked && stock <= 0;
  const lowStock = stockTracked && stock > 0 && stock <= 10;

  return (
    <div className="group flex flex-col h-full min-w-0 bg-white rounded-2xl border border-gray-100 overflow-hidden hover:border-blue-200 hover:shadow-lg transition-all duration-300">

      {/* Product Image */}
      <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-gray-50 shrink-0">
        <Link
          to={`/products/${product.id}`}
          className="block w-full h-full"
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-contain p-3 group-hover:scale-105 transition-transform duration-500 ease-out"
          />
        </Link>

        {/* Category Badge */}
        <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm text-gray-700 text-[10px] sm:text-xs font-semibold px-3 py-1.5 rounded-full shadow-sm max-w-[70%] truncate">
          {product.category}
        </span>

        {/* Stock Badge */}
        {stockTracked && (
          <span
            className={`absolute bottom-3 left-3 text-[10px] sm:text-xs font-semibold px-3 py-1.5 rounded-full ${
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
              ? `Only ${stock} left`
              : "In Stock"}
          </span>
        )}

        {/* Wishlist */}
        <button
          onClick={() => onToggleWishlist(product)}
          aria-label={isFavourite ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={Boolean(isFavourite)}
          className="absolute top-3 right-3 w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center bg-white rounded-full shadow-sm border border-gray-100 hover:bg-red-50 hover:scale-110 active:scale-95 transition-all"
        >
          <Heart
            size={18}
            className={`transition-colors ${
              isFavourite
                ? "text-red-500 fill-red-500"
                : "text-gray-500 hover:text-red-500"
            }`}
          />
        </button>
      </div>

      {/* Product Details */}
      <div className="flex flex-col flex-1 p-3 sm:p-4">

        {/* Product Name */}
        <Link to={`/products/${product.id}`}>
          <h3 className="text-sm sm:text-base font-semibold text-gray-800 leading-5 sm:leading-6 line-clamp-2 min-h-[40px] sm:min-h-[48px] hover:text-blue-600 transition-colors">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mt-2">
          <Star size={14} className="text-yellow-500 fill-yellow-500" />

          <span className="text-xs sm:text-sm font-semibold text-gray-700">
            {product.rating || "N/A"}
          </span>

          <span className="text-xs text-gray-400">/ 5</span>
        </div>

        {/* Price & Stock */}
        <div className="mt-3 min-h-[55px]">
          <p className="text-lg sm:text-xl font-bold tracking-tight text-gray-900">
            ₹{Number(product.price || 0).toLocaleString("en-IN")}
          </p>

          {stockTracked && (
            <p
              className={`text-[11px] sm:text-xs mt-1 ${
                outOfStock
                  ? "text-red-500"
                  : lowStock
                  ? "text-orange-600"
                  : "text-gray-400"
              }`}
            >
              {outOfStock
                ? "Currently unavailable"
                : `${stock} units available`}
            </p>
          )}
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2 mt-auto pt-4">
          <Link
            to={`/products/${product.id}`}
            className="flex items-center justify-center gap-1.5 border border-gray-200 rounded-xl py-2.5 text-xs sm:text-sm font-medium text-gray-700 hover:bg-gray-50 hover:border-gray-300 active:scale-[0.97] transition-all"
          >
            <Eye size={15} />
            Details
          </Link>

          <button
            onClick={() => !outOfStock && onAddToCart(product)}
            disabled={outOfStock}
            className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs sm:text-sm font-semibold transition-all ${
              outOfStock
                ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                : "bg-blue-600 text-white hover:bg-blue-700 shadow-sm active:scale-[0.97]"
            }`}
          >
            <ShoppingCart size={15} />
            {outOfStock ? "Unavailable" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
