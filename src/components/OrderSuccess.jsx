
import { Link } from "react-router-dom";
import {
  CheckCircle2,
  Package,
  MapPin,
  Phone,
  User,
  ShoppingBag,
  ArrowRight,
  Tag,
  Receipt,
} from "lucide-react";

function OrderSuccess({ order, onContinueShopping }) {
  const subtotal =
    order.originalTotal ??
    order.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

  const discount = order.discountAmount || 0;

  function formatPrice(price) {
    return Number(price || 0).toLocaleString("en-IN");
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10 sm:py-14">
      <div className="max-w-2xl mx-auto">

        {/* Success Banner */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">

          {/* Top Success Section */}
          <div className="text-center px-6 py-9 sm:py-12">
            <div className="relative w-20 h-20 mx-auto mb-6">
              <div className="absolute inset-0 bg-green-100 rounded-full animate-pulse" />

              <div className="relative w-20 h-20 bg-green-500 rounded-full flex items-center justify-center shadow-lg shadow-green-100">
                <CheckCircle2
                  size={42}
                  className="text-white"
                  strokeWidth={2.5}
                />
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-50 text-green-700 text-xs font-semibold mb-4">
              <CheckCircle2 size={13} />
              Payment / Order Confirmation
            </span>

            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Order Placed Successfully!
            </h1>

            <p className="text-gray-500 text-sm sm:text-base mt-3 max-w-md mx-auto leading-6">
              Thank you for shopping with ShopNow. Your order has been placed
              successfully and is ready for processing.
            </p>

            {/* Order ID */}
            <div className="mt-7 inline-block bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 min-w-[220px]">
              <p className="text-xs text-gray-400 uppercase tracking-wider">
                Order ID
              </p>

              <p className="text-lg font-bold text-gray-900 mt-1 break-all">
                {order.id}
              </p>
            </div>
          </div>

          {/* Delivery Details */}
          <div className="border-t border-gray-100 px-5 sm:px-7 py-6">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center">
                <MapPin size={18} className="text-blue-600" />
              </div>

              <h2 className="font-bold text-gray-900">
                Delivery Details
              </h2>
            </div>

            <div className="space-y-4 bg-gray-50 rounded-2xl p-4 sm:p-5">
              <div className="flex items-start gap-3">
                <User size={17} className="text-gray-400 mt-0.5" />

                <div>
                  <p className="text-xs text-gray-400 mb-1">Full Name</p>
                  <p className="text-sm font-medium text-gray-800">
                    {order.customer.name}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone size={17} className="text-gray-400 mt-0.5" />

                <div>
                  <p className="text-xs text-gray-400 mb-1">Phone Number</p>
                  <p className="text-sm font-medium text-gray-800">
                    {order.customer.phone}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin size={17} className="text-gray-400 mt-0.5" />

                <div>
                  <p className="text-xs text-gray-400 mb-1">Shipping Address</p>

                  <p className="text-sm font-medium text-gray-800 leading-6">
                    {order.customer.address}, {order.customer.city}
                  </p>

                  <p className="text-sm text-gray-500">
                    PIN Code: {order.customer.pincode}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="border-t border-gray-100 px-5 sm:px-7 py-6">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-9 h-9 rounded-xl bg-purple-50 flex items-center justify-center">
                <Receipt size={18} className="text-purple-600" />
              </div>

              <h2 className="font-bold text-gray-900">
                Order Summary
              </h2>
            </div>

            {/* Products */}
            <div className="space-y-4">
              {order.items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-3 sm:gap-4"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-xl object-cover bg-gray-100 border border-gray-100"
                  />

                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium text-gray-800 line-clamp-2">
                      {item.name}
                    </h3>

                    <p className="text-xs text-gray-500 mt-1">
                      ₹{formatPrice(item.price)} × {item.quantity}
                    </p>
                  </div>

                  <p className="text-sm font-semibold text-gray-900 whitespace-nowrap">
                    ₹{formatPrice(item.price * item.quantity)}
                  </p>
                </div>
              ))}
            </div>

            {/* Price Breakdown */}
            <div className="border-t border-gray-100 mt-6 pt-4 space-y-3 text-sm">
              <div className="flex justify-between text-gray-500">
                <span>Subtotal</span>
                <span>₹{formatPrice(subtotal)}</span>
              </div>

              {order.couponCode && (
                <div className="flex justify-between text-green-700">
                  <span className="flex items-center gap-1.5">
                    <Tag size={14} />
                    Coupon ({order.couponCode})
                  </span>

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
            <div className="border-t border-gray-100 mt-4 pt-4 flex justify-between items-center">
              <div>
                <p className="font-bold text-gray-900">Total Paid</p>
                <p className="text-xs text-gray-400 mt-1">
                  Inclusive of applied discounts
                </p>
              </div>

              <p className="text-xl sm:text-2xl font-bold text-green-700">
                ₹{formatPrice(order.total)}
              </p>
            </div>

            {/* Savings */}
            {discount > 0 && (
              <div className="mt-4 bg-green-50 border border-green-100 rounded-xl p-3 text-center">
                <p className="text-sm font-medium text-green-700">
                  🎉 You saved ₹{formatPrice(discount)} on this order!
                </p>
              </div>
            )}
          </div>

          {/* Footer Actions */}
          <div className="border-t border-gray-100 px-5 sm:px-7 py-6 bg-gray-50/70">
            <button
              onClick={onContinueShopping}
              className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-3.5 rounded-xl font-semibold text-sm hover:bg-blue-700 active:scale-[0.99] transition shadow-sm shadow-blue-100"
            >
              <ShoppingBag size={17} />
              Continue Shopping
              <ArrowRight size={17} />
            </button>

            <p className="text-center text-xs text-gray-400 mt-4">
              Thank you for choosing ShopNow ❤️
            </p>
          </div>
        </div>

        {/* Bottom Note */}
        <p className="text-center text-xs text-gray-400 mt-6">
          Keep your Order ID for future reference.
        </p>
      </div>
    </div>
  );
}

export default OrderSuccess;
