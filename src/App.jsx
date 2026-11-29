import { useState, useEffect, useCallback } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Products from "./components/Products";
import ProductDetails from "./components/ProductDetails";
import AdminDashboard from "./components/AdminDashboard";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import OrderSuccess from "./components/OrderSuccess";
import OrderHistory from "./components/OrderHistory";
import Wishlist from "./components/Wishlist";
import Toast from "./components/Toast";
import Footer from "./components/Footer";

import initialProducts from "./data/products";

function App() {
  const navigate = useNavigate();

  // Products State + Stock Migration
  const [products, setProducts] = useState(() => {
    const savedProducts = localStorage.getItem("products");

    const productList = savedProducts
      ? JSON.parse(savedProducts)
      : initialProducts;

    return productList.map((product) => ({
      ...product,
      stock: Number.isFinite(Number(product.stock))
        ? Math.max(0, Number(product.stock))
        : 20,
    }));
  });

  // Cart State
  const [cart, setCart] = useState(() => {
    return JSON.parse(localStorage.getItem("cart")) || [];
  });

  // Orders State
  const [orders, setOrders] = useState(() => {
    return JSON.parse(localStorage.getItem("orders")) || [];
  });

  // Wishlist State
  const [wishlist, setWishlist] = useState(() => {
    return JSON.parse(localStorage.getItem("wishlist")) || [];
  });

  // Page States
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [order, setOrder] = useState(null);

  const [showAdmin, setShowAdmin] = useState(false);
  const [showOrderHistory, setShowOrderHistory] = useState(false);
  const [showWishlist, setShowWishlist] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Toast State
  const [toast, setToast] = useState(null);

  function showToast(message) {
    setToast({
      id: Date.now(),
      message,
    });
  }

  const closeToast = useCallback(() => {
    setToast(null);
  }, []);

  // Save Products
  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  // Save Cart
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Save Orders
  useEffect(() => {
    localStorage.setItem("orders", JSON.stringify(orders));
  }, [orders]);

  // Save Wishlist
  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  // Add Product
  function handleAddProduct(productData) {
    const newProduct = {
      ...productData,
      stock: Number(productData.stock),
      id: Date.now(),
    };

    setProducts((prevProducts) => [newProduct, ...prevProducts]);

    showToast("Product added successfully 🎉");
  }

  // Edit Product
  function handleEditProduct(updatedProduct) {
    const product = {
      ...updatedProduct,
      stock: Number(updatedProduct.stock),
    };

    setProducts((prevProducts) =>
      prevProducts.map((item) =>
        item.id === product.id ? product : item
      )
    );

    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === product.id
          ? { ...item, ...product }
          : item
      )
    );

    setWishlist((prevWishlist) =>
      prevWishlist.map((item) =>
        item.id === product.id ? product : item
      )
    );

    showToast("Product updated successfully ✏️");
  }

  // Delete Product
  function handleDeleteProduct(productId) {
    setProducts((prevProducts) =>
      prevProducts.filter((product) => product.id !== productId)
    );

    setCart((prevCart) =>
      prevCart.filter((product) => product.id !== productId)
    );

    setWishlist((prevWishlist) =>
      prevWishlist.filter((product) => product.id !== productId)
    );

    showToast("Product deleted successfully 🗑️");
  }

  // Add Product to Cart with Stock Check
  function addToCart(product) {
    const latestProduct = products.find(
      (item) => item.id === product.id
    );

    if (!latestProduct) {
      showToast("Product is no longer available ❌");
      return;
    }

    if (latestProduct.stock <= 0) {
      showToast("This product is out of stock ❌");
      return;
    }

    const existingProduct = cart.find(
      (item) => item.id === product.id
    );

    const currentQuantity = existingProduct?.quantity || 0;

    if (currentQuantity >= latestProduct.stock) {
      showToast(`Only ${latestProduct.stock} units available!`);
      return;
    }

    setCart((prevCart) => {
      const existing = prevCart.find(
        (item) => item.id === product.id
      );

      if (existing) {
        return prevCart.map((item) =>
          item.id === product.id
            ? {
              ...latestProduct,
              quantity: item.quantity + 1,
            }
            : item
        );
      }

      return [
        ...prevCart,
        { ...latestProduct, quantity: 1 },
      ];
    });

    showToast(`${product.name} added to cart 🛒`);
  }

  // Increase Quantity with Stock Check
  function increaseQuantity(id) {
    const product = products.find((item) => item.id === id);
    const cartItem = cart.find((item) => item.id === id);

    if (!product || !cartItem) return;

    if (cartItem.quantity >= product.stock) {
      showToast(`Maximum available stock is ${product.stock}`);
      return;
    }

    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id
          ? {
            ...item,
            quantity: item.quantity + 1,
            stock: product.stock,
          }
          : item
      )
    );
  }

  // Decrease Quantity
  function decreaseQuantity(id) {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  // Remove Product from Cart
  function removeProduct(id) {
    setCart((prevCart) =>
      prevCart.filter((item) => item.id !== id)
    );
  }

  // Toggle Wishlist
  function toggleWishlist(product) {
    const alreadySaved = wishlist.some(
      (item) => item.id === product.id
    );

    setWishlist((prevWishlist) => {
      if (alreadySaved) {
        return prevWishlist.filter(
          (item) => item.id !== product.id
        );
      }

      return [...prevWishlist, product];
    });

    if (alreadySaved) {
      showToast(`${product.name} removed from wishlist`);
    } else {
      showToast(`${product.name} added to wishlist ❤️`);
    }
  }

  // Open Wishlist
  function handleShowWishlist() {
    setIsCartOpen(false);
    setIsCheckoutOpen(false);
    setShowOrderHistory(false);
    setShowAdmin(false);
    setOrder(null);
    setShowWishlist(true);
  }

  // Open Cart
  function handleOpenCart() {
    setShowWishlist(false);
    setShowOrderHistory(false);
    setShowAdmin(false);
    setOrder(null);
    setIsCheckoutOpen(false);
    setIsCartOpen(true);
  }

  // Open Checkout
  function handleCheckout() {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  }

  // Place Order with Stock Validation + Deduction
  function handlePlaceOrder(formData) {
    // Verify stock before order
    const stockProblem = cart.find((item) => {
      const currentProduct = products.find(
        (product) => product.id === item.id
      );

      return (
        !currentProduct ||
        currentProduct.stock < item.quantity
      );
    });

    if (stockProblem) {
      showToast(
        `Insufficient stock for ${stockProblem.name}. Please update your cart.`
      );
      setIsCheckoutOpen(false);
      setIsCartOpen(true);
      return;
    }

    const originalTotal = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const discountAmount = Math.min(
      Math.max(Number(formData.discountAmount) || 0, 0),
      originalTotal
    );

    const submittedTotal = Number(formData.finalTotal);

    const finalTotal = Math.max(
      0,
      Number.isFinite(submittedTotal)
        ? submittedTotal
        : originalTotal
    );

    const {
      couponCode,
      discountAmount: ignoredDiscount,
      finalTotal: ignoredTotal,
      ...customerDetails
    } = formData;

    const newOrder = {
      id: "ORD-" + Date.now().toString().slice(-6),
      date: new Date().toLocaleDateString("en-IN"),
      customer: customerDetails,
      items: [...cart],
      originalTotal,
      discountAmount,
      couponCode: couponCode || "",
      total: finalTotal,
      status: "Placed",
      stockDeducted: true,
      stockRestored: false,
    };

    // Deduct stock
    setProducts((prevProducts) =>
      prevProducts.map((product) => {
        const orderedItem = cart.find(
          (item) => item.id === product.id
        );

        if (!orderedItem) return product;

        return {
          ...product,
          stock: Math.max(
            0,
            product.stock - orderedItem.quantity
          ),
        };
      })
    );

    setOrders((prevOrders) => [newOrder, ...prevOrders]);

    setOrder(newOrder);
    setCart([]);
    setIsCheckoutOpen(false);
    setIsCartOpen(false);
    setShowWishlist(false);
    setShowOrderHistory(false);
    setShowAdmin(false);

    showToast("Order placed successfully! 🎉");
  }

  // Continue Shopping
  function handleContinueShopping() {
    setOrder(null);
    setShowOrderHistory(false);
    setShowWishlist(false);
    setShowAdmin(false);
    setIsCheckoutOpen(false);
    setIsCartOpen(false);

    navigate("/");
  }

  // Cancel Order + Restore Stock Only Once
  function handleCancelOrder(orderId) {
    const targetOrder = orders.find(
      (item) => item.id === orderId
    );

    if (!targetOrder || targetOrder.status === "Cancelled") {
      return;
    }

    const shouldRestoreStock =
      targetOrder.stockDeducted &&
      !targetOrder.stockRestored;

    if (shouldRestoreStock) {
      setProducts((prevProducts) =>
        prevProducts.map((product) => {
          const orderedItem = targetOrder.items.find(
            (item) => item.id === product.id
          );

          if (!orderedItem) return product;

          return {
            ...product,
            stock: product.stock + orderedItem.quantity,
          };
        })
      );
    }

    setOrders((prevOrders) =>
      prevOrders.map((item) =>
        item.id === orderId
          ? {
            ...item,
            status: "Cancelled",
            stockRestored: shouldRestoreStock
              ? true
              : item.stockRestored,
          }
          : item
      )
    );

    setOrder((prevOrder) =>
      prevOrder?.id === orderId
        ? {
          ...prevOrder,
          status: "Cancelled",
          stockRestored: shouldRestoreStock
            ? true
            : prevOrder.stockRestored,
        }
        : prevOrder
    );

    showToast("Order cancelled and stock updated ♻️");
  }

  // Update Order Status
  function handleUpdateOrderStatus(orderId, newStatus) {
    if (newStatus === "Cancelled") {
      handleCancelOrder(orderId);
      return;
    }

    setOrders((prevOrders) =>
      prevOrders.map((item) =>
        item.id === orderId
          ? { ...item, status: newStatus }
          : item
      )
    );

    setOrder((prevOrder) =>
      prevOrder?.id === orderId
        ? { ...prevOrder, status: newStatus }
        : prevOrder
    );

    showToast(`Order status updated to ${newStatus} 🚚`);
  }

  // Open Order History
  function handleShowOrders() {
    setIsCartOpen(false);
    setIsCheckoutOpen(false);
    setShowWishlist(false);
    setShowAdmin(false);
    setOrder(null);
    setShowOrderHistory(true);
  }

  // Open Admin Dashboard
  function handleShowAdmin() {
    setIsCartOpen(false);
    setIsCheckoutOpen(false);
    setShowOrderHistory(false);
    setShowWishlist(false);
    setOrder(null);
    setShowAdmin(true);
  }

  // Close Admin Dashboard
  function handleCloseAdmin() {
    setShowAdmin(false);
    navigate("/");
  }

  // Total Cart Quantity
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Show Footer only on Main Store Pages
  const showFooter =
    !isCartOpen &&
    !isCheckoutOpen &&
    !order &&
    !showOrderHistory &&
    !showWishlist &&
    !showAdmin;

  return (
    <>
      <Navbar
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        ordersCount={orders.length}
        onCartClick={handleOpenCart}
        onWishlistClick={handleShowWishlist}
        onOrdersClick={handleShowOrders}
        onAdminClick={handleShowAdmin}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {!isCheckoutOpen &&
        !order &&
        !showOrderHistory &&
        !showWishlist &&
        !showAdmin && (
          <div className="bg-white px-4 py-3 flex flex-wrap justify-end gap-3 max-w-7xl mx-auto">
            <button
              onClick={handleShowOrders}
              className="border border-gray-300 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 transition"
            >
              📦 My Orders ({orders.length})
            </button>

            <button
              onClick={handleShowAdmin}
              className="bg-gray-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-700 transition"
            >
              ⚙️ Admin Dashboard
            </button>
          </div>
        )}

      {!isCheckoutOpen &&
        !order &&
        !showOrderHistory &&
        !showWishlist &&
        !showAdmin && (
          <Routes>
            <Route
              path="/"
              element={
                <Products
                  products={products}
                  onAddToCart={addToCart}
                  searchQuery={searchQuery}
                  selectedCategory={selectedCategory}
                  setSelectedCategory={setSelectedCategory}
                  wishlist={wishlist}
                  onToggleWishlist={toggleWishlist}
                />
              }
            />

            <Route
              path="/products/:id"
              element={
                <ProductDetails
                  products={products}
                  onAddToCart={addToCart}
                  wishlist={wishlist}
                  onToggleWishlist={toggleWishlist}
                />
              }
            />

            <Route
              path="*"
              element={
                <div className="min-h-[60vh] flex flex-col justify-center items-center">
                  <h1 className="text-4xl font-bold text-gray-800">
                    404
                  </h1>

                  <p className="text-gray-500 mt-2">
                    Page not found
                  </p>

                  <button
                    onClick={() => navigate("/")}
                    className="mt-5 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
                  >
                    Go Home
                  </button>
                </div>
              }
            />
          </Routes>
        )}

      {showAdmin && (
        <AdminDashboard
          orders={orders}
          products={products}
          onUpdateOrderStatus={handleUpdateOrderStatus}
          onAddProduct={handleAddProduct}
          onEditProduct={handleEditProduct}
          onDeleteProduct={handleDeleteProduct}
          onBack={handleCloseAdmin}
        />
      )}

      {showWishlist && (
        <Wishlist
          wishlist={wishlist}
          onRemove={toggleWishlist}
          onAddToCart={addToCart}
          onBack={handleContinueShopping}
        />
      )}

      {isCartOpen &&
        !isCheckoutOpen &&
        !order &&
        !showOrderHistory &&
        !showWishlist &&
        !showAdmin && (
          <Cart
            cart={cart}
            products={products}
            onClose={() => setIsCartOpen(false)}
            onIncrease={increaseQuantity}
            onDecrease={decreaseQuantity}
            onRemove={removeProduct}
            onCheckout={handleCheckout}
          />
        )}

      {isCheckoutOpen && (
        <Checkout
          cart={cart}
          onBack={() => {
            setIsCheckoutOpen(false);
            setIsCartOpen(true);
          }}
          onPlaceOrder={handlePlaceOrder}
        />
      )}

      {order && (
        <OrderSuccess
          order={order}
          onContinueShopping={handleContinueShopping}
        />
      )}

      {showOrderHistory && (
        <OrderHistory
          orders={orders}
          onBack={handleContinueShopping}
          onCancelOrder={handleCancelOrder}
          onUpdateOrderStatus={handleUpdateOrderStatus}
        />
      )}

      {showFooter && (
        <Footer
          onWishlistClick={handleShowWishlist}
          onOrdersClick={handleShowOrders}
        />
      )}

      <Toast toast={toast} onClose={closeToast} />
    </>
  );
}

export default App;