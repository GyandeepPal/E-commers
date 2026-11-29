
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, ShoppingCart, Heart, Star } from "lucide-react";

function ProductDetails({
  products = [],
  onAddToCart,
  wishlist = [],
  onToggleWishlist,
}) {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center bg-gray-50">
        <div className="text-6xl mb-4">🔍</div>

        <h2 className="text-2xl font-bold text-gray-800">
          Product Not Found
        </h2>

        <p className="text-gray-500 mt-2">
          The product you are looking for does not exist.
        </p>

        <button
          onClick={() => navigate("/")}
          className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 active:scale-95 transition-all"
        >
          Back to Shopping
        </button>
      </div>
    );
  }

  const isFavourite = wishlist.some(
    (item) => item.id === product.id
  );

  const stock = product.stock;
  const stockTracked = typeof stock === "number";
  const outOfStock = stockTracked && stock <= 0;
  const lowStock = stockTracked && stock > 0 && stock <= 10;

  return (
    <section className="min-h-screen bg-gray-50 py-6 sm:py-10 px-3 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate("/")}
          className="inline-flex items-center gap-2 text-gray-600 hover:text-blue-600 font-medium mb-6 sm:mb-8 hover:-translate-x-1 transition-all duration-200"
        >
          <ArrowLeft size={18} />
          Back to Products
        </button>

        {/* Main Product Container */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 bg-white rounded-2xl sm:rounded-3xl border border-gray-100 shadow-sm p-4 sm:p-7 lg:p-10">
          {/* Product Image */}
          <div className="relative">
            <div className="relative aspect-square sm:aspect-[4/3] lg:aspect-square overflow-hidden rounded-2xl bg-gray-100">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Category Badge */}
            <span className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm text-gray-700 text-sm font-semibold px-4 py-2 rounded-full shadow-sm">
              {product.category}
            </span>

            {/* Wishlist Image Button */}
            <button
              onClick={() => onToggleWishlist(product)}
              className="absolute top-4 right-4 w-11 h-11 flex items-center justify-center bg-white rounded-full shadow-md hover:scale-110 active:scale-95 transition-all duration-200"
              aria-label={
                isFavourite
                  ? "Remove from wishlist"
                  : "Add to wishlist"
              }
            >
              <Heart
                size={21}
                className={
                  isFavourite
                    ? "text-red-500 fill-red-500"
                    : "text-gray-500 hover:text-red-500"
                }
              />
            </button>

            {/* Stock Badge */}
            {stockTracked && (
              <span
                className={`absolute bottom-4 left-4 text-sm font-semibold px-4 py-2 rounded-full ${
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
          </div>

          {/* Product Information */}
          <div className="flex flex-col justify-center py-1 sm:py-3">
            {/* Category */}
            <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">
              {product.category}
            </span>

            {/* Name */}
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mt-3 leading-tight">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mt-4">
              <Star
                size={19}
                className="text-yellow-500 fill-yellow-500"
              />
              <span className="font-semibold text-gray-800">
                {product.rating}
              </span>
              <span className="text-sm text-gray-400">
                / 5
              </span>
            </div>

            {/* Price */}
            <div className="mt-6">
              <p className="text-sm text-gray-500">
                Price
              </p>

              <p className="text-3xl sm:text-4xl font-bold text-gray-900 mt-1">
                ₹{Number(product.price).toLocaleString("en-IN")}
              </p>
            </div>

            {/* Description */}
            <div className="mt-6">
              <h3 className="text-lg font-semibold text-gray-900">
                About this product
              </h3>

              <p className="text-gray-600 leading-7 mt-2">
                {product.description || "No description available for this product."}
              </p>
            </div>

            {/* Stock Information */}
            <div className="mt-5">
              {stockTracked ? (
                <p
                  className={`text-sm font-medium ${
                    outOfStock
                      ? "text-red-600"
                      : lowStock
                      ? "text-orange-600"
                      : "text-green-600"
                  }`}
                >
                  {outOfStock
                    ? "Currently unavailable"
                    : `${stock} units available`}
                </p>
              ) : (
                <p className="text-sm font-medium text-green-600">
                  ✓ Available for purchase
                </p>
              )}
            </div>

            <div className="border-t border-gray-100 my-6" />

            {/* Add to Cart */}
            <button
              onClick={() => !outOfStock && onAddToCart(product)}
              disabled={outOfStock}
              className={`w-full flex items-center justify-center gap-3 px-6 py-3.5 rounded-xl font-semibold transition-all duration-200 ${
                outOfStock
                  ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                  : "bg-blue-600 text-white hover:bg-blue-700 shadow-sm hover:shadow-md active:scale-[0.98]"
              }`}
            >
              <ShoppingCart size={20} />
              {outOfStock ? "Out of Stock" : "Add to Cart"}
            </button>

            {/* Wishlist */}
            <button
              onClick={() => onToggleWishlist(product)}
              className="mt-3 w-full flex items-center justify-center gap-2 border border-gray-200 text-gray-700 px-6 py-3 rounded-xl font-medium hover:bg-gray-50 hover:border-gray-300 active:scale-[0.98] transition-all duration-200"
            >
              <Heart
                size={19}
                className={
                  isFavourite
                    ? "text-red-500 fill-red-500"
                    : "text-gray-500"
                }
              />
              {isFavourite
                ? "Remove from Wishlist"
                : "Add to Wishlist"}
            </button>

            {/* Additional Information */}
            <div className="grid grid-cols-2 gap-3 mt-6">
              <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                <p className="text-xs text-gray-500">
                  Category
                </p>
                <p className="font-semibold text-gray-800 mt-1 truncate">
                  {product.category}
                </p>
              </div>

              <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                <p className="text-xs text-gray-500">
                  Customer Rating
                </p>
                <p className="font-semibold text-gray-800 mt-1">
                  ★ {product.rating}/5
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductDetails;
