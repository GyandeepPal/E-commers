
function Cart({
  cart = [],
  products = [],
  onClose,
  onIncrease,
  onDecrease,
  onRemove,
  onCheckout,
}) {
  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const hasStockIssue = cart.some((item) => {
    const product = products.find((p) => p.id === item.id);

    return (
      !product ||
      (typeof product.stock === "number" &&
        item.quantity > product.stock)
    );
  });

  return (
    <>
      {/* Background Overlay */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-[2px] z-40 transition-opacity"
        onClick={onClose}
      />

      {/* Cart Drawer */}
      <div className="fixed top-0 right-0 h-[100dvh] w-full sm:max-w-[440px] bg-white z-50 shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-5 border-b border-gray-100">
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              Shopping Cart
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              {totalItems} {totalItems === 1 ? "item" : "items"} in your cart
            </p>
          </div>

          <button
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200 hover:text-gray-900 transition-all active:scale-95"
            aria-label="Close cart"
          >
            <span className="text-2xl leading-none">&times;</span>
          </button>
        </div>

        {/* Cart Products */}
        <div className="flex-1 overflow-y-auto px-5 py-2">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center h-full min-h-[350px]">
              <div className="w-24 h-24 rounded-full bg-blue-50 flex items-center justify-center mb-5">
                <span className="text-5xl">🛒</span>
              </div>

              <h3 className="text-xl font-bold text-gray-800">
                Your cart is empty
              </h3>

              <p className="text-sm text-gray-500 mt-2 max-w-[240px]">
                Looks like you haven't added anything yet. Let's find something you love!
              </p>

              <button
                onClick={onClose}
                className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 active:scale-95 transition-all"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {cart.map((item) => {
                const currentProduct = products.find(
                  (product) => product.id === item.id
                );

                const availableStock =
                  typeof currentProduct?.stock === "number"
                    ? currentProduct.stock
                    : null;

                const maxReached =
                  availableStock !== null &&
                  item.quantity >= availableStock;

                const stockIssue =
                  !currentProduct ||
          (availableStock !== null && item.quantity > availableStock);

                return (
                  <div
                    key={item.id}
                    className="flex gap-3 sm:gap-4 py-5"
                  >
                    {/* Product Image */}
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-24 h-24 sm:w-28 sm:h-28 object-cover rounded-xl bg-gray-100 shrink-0"
                    />

                    {/* Product Info */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm sm:text-base font-semibold text-gray-800 line-clamp-2">
                        {item.name}
                      </h3>

                      <p className="text-blue-600 font-bold mt-1.5">
                        ₹{Number(item.price).toLocaleString("en-IN")}
                      </p>

                      {/* Stock */}
                      {availableStock !== null && (
                        <p
                          className={`text-xs mt-1 ${
                            availableStock === 0
                              ? "text-red-600"
                              : availableStock <= 10
                              ? "text-orange-600"
                              : "text-gray-500"
                          }`}
                        >
                          {availableStock === 0
                            ? "Out of stock"
                            : `${availableStock} units available`}
                        </p>
                      )}

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-2 mt-3">
                        <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                          <button
                            onClick={() => onDecrease(item.id)}
                            className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-100 active:bg-gray-200 transition-colors"
                            aria-label="Decrease quantity"
                          >
                            −
                          </button>

                          <span className="w-9 text-center text-sm font-semibold text-gray-800">
                            {item.quantity}
                          </span>

                          <button
                            onClick={() => onIncrease(item.id)}
                            disabled={maxReached || availableStock === 0}
                            className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-100 disabled:bg-gray-50 disabled:text-gray-300 disabled:cursor-not-allowed transition-colors"
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                        </div>

                        <button
                          onClick={() => onRemove(item.id)}
                          className="ml-auto text-xs font-medium text-red-500 hover:text-red-700 transition-colors"
                        >
                          Remove
                        </button>
                      </div>

                      {/* Warnings */}
                      {maxReached && availableStock > 0 && (
                        <p className="text-xs text-orange-600 mt-2">
                          Maximum available quantity reached
                        </p>
                      )}

                      {stockIssue && (
                        <p className="text-xs text-red-600 mt-2">
                          {availableStock === 0
                            ? "This item is currently out of stock."
                            : "Quantity exceeds available stock. Please update it."}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Cart Footer */}
        {cart.length > 0 && (
          <div className="border-t border-gray-100 bg-white px-5 py-5 shadow-[0_-5px_20px_rgba(0,0,0,0.03)]">
            {/* Stock Warning */}
            {hasStockIssue && (
              <div className="bg-red-50 border border-red-100 rounded-xl p-3 mb-4">
                <p className="text-sm text-red-700 font-medium">
                  Some items exceed available stock. Please adjust quantities before checkout.
                </p>
              </div>
            )}

            {/* Price Summary */}
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-500">
                Total Items
              </span>
              <span className="text-sm font-medium text-gray-800">
                {totalItems}
              </span>
            </div>

            <div className="flex items-center justify-between mb-4">
              <span className="text-base font-semibold text-gray-800">
                Total Amount
              </span>
              <span className="text-2xl font-bold text-gray-900">
                ₹{totalPrice.toLocaleString("en-IN")}
              </span>
            </div>

            {/* Checkout */}
            <button
              onClick={onCheckout}
              disabled={hasStockIssue}
              className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-3.5 rounded-xl font-semibold hover:bg-blue-700 active:scale-[0.98] transition-all duration-200 shadow-sm hover:shadow-md disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed disabled:shadow-none"
            >
              {hasStockIssue ? "Fix Stock Issues to Continue" : "Proceed to Checkout"}
            </button>

            <p className="text-center text-xs text-gray-400 mt-3">
              Shipping and taxes calculated at checkout
            </p>
          </div>
        )}
      </div>
    </>
  );
}

export default Cart;
