
function OrderHistory({ orders = [], onBack, onCancelOrder, onUpdateOrderStatus }) {
  const trackingSteps = ["Placed", "Processing", "Shipped", "Delivered"];

  function handleCancel(orderId) {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this order?"
    );

    if (confirmCancel) {
      onCancelOrder(orderId);
    }
  }

  function handleNextStatus(order) {
    const currentIndex = trackingSteps.indexOf(order.status || "Placed");

    if (currentIndex >= 0 && currentIndex < trackingSteps.length - 1) {
      const nextStatus = trackingSteps[currentIndex + 1];
      onUpdateOrderStatus(order.id, nextStatus);
    }
  }

  function formatPrice(price) {
    return Number(price || 0).toLocaleString("en-IN");
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 sm:py-12">
      <div className="max-w-5xl mx-auto">

        {/* Back Button */}
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-blue-600 transition mb-6"
        >
          ← Continue Shopping
        </button>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
            My Orders
          </h1>

          <p className="text-gray-500 mt-2">
            Track your orders and view your purchase history.
          </p>
        </div>

        {/* Empty Orders */}
        {orders.length === 0 ? (
          <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-8 sm:p-14 text-center">
            <div className="w-20 h-20 rounded-full bg-blue-50 flex items-center justify-center mx-auto mb-5 text-4xl">
              📦
            </div>

            <h2 className="text-xl font-bold text-gray-900">
              No orders yet
            </h2>

            <p className="text-gray-500 text-sm mt-2 max-w-sm mx-auto">
              Looks like you haven't made your first purchase yet. Start exploring
              and find something you love.
            </p>

            <button
              onClick={onBack}
              className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-xl font-medium text-sm hover:bg-blue-700 transition shadow-sm"
            >
              Start Shopping
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => {
              const subtotal =
                order.originalTotal ??
                order.items.reduce(
                  (sum, item) => sum + item.price * item.quantity,
                  0
                );

              const discount = order.discountAmount || 0;
              const isCancelled = order.status === "Cancelled";
              const currentStatus = order.status || "Placed";
              const currentIndex = trackingSteps.indexOf(currentStatus);

              return (
                <div
                  key={order.id}
                  className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden"
                >
                  {/* Order Header */}
                  <div className="p-5 sm:p-6 border-b border-gray-100">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

                      <div className="grid grid-cols-2 sm:flex sm:items-center gap-5 sm:gap-8">
                        <div>
                          <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">
                            Order ID
                          </p>
                          <p className="font-bold text-gray-900 text-sm break-all">
                            {order.id}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">
                            Order Date
                          </p>
                          <p className="font-medium text-gray-700 text-sm">
                            {order.date}
                          </p>
                        </div>
                      </div>

                      {/* Status Badge */}
                      <span
                        className={`inline-flex items-center self-start px-3 py-1.5 rounded-full text-xs font-semibold ${
                          isCancelled
                            ? "bg-red-50 text-red-600"
                            : currentStatus === "Delivered"
                            ? "bg-blue-50 text-blue-700"
                            : "bg-green-50 text-green-700"
                        }`}
                      >
                        <span
                          className={`w-2 h-2 rounded-full mr-2 ${
                            isCancelled
                              ? "bg-red-500"
                              : currentStatus === "Delivered"
                              ? "bg-blue-500"
                              : "bg-green-500"
                          }`}
                        />
                        {currentStatus}
                      </span>
                    </div>
                  </div>

                  {/* Order Tracking */}
                  {!isCancelled && currentIndex >= 0 && (
                    <div className="px-5 sm:px-6 pt-5">
                      <div className="bg-gray-50 rounded-xl p-4 sm:p-5">
                        <h3 className="font-semibold text-gray-900 text-sm mb-5">
                          Order Progress
                        </h3>

                        {/* Horizontal Tracking */}
                        <div className="flex items-start justify-between relative">
                          {trackingSteps.map((step, index) => {
                            const isCompleted = index <= currentIndex;
                            const isCurrent = index === currentIndex;

                            return (
                              <div
                                key={step}
                                className="flex-1 flex flex-col items-center relative"
                              >
                                {/* Connector */}
                                {index !== trackingSteps.length - 1 && (
                                  <div
                                    className={`absolute top-3.5 left-1/2 w-full h-0.5 ${
                                      index < currentIndex
                                        ? "bg-green-500"
                                        : "bg-gray-200"
                                    }`}
                                  />
                                )}

                                {/* Circle */}
                                <div
                                  className={`relative z-10 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ring-4 ring-gray-50 ${
                                    isCompleted
                                      ? "bg-green-500 text-white"
                                      : "bg-gray-200 text-gray-500"
                                  }`}
                                >
                                  {isCompleted ? "✓" : index + 1}
                                </div>

                                {/* Label */}
                                <p
                                  className={`text-[10px] sm:text-xs text-center mt-3 font-medium ${
                                    isCompleted
                                      ? "text-green-700"
                                      : "text-gray-400"
                                  }`}
                                >
                                  {step}
                                </p>

                                {isCurrent && (
                                  <span className="text-[9px] sm:text-[10px] text-green-600 mt-1 font-semibold">
                                    CURRENT
                                  </span>
                                )}
                              </div>
                            );
                          })}
                        </div>

                        {/* Demo Status Button */}
                        {currentIndex < trackingSteps.length - 1 && (
                          <button
                            onClick={() => handleNextStatus(order)}
                            className="mt-6 w-full sm:w-auto px-4 py-2.5 rounded-lg bg-gray-900 text-white text-sm font-medium hover:bg-gray-700 active:scale-[0.98] transition"
                          >
                            Advance Demo Status →
                          </button>
                        )}

                        {/* Delivered Message */}
                        {currentStatus === "Delivered" && (
                          <div className="mt-4 bg-green-50 rounded-lg p-3 text-center">
                            <p className="text-green-700 text-sm font-semibold">
                              🎉 Your order has been delivered!
                            </p>
                          </div>
                        )}

                        <p className="text-[11px] text-gray-400 mt-4">
                          Demo tracking only. No real courier tracking.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Products */}
                  <div className="p-5 sm:px-6 space-y-4">
                    <h3 className="text-sm font-semibold text-gray-900">
                      Items in this order
                    </h3>

                    {order.items.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center gap-3 sm:gap-4"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover bg-gray-100 border border-gray-100"
                        />

                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-gray-800 text-sm sm:text-base line-clamp-2">
                            {item.name}
                          </h4>

                          <p className="text-xs sm:text-sm text-gray-500 mt-1">
                            ₹{formatPrice(item.price)} × {item.quantity}
                          </p>
                        </div>

                        <p className="font-semibold text-gray-900 text-sm sm:text-base whitespace-nowrap">
                          ₹{formatPrice(item.price * item.quantity)}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Price Breakdown */}
                  <div className="mx-5 sm:mx-6 border-t border-gray-100 pt-4 space-y-2.5 text-sm">
                    <div className="flex justify-between text-gray-500">
                      <span>Subtotal</span>
                      <span>₹{formatPrice(subtotal)}</span>
                    </div>

                    {order.couponCode && (
                      <div className="flex justify-between text-green-700">
                        <span>Coupon ({order.couponCode})</span>
                        <span className="font-medium">Applied ✓</span>
                      </div>
                    )}

                    {discount > 0 && (
                      <div className="flex justify-between text-green-600">
                        <span>Discount</span>
                        <span>- ₹{formatPrice(discount)}</span>
                      </div>
                    )}
                  </div>

                  {/* Total */}
                  <div className="mx-5 sm:mx-6 mt-4 mb-5 pt-4 border-t border-gray-100 flex justify-between items-center gap-3">
                    <span className="text-sm font-semibold text-gray-600">
                      Order Total
                    </span>

                    <span className="text-xl sm:text-2xl font-bold text-gray-900">
                      ₹{formatPrice(order.total)}
                    </span>
                  </div>

                  {/* Savings */}
                  {discount > 0 && (
                    <div className="mx-5 sm:mx-6 mb-5 text-right">
                      <span className="inline-flex items-center px-3 py-1.5 rounded-lg bg-green-50 text-green-700 text-xs font-semibold">
                        🎉 You saved ₹{formatPrice(discount)}
                      </span>
                    </div>
                  )}

                  {/* Cancel Order */}
                  {!isCancelled && currentStatus === "Placed" && (
                    <div className="px-5 sm:px-6 pb-5 flex justify-end">
                      <button
                        onClick={() => handleCancel(order.id)}
                        className="px-4 py-2.5 rounded-xl border border-red-200 text-red-600 font-medium text-sm hover:bg-red-50 hover:border-red-300 transition"
                      >
                        Cancel Order
                      </button>
                    </div>
                  )}

                  {/* Cancelled Message */}
                  {isCancelled && (
                    <div className="mx-5 sm:mx-6 mb-5 bg-red-50 border border-red-100 text-red-700 text-sm rounded-xl p-3 text-center">
                      This order has been cancelled.
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default OrderHistory;
