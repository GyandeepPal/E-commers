
import { useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

// =============================
// DATE HELPERS
// =============================

function parseOrderDate(rawDate) {
  if (!rawDate) return null;

  if (rawDate instanceof Date) {
    if (Number.isNaN(rawDate.getTime())) return null;
    return new Date(rawDate);
  }

  const value = String(rawDate).trim();

  // DD/MM/YYYY or DD-MM-YYYY
  const indianMatch = value.match(
    /^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/
  );

  if (indianMatch) {
    const [, day, month, year] = indianMatch;

    const date = new Date(
      Number(year),
      Number(month) - 1,
      Number(day)
    );

    if (
      date.getDate() !== Number(day) ||
      date.getMonth() !== Number(month) - 1 ||
      date.getFullYear() !== Number(year)
    ) {
      return null;
    }

    return date;
  }

  // YYYY-MM-DD
  const isoMatch = value.match(/^(\d{4})-(\d{2})-(\d{2})$/);

  if (isoMatch) {
    const [, year, month, day] = isoMatch;

    const date = new Date(
      Number(year),
      Number(month) - 1,
      Number(day)
    );

    if (
      date.getDate() !== Number(day) ||
      date.getMonth() !== Number(month) - 1 ||
      date.getFullYear() !== Number(year)
    ) {
      return null;
    }

    return date;
  }

  const parsed = new Date(value);

  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function formatAnalyticsDate(dateString) {
  const [year, month, day] = dateString.split("-").map(Number);

  return new Date(year, month - 1, day).toLocaleDateString(
    "en-IN",
    {
      day: "2-digit",
      month: "short",
    }
  );
}

function getOrderDate(order) {
  return (
    order.createdAt ||
    order.date ||
    order.orderDate ||
    null
  );
}

function getOrderAmount(order) {
  return Number(
    order.total ?? order.totalAmount ?? order.amount ?? 0
  );
}

function formatPrice(price) {
  return Number(price || 0).toLocaleString("en-IN");
}

// =============================
// CONSTANTS
// =============================

const emptyForm = {
  name: "",
  price: "",
  category: "",
  rating: "4.5",
  stock: "20",
  image: "",
  description: "",
};

const orderStatuses = [
  "Placed",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
];

const analyticsOptions = [
  { value: "7days", label: "7 Days" },
  { value: "30days", label: "30 Days" },
  { value: "all", label: "All Time" },
];

// =============================
// ADMIN DASHBOARD
// =============================

function AdminDashboard({
  products = [],
  orders = [],
  onBack,
  onUpdateOrderStatus,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
}) {
  const [activeTab, setActiveTab] = useState("overview");

  const [form, setForm] = useState(emptyForm);
  const [editingProduct, setEditingProduct] = useState(null);
  const [showProductForm, setShowProductForm] = useState(false);

  // Product filters
  const [productSearch, setProductSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [stockFilter, setStockFilter] = useState("All");
  const [sortBy, setSortBy] = useState("default");

  // Order filters
  const [orderSearch, setOrderSearch] = useState("");
  const [orderFilter, setOrderFilter] = useState("All");

  // Sales Analytics date filter
  const [analyticsRange, setAnalyticsRange] = useState("7days");

  // =============================
  // GENERAL ANALYTICS
  // =============================

  const activeOrders = orders.filter(
    (order) => order.status !== "Cancelled"
  );

  const cancelledOrders = orders.filter(
    (order) => order.status === "Cancelled"
  );

  const totalRevenue = activeOrders.reduce(
    (total, order) => total + getOrderAmount(order),
    0
  );

  const totalOrders = orders.length;

  const pendingOrders = orders.filter(
    (order) =>
      order.status === "Placed" ||
      order.status === "Processing"
  ).length;

  const deliveredOrders = orders.filter(
    (order) => order.status === "Delivered"
  );

  const uniqueCustomers = new Set(
    orders
      .map((order) => order.phone || order.customer?.phone)
      .filter(Boolean)
  ).size;

  const averageOrderValue =
    activeOrders.length > 0
      ? totalRevenue / activeOrders.length
      : 0;

  // =============================
  // INVENTORY ANALYTICS
  // =============================

  const totalStockUnits = products.reduce(
    (total, product) =>
      total + Number(product.stock || 0),
    0
  );

  const lowStockProducts = products.filter(
    (product) =>
      Number(product.stock || 0) > 0 &&
      Number(product.stock || 0) <= 10
  );

  const outOfStockProducts = products.filter(
    (product) => Number(product.stock || 0) === 0
  );

  // =============================
  // ORDER STATUS ANALYTICS
  // =============================

  const statusCounts = {
    Placed: orders.filter((o) => o.status === "Placed").length,
    Processing: orders.filter((o) => o.status === "Processing").length,
    Shipped: orders.filter((o) => o.status === "Shipped").length,
    Delivered: orders.filter((o) => o.status === "Delivered").length,
    Cancelled: cancelledOrders.length,
  };

  // =============================
  // TOP SELLING PRODUCTS
  // =============================

  const productSales = {};

  activeOrders.forEach((order) => {
    (order.items || []).forEach((item) => {
      const name = item.name || "Unknown Product";

      if (!productSales[name]) {
        productSales[name] = {
          name,
          quantity: 0,
          revenue: 0,
        };
      }

      const quantity = Number(item.quantity || 1);
      const price = Number(item.price || 0);

      productSales[name].quantity += quantity;
      productSales[name].revenue += price * quantity;
    });
  });

  const bestSellingProducts = Object.values(productSales)
    .sort((a, b) => b.quantity - a.quantity)
    .slice(0, 5);

  // =============================
  // SALES ANALYTICS DATE RANGE
  // =============================

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  function isWithinAnalyticsRange(rawDate) {
    if (analyticsRange === "all") return true;

    const date = parseOrderDate(rawDate);

    if (!date) return false;

    date.setHours(0, 0, 0, 0);

    const days = analyticsRange === "7days" ? 7 : 30;

    const startDate = new Date(today);
    startDate.setDate(today.getDate() - (days - 1));

    return date >= startDate && date <= today;
  }

  // Only delivered orders are included in Sales Analytics.
  const filteredDeliveredOrders = deliveredOrders.filter(
    (order) => isWithinAnalyticsRange(getOrderDate(order))
  );

  const salesAnalyticsRevenue = filteredDeliveredOrders.reduce(
    (sum, order) => sum + getOrderAmount(order),
    0
  );

  const salesAnalyticsOrders = filteredDeliveredOrders.length;

  const salesAnalyticsAOV =
    salesAnalyticsOrders > 0
      ? salesAnalyticsRevenue / salesAnalyticsOrders
      : 0;

  // =============================
  // DAILY SALES DATA
  // =============================

  const salesByDate = {};

  filteredDeliveredOrders.forEach((order) => {
    const date = parseOrderDate(getOrderDate(order));

    if (!date) return;

    date.setHours(0, 0, 0, 0);

    const dateKey = [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, "0"),
      String(date.getDate()).padStart(2, "0"),
    ].join("-");

    if (!salesByDate[dateKey]) {
      salesByDate[dateKey] = {
        date: dateKey,
        revenue: 0,
        orders: 0,
      };
    }

    salesByDate[dateKey].revenue += getOrderAmount(order);
    salesByDate[dateKey].orders += 1;
  });

  // Generate dates for the selected range
  const chartDays = analyticsRange === "7days"
    ? 7
    : analyticsRange === "30days"
      ? 30
      : 0;

  let dailySales;

  if (chartDays > 0) {
    dailySales = [];

    const startDate = new Date(today);
    startDate.setDate(today.getDate() - (chartDays - 1));

    for (let i = 0; i < chartDays; i++) {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + i);

      const dateKey = [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, "0"),
        String(date.getDate()).padStart(2, "0"),
      ].join("-");

      dailySales.push(
        salesByDate[dateKey] || {
          date: dateKey,
          revenue: 0,
          orders: 0,
        }
      );
    }
  } else {
    dailySales = Object.values(salesByDate).sort(
      (a, b) => a.date.localeCompare(b.date)
    );
  }

  const maxDailyRevenue = Math.max(
    ...dailySales.map((day) => day.revenue),
    1
  );

  const maxDailyOrders = Math.max(
    ...dailySales.map((day) => day.orders),
    1
  );

  const analyticsRangeLabel =
    analyticsRange === "7days"
      ? "Last 7 days"
      : analyticsRange === "30days"
        ? "Last 30 days"
        : "All time";

  // =============================
  // PRODUCT SEARCH & FILTERS
  // =============================

  const categories = [
    ...new Set(
      products.map((product) => product.category).filter(Boolean)
    ),
  ].sort();

  const filteredProducts = products
    .filter((product) =>
      (product.name || "")
        .toLowerCase()
        .includes(productSearch.trim().toLowerCase())
    )
    .filter((product) =>
      categoryFilter === "All"
        ? true
        : product.category === categoryFilter
    )
    .filter((product) => {
      const stock = Number(product.stock ?? 0);

      if (stockFilter === "In Stock") return stock > 10;

      if (stockFilter === "Low Stock") {
        return stock > 0 && stock <= 10;
      }

      if (stockFilter === "Out of Stock") {
        return stock === 0;
      }

      return true;
    })
    .sort((a, b) => {
      if (sortBy === "price-low") {
        return Number(a.price) - Number(b.price);
      }

      if (sortBy === "price-high") {
        return Number(b.price) - Number(a.price);
      }

      if (sortBy === "name-az") {
        return (a.name || "").localeCompare(b.name || "");
      }

      return 0;
    });

  function resetProductFilters() {
    setProductSearch("");
    setCategoryFilter("All");
    setStockFilter("All");
    setSortBy("default");
  }

  // =============================
  // ORDER SEARCH & FILTERS
  // =============================

  const filteredOrders = orders.filter((order) => {
    const search = orderSearch.trim().toLowerCase();

    const matchesSearch =
      String(order.id || order.orderId || "")
        .toLowerCase()
        .includes(search) ||
      (order.name || order.customerName || "")
        .toLowerCase()
        .includes(search) ||
      String(order.phone || "").includes(search);

    const matchesStatus =
      orderFilter === "All" || order.status === orderFilter;

    return matchesSearch && matchesStatus;
  });

  // =============================
  // PRODUCT FORM
  // =============================

  function handleFormChange(e) {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function openAddProduct() {
    setEditingProduct(null);
    setForm(emptyForm);
    setShowProductForm(true);
  }

  function openEditProduct(product) {
    setEditingProduct(product);

    setForm({
      name: product.name || "",
      price: String(product.price ?? ""),
      category: product.category || "",
      rating: String(product.rating ?? 4.5),
      stock: String(product.stock ?? 20),
      image: product.image || "",
      description: product.description || "",
    });

    setShowProductForm(true);
  }

  function closeProductForm() {
    setShowProductForm(false);
    setEditingProduct(null);
    setForm(emptyForm);
  }

  function handleProductSubmit(e) {
    e.preventDefault();

    const productData = {
      ...form,
      name: form.name.trim(),
      price: Number(form.price),
      rating: Number(form.rating),
      stock: Number(form.stock),
      category: form.category.trim(),
      image: form.image.trim(),
      description: form.description.trim(),
    };

    if (
      !productData.name ||
      !productData.category ||
      !Number.isFinite(productData.price) ||
      productData.price <= 0 ||
      productData.stock < 0 ||
      !Number.isFinite(productData.stock) ||
      !Number.isInteger(productData.stock) ||
      productData.rating < 0 ||
      productData.rating > 5
    ) {
      alert("Please enter valid product details.");
      return;
    }

    if (editingProduct) {
      onUpdateProduct?.(editingProduct.id, productData);
    } else {
      onAddProduct?.(productData);
    }

    closeProductForm();
  }

  function handleDeleteProduct(product) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${product.name}"?`
    );

    if (confirmed) {
      onDeleteProduct?.(product.id);
    }
  }

  // =============================
  // HELPERS
  // =============================

  function getStockLabel(stock) {
    stock = Number(stock ?? 0);

    if (stock === 0) {
      return {
        text: "Out of Stock",
        className: "bg-red-100 text-red-700",
      };
    }

    if (stock <= 10) {
      return {
        text: "Low Stock",
        className: "bg-amber-100 text-amber-700",
      };
    }

    return {
      text: "In Stock",
      className: "bg-green-100 text-green-700",
    };
  }

  function getOrderStatusClass(status) {
    const classes = {
      Placed: "bg-blue-100 text-blue-700",
      Processing: "bg-yellow-100 text-yellow-700",
      Shipped: "bg-purple-100 text-purple-700",
      Delivered: "bg-green-100 text-green-700",
      Cancelled: "bg-red-100 text-red-700",
    };

    return classes[status] || "bg-gray-100 text-gray-700";
  }

  function getOrderCustomer(order) {
    return order.name || order.customerName || "Customer";
  }

  function getOrderId(order) {
    return order.id || order.orderId || "N/A";
  }

  // =============================
  // STAT CARD
  // =============================

  function StatCard({ title, value, subtitle, icon, color }) {
    return (
      
      <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">{title}</p>

            <h3 className="text-2xl font-bold text-gray-900 mt-2">
              {value}
            </h3>

            {subtitle && (
              <p className="text-xs text-gray-400 mt-1">
                {subtitle}
              </p>
            )}
          </div>

          <div
            className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${color}`}
          >
            {icon}
          </div>
        </div>
      </div>
    );
  }

  // =============================
  // NAVIGATION TABS
  // =============================

  const tabs = [
    { id: "overview", label: "Overview", icon: "📊" },
    { id: "orders", label: "Orders", icon: "📦" },
    { id: "products", label: "Products", icon: "🛍️" },
    { id: "inventory", label: "Inventory", icon: "📋" },
  ];

  // =============================
  // MAIN UI
  // =============================

  return (
    <div className="min-h-screen max-w-full bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                onClick={onBack}
                className="w-20 h-10 flex items-center justify-center rounded-sm bg-black text-amber-50 border border-gray-900 px-6 hover:bg-gray-800 transition"
              >
                Back
              </button>

              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
                  Admin Dashboard
                </h1>

                <p className="text-xs sm:text-sm text-gray-500">
                  Manage your ShopNow store
                </p>
              </div>
            </div>

            <div className="bg-blue-50 text-blue-700 px-4 py-2 rounded-xl text-sm font-medium">
              🛠️ Admin Panel
            </div>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex gap-2 overflow-x-auto py-3">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition ${activeTab === tab.id
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-gray-600 hover:bg-gray-100"
                  }`}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {/* ================= OVERVIEW ================= */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                Dashboard Overview
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Store performance at a glance
              </p>
            </div>

            {/* Main Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              <StatCard
                title="Total Revenue"
                value={`₹${formatPrice(totalRevenue)}`}
                subtitle="Excluding cancelled orders"
                icon="💰"
                color="bg-green-100"
              />

              <StatCard
                title="Total Orders"
                value={totalOrders}
                subtitle={`${cancelledOrders.length} cancelled`}
                icon="📦"
                color="bg-blue-100"
              />

              <StatCard
                title="Customers"
                value={uniqueCustomers}
                subtitle="Unique customers"
                icon="👥"
                color="bg-purple-100"
              />

              <StatCard
                title="Pending Orders"
                value={pendingOrders}
                subtitle="Placed or processing"
                icon="⏳"
                color="bg-yellow-100"
              />
            </div>

            {/* Secondary Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              <StatCard
                title="Delivered Orders"
                value={deliveredOrders.length}
                subtitle="Successfully completed"
                icon="✅"
                color="bg-emerald-100"
              />

              <StatCard
                title="Average Order Value"
                value={`₹${formatPrice(averageOrderValue.toFixed(0))}`}
                subtitle="Per active order"
                icon="🧾"
                color="bg-indigo-100"
              />

              <StatCard
                title="Total Products"
                value={products.length}
                subtitle="Store catalog"
                icon="🛍️"
                color="bg-pink-100"
              />

              <StatCard
                title="Stock Units"
                value={totalStockUnits}
                subtitle={`${outOfStockProducts.length} products out of stock`}
                icon="📋"
                color="bg-orange-100"
              />
            </div>

            {/* Order Status & Top Selling */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Order Status Overview */}
              <div className="bg-white rounded-2xl border border-gray-100 p-5">
                <h3 className="font-bold text-gray-900 mb-5">
                  Order Status Overview
                </h3>

                <div className="space-y-4">
                  {orderStatuses.map((status) => {
                    const count = statusCounts[status] || 0;

                    const percentage =
                      orders.length > 0
                        ? (count / orders.length) * 100
                        : 0;

                    return (
                      <div key={status}>
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-gray-600">{status}</span>

                          <span className="font-semibold text-gray-900">
                            {count}
                          </span>
                        </div>

                        <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-blue-500 rounded-full transition-all"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Top Selling Products */}
              <div className="bg-white rounded-2xl border border-gray-100 p-5">
                <h3 className="font-bold text-gray-900 mb-5">
                  Top Selling Products
                </h3>

                {bestSellingProducts.length === 0 ? (
                  <div className="text-center py-8">
                    <div className="text-4xl mb-3">📈</div>

                    <p className="text-gray-500 text-sm">
                      No sales data available yet
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {bestSellingProducts.map((product, index) => (
                      <div
                        key={product.name}
                        className="flex items-center gap-3 p-3 rounded-xl bg-gray-50"
                      >
                        <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-sm">
                          {index + 1}
                        </div>

                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-gray-800 truncate">
                            {product.name}
                          </p>

                          <p className="text-xs text-gray-500">
                            {product.quantity} units sold
                          </p>
                        </div>

                        <p className="font-semibold text-sm text-gray-900">
                          ₹{formatPrice(product.revenue)}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* ================= SALES ANALYTICS ================= */}
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    Sales Analytics
                  </h2>

                  <p className="text-sm text-gray-500 mt-1">
                    Track revenue and order performance
                  </p>
                </div>

                {/* DATE FILTER BUTTONS */}
                <div className="flex items-center gap-2 p-1 bg-gray-100 rounded-xl">
                  {analyticsOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => {
                        setAnalyticsRange(option.value);
                        console.log("Selected range:", option.value);
                      }}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition ${analyticsRange === option.value
                        ? "bg-blue-600 text-white shadow-sm"
                        : "bg-transparent text-gray-600 hover:bg-white"
                        }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Selected Range */}
              <p className="text-xs text-gray-500 -mt-3">
                Showing analytics for:{" "}
                <span className="font-semibold text-gray-700">
                  {analyticsRangeLabel}
                </span>
              </p>

              {/* Analytics Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Revenue */}
                <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
                  <p className="text-sm text-gray-500">
                    Delivered Revenue
                  </p>

                  <h3 className="text-2xl font-bold text-green-600 mt-2">
                    ₹{formatPrice(salesAnalyticsRevenue)}
                  </h3>

                  <p className="text-xs text-gray-400 mt-1">
                    Completed orders only
                  </p>
                </div>

                {/* Orders */}
                <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
                  <p className="text-sm text-gray-500">
                    Delivered Orders
                  </p>

                  <h3 className="text-2xl font-bold text-blue-600 mt-2">
                    {salesAnalyticsOrders}
                  </h3>

                  <p className="text-xs text-gray-400 mt-1">
                    Successfully completed
                  </p>
                </div>

                {/* AOV */}
                <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
                  <p className="text-sm text-gray-500">
                    Average Order Value
                  </p>

                  <h3 className="text-2xl font-bold text-purple-600 mt-2">
                    ₹{formatPrice(salesAnalyticsAOV.toFixed(0))}
                  </h3>

                  <p className="text-xs text-gray-400 mt-1">
                    Per delivered order
                  </p>
                </div>
              </div>

              {/* DAILY REVENUE CHART */}
              <div className="bg-white border border-gray-100 rounded-2xl p-5 sm:p-6 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                  <div>
                    <h3 className="font-bold text-gray-900">
                      Daily Revenue
                    </h3>

                    <p className="text-xs text-gray-500 mt-1">
                      {analyticsRangeLabel} revenue trend
                    </p>
                  </div>

                  <span className="text-xs bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full">
                    Delivered Revenue
                  </span>
                </div>

                {dailySales.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="text-4xl mb-3">📈</div>

                    <p className="font-medium text-gray-700">
                      No sales data available
                    </p>

                    <p className="text-sm text-gray-400 mt-1">
                      Delivered orders for this date range will appear here.
                    </p>
                  </div>
                ) : (
                  <div className="w-full h-[300px] sm:h-[350px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={dailySales}
                        margin={{
                          top: 15,
                          right: 10,
                          left: 5,
                          bottom: 5,
                        }}
                      >
                        <CartesianGrid
                          strokeDasharray="3 3"
                          vertical={false}
                          stroke="#E5E7EB"
                        />

                        <XAxis
                          dataKey="date"
                          tickFormatter={formatAnalyticsDate}
                          tick={{ fontSize: 12, fill: "#6B7280" }}
                          axisLine={false}
                          tickLine={false}
                        />

                        <YAxis
                          domain={[0, maxDailyRevenue]}
                          tickFormatter={(value) => `₹${value}`}
                          tick={{ fontSize: 11, fill: "#6B7280" }}
                          axisLine={false}
                          tickLine={false}
                          width={65}
                        />

                        <Tooltip
                          cursor={{ fill: "#EFF6FF" }}
                          formatter={(value) => [
                            `₹${formatPrice(value)}`,
                            "Revenue",
                          ]}
                          labelFormatter={(label) =>
                            formatAnalyticsDate(label)
                          }
                          contentStyle={{
                            borderRadius: "12px",
                            border: "1px solid #E5E7EB",
                            boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                          }}
                        />

                        <Bar
                          dataKey="revenue"
                          name="Revenue"
                          fill="#3B82F6"
                          radius={[8, 8, 0, 0]}
                          maxBarSize={55}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                )}
              </div>

              {/* DAILY ORDERS CHART */}
              <div className="bg-white border border-gray-100 rounded-2xl p-5 sm:p-6 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                  <div>
                    <h3 className="font-bold text-gray-900">
                      Daily Orders
                    </h3>

                    <p className="text-xs text-gray-500 mt-1">
                      {analyticsRangeLabel} delivered orders trend
                    </p>
                  </div>

                  <span className="text-xs bg-purple-50 text-purple-700 px-3 py-1.5 rounded-full">
                    Completed Orders
                  </span>
                </div>

                {dailySales.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="text-4xl mb-3">📦</div>

                    <p className="font-medium text-gray-700">
                      No order data available
                    </p>

                    <p className="text-sm text-gray-400 mt-1">
                      Delivered orders for this date range will appear here.
                    </p>
                  </div>
                ) : (
                  <div className="w-full h-[300px] sm:h-[350px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={dailySales}
                        margin={{
                          top: 15,
                          right: 10,
                          left: 5,
                          bottom: 5,
                        }}
                      >
                        <CartesianGrid
                          strokeDasharray="3 3"
                          vertical={false}
                          stroke="#E5E7EB"
                        />

                        <XAxis
                          dataKey="date"
                          tickFormatter={formatAnalyticsDate}
                          tick={{ fontSize: 12, fill: "#6B7280" }}
                          axisLine={false}
                          tickLine={false}
                        />

                        <YAxis
                          allowDecimals={false}
                          domain={[0, maxDailyOrders]}
                          tick={{ fontSize: 12, fill: "#6B7280" }}
                          axisLine={false}
                          tickLine={false}
                          width={40}
                        />

                        <Tooltip
                          cursor={{ fill: "#F5F3FF" }}
                          formatter={(value) => [value, "Orders"]}
                          labelFormatter={(label) =>
                            formatAnalyticsDate(label)
                          }
                          contentStyle={{
                            borderRadius: "12px",
                            border: "1px solid #E5E7EB",
                            boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                          }}
                        />

                        <Bar
                          dataKey="orders"
                          name="Orders"
                          fill="#8B5CF6"
                          radius={[8, 8, 0, 0]}
                          maxBarSize={55}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                )}
              </div>
            </div>

            {/* Inventory Alerts */}
            {(lowStockProducts.length > 0 ||
              outOfStockProducts.length > 0) && (
                <div className="bg-white rounded-2xl border border-gray-100 p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-gray-900">
                      ⚠️ Inventory Alerts
                    </h3>

                    <button
                      onClick={() => setActiveTab("inventory")}
                      className="text-blue-600 text-sm font-medium hover:underline"
                    >
                      View Inventory →
                    </button>
                  </div>

                  <div className="space-y-2">
                    {outOfStockProducts.slice(0, 4).map((product) => (
                      <div
                        key={product.id}
                        className="flex justify-between items-center bg-red-50 rounded-xl p-3"
                      >
                        <span className="text-sm font-medium text-gray-800">
                          {product.name}
                        </span>

                        <span className="text-xs font-semibold text-red-600">
                          Out of Stock
                        </span>
                      </div>
                    ))}

                    {lowStockProducts.slice(0, 4).map((product) => (
                      <div
                        key={product.id}
                        className="flex justify-between items-center bg-amber-50 rounded-xl p-3"
                      >
                        <span className="text-sm font-medium text-gray-800">
                          {product.name}
                        </span>

                        <span className="text-xs font-semibold text-amber-700">
                          Only {product.stock} left
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
          </div>
        )}

        {/* ================= ORDERS ================= */}
        {activeTab === "orders" && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Order Management
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Track and update customer orders
                </p>
              </div>

              <div className="bg-blue-50 text-blue-700 px-4 py-2 rounded-xl text-sm">
                {filteredOrders.length} orders
              </div>
            </div>

            {/* Order Filters */}
            <div className="bg-white border border-gray-100 rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={orderSearch}
                onChange={(e) => setOrderSearch(e.target.value)}
                placeholder="Search order ID, customer, phone..."
                className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />

              <select
                value={orderFilter}
                onChange={(e) => setOrderFilter(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white"
              >
                <option value="All">All Statuses</option>

                {orderStatuses.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>

            {/* Orders Table */}
            <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden">
              {filteredOrders.length === 0 ? (
                <div className="text-center py-14 px-4">
                  <div className="text-5xl mb-3">📦</div>

                  <h3 className="font-semibold text-gray-800">
                    No orders found
                  </h3>

                  <p className="text-sm text-gray-500 mt-1">
                    Try changing your search or status filter.
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50 text-gray-500">
                      <tr>
                        <th className="text-left p-4 font-medium">Order</th>
                        <th className="text-left p-4 font-medium">Customer</th>
                        <th className="text-left p-4 font-medium">Phone</th>
                        <th className="text-left p-4 font-medium">Items</th>
                        <th className="text-left p-4 font-medium">Amount</th>
                        <th className="text-left p-4 font-medium">Status</th>
                        <th className="text-left p-4 font-medium">Update</th>
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-100">
                      {filteredOrders.map((order) => (
                        <tr
                          key={order.id || order.orderId}
                          className="hover:bg-gray-50"
                        >
                          <td className="p-4 font-semibold text-gray-800">
                            #{getOrderId(order)}
                          </td>

                          <td className="p-4 text-gray-700">
                            {getOrderCustomer(order)}
                          </td>

                          <td className="p-4 text-gray-600">
                            {order.phone || "-"}
                          </td>

                          <td className="p-4 text-gray-600">
                            {(order.items || []).reduce(
                              (sum, item) =>
                                sum + Number(item.quantity || 1),
                              0
                            )}
                          </td>

                          <td className="p-4 font-semibold text-gray-900">
                            ₹{formatPrice(getOrderAmount(order))}
                          </td>

                          <td className="p-4">
                            <span
                              className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium ${getOrderStatusClass(
                                order.status
                              )}`}
                            >
                              {order.status}
                            </span>
                          </td>

                          <td className="p-4">
                            <select
                              value={order.status || "Placed"}
                              disabled={
                                order.status === "Cancelled" ||
                                order.status === "Delivered"
                              }
                              onChange={(e) =>
                                onUpdateOrderStatus?.(
                                  order.id || order.orderId,
                                  e.target.value
                                )
                              }
                              className="px-3 py-2 border border-gray-200 rounded-lg text-xs outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:text-gray-400"
                            >
                              {orderStatuses.map((status) => (
                                <option key={status} value={status}>
                                  {status}
                                </option>
                              ))}
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ================= PRODUCTS ================= */}
        {activeTab === "products" && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Store Products
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Add, edit and manage your products
                </p>
              </div>

              <button
                onClick={openAddProduct}
                className="bg-blue-600 text-white px-4 py-3 rounded-xl font-medium text-sm hover:bg-blue-700 transition shadow-sm"
              >
                + Add Product
              </button>
            </div>

            {/* Product Search & Filters */}
            <div className="bg-white border border-gray-100 rounded-2xl p-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
                <input
                  type="text"
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                  placeholder="🔍 Search product..."
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                />

                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white"
                >
                  <option value="All">All Categories</option>

                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>

                <select
                  value={stockFilter}
                  onChange={(e) => setStockFilter(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white"
                >
                  <option value="All">All Stock Status</option>
                  <option value="In Stock">In Stock</option>
                  <option value="Low Stock">Low Stock</option>
                  <option value="Out of Stock">Out of Stock</option>
                </select>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white"
                >
                  <option value="default">Default Sorting</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="name-az">Name: A to Z</option>
                </select>
              </div>

              {/* Filter Summary */}
              <div className="flex flex-wrap items-center justify-between gap-3 mt-4 pt-4 border-t border-gray-100">
                <p className="text-sm text-gray-500">
                  Showing{" "}
                  <span className="font-semibold text-gray-800">
                    {filteredProducts.length}
                  </span>{" "}
                  of{" "}
                  <span className="font-semibold text-gray-800">
                    {products.length}
                  </span>{" "}
                  products
                </p>

                <button
                  onClick={resetProductFilters}
                  className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                >
                  ↻ Reset Filters
                </button>
              </div>
            </div>

            {/* Product List */}
            <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden">
              {filteredProducts.length === 0 ? (
                <div className="text-center py-12 px-4">
                  <div className="text-5xl mb-3">🔍</div>

                  <h3 className="font-semibold text-gray-800">
                    No matching products found
                  </h3>

                  <p className="text-gray-500 text-sm mt-1">
                    Try changing your search or filters.
                  </p>

                  <button
                    onClick={resetProductFilters}
                    className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 transition"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50 text-gray-500">
                      <tr>
                        <th className="text-left p-4 font-medium">Product</th>
                        <th className="text-left p-4 font-medium">Category</th>
                        <th className="text-left p-4 font-medium">Price</th>
                        <th className="text-left p-4 font-medium">Rating</th>
                        <th className="text-left p-4 font-medium">Stock</th>
                        <th className="text-left p-4 font-medium">Status</th>
                        <th className="text-left p-4 font-medium">Actions</th>
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-100">
                      {filteredProducts.map((product) => {
                        const stockStatus = getStockLabel(product.stock);

                        return (
                          <tr
                            key={product.id}
                            className="hover:bg-gray-50 transition"
                          >
                            <td className="p-4 min-w-[220px]">
                              <div className="flex items-center gap-3">
                                <img
                                  src={
                                    product.image ||
                                    "https://placehold.co/80x80?text=Product"
                                  }
                                  alt={product.name}
                                  className="w-12 h-12 rounded-xl object-cover bg-gray-100"
                                  onError={(e) => {
                                    e.currentTarget.src =
                                      "https://placehold.co/80x80?text=Product";
                                  }}
                                />

                                <div>
                                  <p className="font-semibold text-gray-800">
                                    {product.name}
                                  </p>

                                  <p className="text-xs text-gray-400">
                                    ID: {product.id}
                                  </p>
                                </div>
                              </div>
                            </td>

                            <td className="p-4 text-gray-600">
                              {product.category}
                            </td>

                            <td className="p-4 font-semibold text-gray-900">
                              ₹{formatPrice(product.price)}
                            </td>

                            <td className="p-4 text-gray-600">
                              ⭐ {product.rating ?? 4.5}
                            </td>

                            <td className="p-4">
                              <span className="font-semibold text-gray-800">
                                {product.stock ?? 0}
                              </span>
                            </td>

                            <td className="p-4">
                              <span
                                className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium ${stockStatus.className}`}
                              >
                                {stockStatus.text}
                              </span>
                            </td>

                            <td className="p-4">
                              <div className="flex items-center gap-2">
                                <button
                                  onClick={() => openEditProduct(product)}
                                  className="px-3 py-2 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 text-xs font-medium transition"
                                >
                                  Edit
                                </button>

                                <button
                                  onClick={() =>
                                    handleDeleteProduct(product)
                                  }
                                  className="px-3 py-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 text-xs font-medium transition"
                                >
                                  Delete
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ================= INVENTORY ================= */}
        {activeTab === "inventory" && (
          <div className="space-y-5">
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                Inventory Management
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Monitor stock levels across your products
              </p>
            </div>

            {/* Inventory Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <StatCard
                title="Total Stock Units"
                value={totalStockUnits}
                icon="📦"
                color="bg-blue-100"
              />

              <StatCard
                title="Low Stock Products"
                value={lowStockProducts.length}
                subtitle="10 units or fewer"
                icon="⚠️"
                color="bg-amber-100"
              />

              <StatCard
                title="Out of Stock"
                value={outOfStockProducts.length}
                icon="🚫"
                color="bg-red-100"
              />
            </div>

            {/* Inventory Table */}
            <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden">
              {products.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-5xl mb-3">📦</div>

                  <p className="text-gray-500">
                    No inventory available
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50 text-gray-500">
                      <tr>
                        <th className="text-left p-4 font-medium">Product</th>
                        <th className="text-left p-4 font-medium">Category</th>
                        <th className="text-left p-4 font-medium">Stock</th>
                        <th className="text-left p-4 font-medium">Stock Status</th>
                        <th className="text-left p-4 font-medium">Stock Level</th>
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-100">
                      {products.map((product) => {
                        const stock = Number(product.stock || 0);
                        const status = getStockLabel(stock);

                        const maxStock = 20;

                        const percentage = Math.min(
                          (stock / maxStock) * 100,
                          100
                        );

                        return (
                          <tr
                            key={product.id}
                            className="hover:bg-gray-50"
                          >
                            <td className="p-4 font-medium text-gray-800">
                              {product.name}
                            </td>

                            <td className="p-4 text-gray-600">
                              {product.category}
                            </td>

                            <td className="p-4 font-semibold">
                              {stock}
                            </td>

                            <td className="p-4">
                              <span
                                className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium ${status.className}`}
                              >
                                {status.text}
                              </span>
                            </td>

                            <td className="p-4 min-w-[150px]">
                              <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                                <div
                                  className={`h-full rounded-full ${stock === 0
                                    ? "bg-red-500"
                                    : stock <= 10
                                      ? "bg-amber-500"
                                      : "bg-green-500"
                                    }`}
                                  style={{ width: `${percentage}%` }}
                                />
                              </div>

                              <p className="text-xs text-gray-400 mt-1">
                                {percentage.toFixed(0)}%
                              </p>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* ================= PRODUCT MODAL ================= */}
      {showProductForm && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-5 border-b border-gray-100 sticky top-0 bg-white z-10">
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  {editingProduct ? "Edit Product" : "Add New Product"}
                </h2>

                <p className="text-xs text-gray-500 mt-1">
                  Fill in the product details below
                </p>
              </div>

              <button
                onClick={closeProductForm}
                className="w-9 h-9 rounded-lg hover:bg-gray-100 text-gray-500 text-xl"
              >
                ✕
              </button>
            </div>

            {/* Product Form */}
            <form
              onSubmit={handleProductSubmit}
              className="p-5 space-y-4"
            >
              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Product Name *
                </label>

                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleFormChange}
                  required
                  placeholder="Enter product name"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                />
              </div>

              {/* Price & Category */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Price (₹) *
                  </label>

                  <input
                    type="number"
                    name="price"
                    value={form.price}
                    onChange={handleFormChange}
                    min="1"
                    required
                    placeholder="2499"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Category *
                  </label>

                  <input
                    type="text"
                    name="category"
                    value={form.category}
                    onChange={handleFormChange}
                    required
                    placeholder="Shoes"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                </div>
              </div>

              {/* Rating & Stock */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Rating
                  </label>

                  <input
                    type="number"
                    name="rating"
                    value={form.rating}
                    onChange={handleFormChange}
                    min="0"
                    max="5"
                    step="0.1"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Stock Quantity *
                  </label>

                  <input
                    type="number"
                    name="stock"
                    value={form.stock}
                    onChange={handleFormChange}
                    min="0"
                    step="1"
                    required
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                </div>
              </div>

              {/* Image */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Image URL
                </label>

                <input
                  type="url"
                  name="image"
                  value={form.image}
                  onChange={handleFormChange}
                  placeholder="https://example.com/product.jpg"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                />

                {form.image && (
                  <img
                    src={form.image}
                    alt="Product preview"
                    className="mt-3 w-24 h-24 rounded-xl object-cover border border-gray-100"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                    onLoad={(e) => {
                      e.currentTarget.style.display = "block";
                    }}
                  />
                )}
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Description
                </label>

                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleFormChange}
                  rows={4}
                  placeholder="Write product description..."
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-sm resize-y"
                />
              </div>

              {/* Buttons */}
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={closeProductForm}
                  className="flex-1 px-4 py-3 rounded-xl border border-gray-200 text-gray-700 font-medium text-sm hover:bg-gray-50 transition"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex-1 px-4 py-3 rounded-xl bg-blue-600 text-white font-medium text-sm hover:bg-blue-700 transition"
                >
                  {editingProduct ? "Save Changes" : "Add Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
