
import { useState } from "react";
import { ArrowLeft, Tag, ShoppingBag, MapPin, ShieldCheck } from "lucide-react";

function Checkout({ cart = [], onBack, onPlaceOrder }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });

  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponMessage, setCouponMessage] = useState("");
  const [couponError, setCouponError] = useState(false);

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const coupons = {
    SHOP10: {
      type: "percentage",
      value: 10,
      label: "10% discount",
    },
    WELCOME200: {
      type: "flat",
      value: 200,
      label: "₹200 discount",
    },
  };

  const discountAmount = appliedCoupon
    ? appliedCoupon.type === "percentage"
      ? Math.round((totalPrice * appliedCoupon.value) / 100)
      : Math.min(appliedCoupon.value, totalPrice)
    : 0;

  const finalTotal = Math.max(0, totalPrice - discountAmount);

  function handleChange(e) {
    const { name, value } = e.target;

    setForm((prevForm) => ({
      ...prevForm,
      [name]: name === "phone" || name === "pincode"
        ? value.replace(/\D/g, "")
        : value,
    }));
  }

  function applyCoupon() {
    const code = couponInput.trim().toUpperCase();

    if (!code) {
      setCouponError(true);
      setCouponMessage("Please enter a coupon code.");
      return;
    }

    if (!coupons[code]) {
      setAppliedCoupon(null);
      setCouponError(true);
      setCouponMessage("Invalid coupon code. Please try again.");
      return;
    }

    setAppliedCoupon({
      code,
      ...coupons[code],
    });

    setCouponInput(code);
    setCouponError(false);
    setCouponMessage(`${code} applied successfully!`);
  }

  function removeCoupon() {
    setAppliedCoupon(null);
    setCouponInput("");
    setCouponMessage("");
    setCouponError(false);
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    if (!onPlaceOrder) {
      alert("Order function is not connected yet!");
      return;
    }

    const cleanedForm = {
      name: form.name.trim(),
      phone: form.phone.trim(),
      address: form.address.trim(),
      city: form.city.trim(),
      pincode: form.pincode.trim(),
    };

    if (
      !cleanedForm.name ||
      !cleanedForm.address ||
      !cleanedForm.city
    ) {
      alert("Please fill in all details.");
      return;
    }

    if (!/^[0-9]{10}$/.test(cleanedForm.phone)) {
      alert("Please enter a valid 10-digit phone number.");
      return;
    }

    if (!/^[0-9]{6}$/.test(cleanedForm.pincode)) {
      alert("Please enter a valid 6-digit pincode.");
      return;
    }

    onPlaceOrder({
      ...cleanedForm,
      couponCode: appliedCoupon?.code || "",
      discountAmount,
      finalTotal,
    });
  }

  const inputClass =
    "w-full border border-gray-200 bg-white rounded-xl px-4 py-3 text-sm text-gray-800 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all placeholder:text-gray-400";

  return (
    <div className="min-h-screen bg-gray-50 px-3 py-6 sm:px-6 sm:py-10">
      <div className="max-w-6xl mx-auto">
        {/* Back Button */}
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-gray-600 hover:text-blue-600 font-medium mb-6 hover:-translate-x-1 transition-all duration-200"
        >
          <ArrowLeft size={18} />
          Back to Shopping Cart
        </button>

        {/* Heading */}
        <div className="mb-7">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Checkout
          </h1>
          <p className="text-sm text-gray-500 mt-2">
            Complete your details to place your order.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
          {/* Customer Details */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-2 bg-white p-4 sm:p-7 rounded-2xl border border-gray-100 shadow-sm"
          >
            {/* Customer Details Heading */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                <MapPin size={20} />
              </div>

              <div>
                <h2 className="text-lg sm:text-xl font-bold text-gray-900">
                  Delivery Details
                </h2>
                <p className="text-xs text-gray-500 mt-0.5">
                  Where should we deliver your order?
                </p>
              </div>
            </div>

            <div className="space-y-5">
              {/* Full Name */}
              <div>
                <label
                  htmlFor="checkout-name"
                  className="block text-sm font-medium text-gray-700 mb-1.5"
                >
                  Full Name
                </label>

                <input
                  id="checkout-name"
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  autoComplete="name"
                  required
                  className={inputClass}
                />
              </div>

              {/* Phone */}
              <div>
                <label
                  htmlFor="checkout-phone"
                  className="block text-sm font-medium text-gray-700 mb-1.5"
                >
                  Phone Number
                </label>

                <input
                  id="checkout-phone"
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="10-digit mobile number"
                  autoComplete="tel"
                  inputMode="numeric"
                  pattern="[0-9]{10}"
                  maxLength={10}
                  required
                  className={inputClass}
                />

                <p className="text-xs text-gray-400 mt-1.5">
                  Enter your 10-digit mobile number.
                </p>
              </div>

              {/* Address */}
              <div>
                <label
                  htmlFor="checkout-address"
                  className="block text-sm font-medium text-gray-700 mb-1.5"
                >
                  Full Address
                </label>

                <textarea
                  id="checkout-address"
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  placeholder="House number, street, area, landmark..."
                  autoComplete="street-address"
                  rows={3}
                  required
                  className={`${inputClass} resize-none`}
                />
              </div>

              {/* City & Pincode */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="checkout-city"
                    className="block text-sm font-medium text-gray-700 mb-1.5"
                  >
                    City
                  </label>

                  <input
                    id="checkout-city"
                    type="text"
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    placeholder="Enter city"
                    autoComplete="address-level2"
                    required
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="checkout-pincode"
                    className="block text-sm font-medium text-gray-700 mb-1.5"
                  >
                    Pincode
                  </label>

                  <input
                    id="checkout-pincode"
                    type="text"
                    name="pincode"
                    value={form.pincode}
                    onChange={handleChange}
                    placeholder="6-digit pincode"
                    autoComplete="postal-code"
                    inputMode="numeric"
                    pattern="[0-9]{6}"
                    maxLength={6}
                    required
                    className={inputClass}
                  />
                </div>
              </div>
            </div>

            {/* Secure Info */}
            <div className="flex items-start gap-3 bg-blue-50 rounded-xl p-4 mt-6">
              <ShieldCheck size={20} className="text-blue-600 shrink-0 mt-0.5" />

              <div>
                <p className="text-sm font-semibold text-blue-800">
                  Your information is safe
                </p>
                <p className="text-xs text-blue-700 mt-1 leading-5">
                  Your delivery details are used to process your order.
                </p>
              </div>
            </div>

            {/* Place Order */}
            <button
              type="submit"
              disabled={cart.length === 0}
              className="w-full bg-blue-600 text-white py-3.5 rounded-xl mt-6 font-semibold text-sm hover:bg-blue-700 active:scale-[0.98] transition-all duration-200 shadow-sm hover:shadow-md disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed disabled:shadow-none"
            >
              Place Order · ₹{finalTotal.toLocaleString("en-IN")}
            </button>
          </form>

          {/* Order Summary */}
          <div className="bg-white p-4 sm:p-6 rounded-2xl border border-gray-100 shadow-sm h-fit lg:sticky lg:top-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                <ShoppingBag size={20} className="text-gray-700" />
              </div>

              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  Order Summary
                </h2>
                <p className="text-xs text-gray-500 mt-0.5">
                  {totalItems} items in your order
                </p>
              </div>
            </div>

            {/* Cart Items */}
            <div className="space-y-4 max-h-72 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-3 items-center">
                  <div className="relative shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-14 h-14 sm:w-16 sm:h-16 object-cover rounded-xl bg-gray-100"
                    />

                    <span className="absolute -top-2 -right-2 w-5 h-5 flex items-center justify-center bg-gray-900 text-white text-[10px] font-bold rounded-full">
                      {item.quantity}
                    </span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800 line-clamp-2">
                      {item.name}
                    </p>

                    <p className="text-xs text-gray-500 mt-1">
                      ₹{Number(item.price).toLocaleString("en-IN")} × {item.quantity}
                    </p>
                  </div>

                  <p className="font-semibold text-sm text-gray-900 shrink-0">
                    ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                  </p>
                </div>
              ))}

              {cart.length === 0 && (
                <div className="text-center py-8">
                  <p className="text-4xl mb-3">🛒</p>
                  <p className="text-gray-500 text-sm">
                    Your cart is empty.
                  </p>
                </div>
              )}
            </div>

            {/* Coupon */}
            <div className="border-t border-gray-100 mt-5 pt-5">
              <h3 className="font-semibold text-sm text-gray-800 mb-3 flex items-center gap-2">
                <Tag size={16} />
                Apply Coupon
              </h3>

              {!appliedCoupon ? (
                <>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => {
                        setCouponInput(e.target.value.toUpperCase());
                        setCouponMessage("");
                        setCouponError(false);
                      }}
                      placeholder="Enter coupon code"
                      className="min-w-0 flex-1 border border-gray-200 rounded-xl px-3 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-500 uppercase transition"
                    />

                    <button
                      type="button"
                      onClick={applyCoupon}
                      className="bg-gray-900 text-white px-4 rounded-xl text-sm font-semibold hover:bg-gray-700 active:scale-95 transition-all"
                    >
                      Apply
                    </button>
                  </div>

                  {couponMessage && (
                    <p
                      className={`text-xs mt-2 ${
                        couponError ? "text-red-500" : "text-green-600"
                      }`}
                    >
                      {couponMessage}
                    </p>
                  )}

                  {/* Available Coupons */}
                  <div className="bg-blue-50 rounded-xl p-3 mt-3">
                    <p className="text-xs font-semibold text-blue-800 mb-2">
                      Available Coupons
                    </p>

                    <div className="flex justify-between text-xs text-blue-700">
                      <span>SHOP10</span>
                      <span>10% OFF</span>
                    </div>

                    <div className="flex justify-between text-xs text-blue-700 mt-1">
                      <span>WELCOME200</span>
                      <span>₹200 OFF</span>
                    </div>
                  </div>
                </>
              ) : (
                <div className="bg-green-50 border border-green-100 rounded-xl p-3">
                  <div className="flex justify-between items-center gap-2">
                    <div>
                      <p className="text-sm font-semibold text-green-700">
                        ✓ {appliedCoupon.code}
                      </p>

                      <p className="text-xs text-green-600 mt-1">
                        {appliedCoupon.label} applied
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={removeCoupon}
                      className="text-xs font-semibold text-red-500 hover:text-red-700 transition-colors"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Price Details */}
            <div className="border-t border-gray-100 mt-5 pt-4 space-y-3">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Subtotal</span>
                <span>₹{totalPrice.toLocaleString("en-IN")}</span>
              </div>

              <div className="flex justify-between text-sm text-gray-600">
                <span>Delivery</span>
                <span className="text-green-600 font-medium">Free</span>
              </div>

              {appliedCoupon && (
                <div className="flex justify-between text-sm text-green-600">
                  <span>Discount</span>
                  <span>- ₹{discountAmount.toLocaleString("en-IN")}</span>
                </div>
              )}

              <div className="flex justify-between items-center border-t border-gray-100 pt-3">
                <span className="text-base font-bold text-gray-900">
                  Total
                </span>

                <span className="text-xl font-bold text-blue-600">
                  ₹{finalTotal.toLocaleString("en-IN")}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
