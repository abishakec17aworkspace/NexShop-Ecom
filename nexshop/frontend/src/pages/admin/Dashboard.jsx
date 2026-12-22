import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  IndianRupee,
  ClipboardList,
  Package,
  Users,
  BarChart3,
  Activity,
  AlertTriangle,
  ArrowRight,
  TrendingUp,
} from "lucide-react";

import api from "../../api/axios.js";
import Loader from "../../components/Loader.jsx";

const statusColors = {
  Pending: "bg-amber-400",
  Processing: "bg-blue-400",
  Shipped: "bg-indigo-400",
  Delivered: "bg-emerald-400",
  Cancelled: "bg-red-400",
};

const formatPrice = (price) =>
  `₹${Number(price || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const loadDashboard = async () => {
      try {
        const [statsRes, productsRes] = await Promise.all([
          api.get("/users/stats/dashboard"),
          api.get("/products"),
        ]);

        if (!active) return;

        setStats(statsRes.data);

        const productData = productsRes.data;
        setProducts(
          Array.isArray(productData)
            ? productData
            : productData?.products || []
        );
      } catch (err) {
        if (active) {
          setStats(null);
          setProducts([]);
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    loadDashboard();

    return () => {
      active = false;
    };
  }, []);

  if (loading) return <Loader full />;

  if (!stats) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <div className="text-center">
          <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-[#181817] border border-[#30302d] flex items-center justify-center">
            <Activity size={21} className="text-[#85857e]" />
          </div>

          <h2 className="text-lg font-semibold text-[#f3f1eb] mb-2">
            Dashboard Unavailable
          </h2>

          <p className="text-sm text-[#929087]">
            Unable to load dashboard information. Please refresh the page.
          </p>
        </div>
      </div>
    );
  }

  const monthlyRevenue = Array.isArray(stats.monthlyRevenue)
    ? stats.monthlyRevenue
    : [];

  const statusCounts = stats.statusCounts || {};
  const recentOrders = Array.isArray(stats.recentOrders)
    ? stats.recentOrders
    : [];

  const lowStock = products
    .filter((product) => product.stock > 0 && product.stock <= 10)
    .sort((a, b) => a.stock - b.stock)
    .slice(0, 3);

  const maxMonthly = Math.max(
    ...monthlyRevenue.map((month) => Number(month.total) || 0),
    1
  );

  const totalStatus = Object.values(statusCounts).reduce(
    (total, count) => total + (Number(count) || 0),
    0
  );

  const cards = [
    {
      icon: IndianRupee,
      label: "Total Revenue",
      value: formatPrice(stats.totalRevenue),
    },
    {
      icon: ClipboardList,
      label: "Total Orders",
      value: stats.totalOrders ?? 0,
    },
    {
      icon: Package,
      label: "Total Products",
      value: products.length,
    },
    {
      icon: Users,
      label: "Total Customers",
      value: stats.totalCustomers ?? 0,
    },
  ];

  const quickActions = [
    {
      to: "/admin/products",
      icon: Package,
      title: "Manage Products",
      desc: "Add, edit or remove products",
    },
    {
      to: "/admin/orders",
      icon: ClipboardList,
      title: "Manage Orders",
      desc: "Update order statuses",
    },
    {
      to: "/admin/users",
      icon: Users,
      title: "Manage Users",
      desc: "View and control accounts",
    },
  ];

  return (
    <div className="space-y-7">

      {/* =====================================================
          HEADER
      ===================================================== */}

      <div className="flex items-center justify-between gap-4">

        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-[#85857e] mb-2">
            Store Overview
          </p>

          <h1 className="text-2xl sm:text-3xl font-semibold text-[#f3f1eb]">
            Admin Dashboard
          </h1>

          <p className="text-sm text-[#929087] mt-1">
            Monitor your store performance and activity.
          </p>
        </div>

        <span className="hidden sm:flex items-center gap-2 text-xs font-medium px-3 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          Connected
        </span>

      </div>

      {/* =====================================================
          STAT CARDS
      ===================================================== */}

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">

        {cards.map(({ icon: Icon, label, value }) => (
          <div
            key={label}
            className="bg-[#181817] border border-[#30302d] rounded-xl p-4 sm:p-5 hover:border-[#55554e] transition duration-200"
          >

            <div className="flex items-center justify-between mb-5">

              <p className="text-xs sm:text-sm text-[#929087]">
                {label}
              </p>

              <div className="w-8 h-8 rounded-lg bg-[#222220] flex items-center justify-center">
                <Icon size={16} className="text-[#c9c5b9]" />
              </div>

            </div>

            <p className="text-xl sm:text-2xl font-semibold text-[#f3f1eb] truncate">
              {value}
            </p>

          </div>
        ))}

      </div>

      {/* =====================================================
          REVENUE AND ORDER STATUS
      ===================================================== */}

      <div className="grid lg:grid-cols-2 gap-4">

        {/* Monthly Revenue */}

        <div className="bg-[#181817] border border-[#30302d] rounded-xl p-5 sm:p-6">

          <div className="flex items-center justify-between mb-7">

            <div>
              <h2 className="text-sm font-semibold text-[#f3f1eb] flex items-center gap-2">
                <BarChart3 size={17} className="text-[#c9c5b9]" />
                Monthly Revenue
              </h2>

              <p className="text-xs text-[#85857e] mt-1">
                Revenue performance over time
              </p>
            </div>

            <span className="text-xs text-[#85857e] bg-[#222220] border border-[#30302d] px-3 py-1.5 rounded-lg">
              Last 6 months
            </span>

          </div>

          {monthlyRevenue.length === 0 ? (
            <div className="h-40 flex items-center justify-center">
              <p className="text-sm text-[#85857e]">
                No revenue data available
              </p>
            </div>
          ) : (
            <div className="flex items-end gap-3 h-44">

              {monthlyRevenue.map((month) => {
                const revenue = Number(month.total) || 0;

                const height = Math.max(
                  (revenue / maxMonthly) * 100,
                  revenue > 0 ? 4 : 0
                );

                return (
                  <div
                    key={month.month}
                    className="flex-1 flex flex-col items-center gap-3 h-full"
                  >

                    <div className="flex-1 w-full flex items-end">

                      <div
                        className="w-full rounded-t-md bg-[#e9e6dd] hover:bg-white transition-all duration-300 min-h-0"
                        style={{
                          height: `${height}%`,
                        }}
                        title={formatPrice(revenue)}
                      />

                    </div>

                    <span className="text-[10px] sm:text-[11px] text-[#85857e] whitespace-nowrap">
                      {month.month}
                    </span>

                  </div>
                );
              })}

            </div>
          )}

        </div>

        {/* Order Status */}

        <div className="bg-[#181817] border border-[#30302d] rounded-xl p-5 sm:p-6">

          <div className="mb-7">
            <h2 className="text-sm font-semibold text-[#f3f1eb] flex items-center gap-2">
              <Activity size={17} className="text-[#c9c5b9]" />
              Order Status
            </h2>

            <p className="text-xs text-[#85857e] mt-1">
              Current order distribution
            </p>
          </div>

          {totalStatus === 0 ? (
            <div className="h-32 flex items-center justify-center">
              <p className="text-sm text-[#85857e]">
                No orders available
              </p>
            </div>
          ) : (
            <div className="space-y-5">

              {Object.entries(statusCounts).map(([status, count]) => {
                const percentage = Math.round(
                  (Number(count) / totalStatus) * 100
                );

                return (
                  <div key={status}>

                    <div className="flex justify-between items-center text-xs mb-2">

                      <span className="text-[#d5d2c9]">
                        {status}
                      </span>

                      <span className="text-[#929087]">
                        {count} orders · {percentage}%
                      </span>

                    </div>

                    <div className="h-1.5 rounded-full bg-[#292925] overflow-hidden">

                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          statusColors[status] || "bg-[#a9a69a]"
                        }`}
                        style={{
                          width: `${percentage}%`,
                        }}
                      />

                    </div>

                  </div>
                );
              })}

            </div>
          )}

        </div>

      </div>

      {/* =====================================================
          RECENT ORDERS AND LOW STOCK
      ===================================================== */}

      <div className="grid lg:grid-cols-2 gap-4">

        {/* Recent Orders */}

        <div className="bg-[#181817] border border-[#30302d] rounded-xl p-5 sm:p-6">

          <div className="flex items-center justify-between mb-5">

            <div>
              <h2 className="text-sm font-semibold text-[#f3f1eb]">
                Recent Orders
              </h2>

              <p className="text-xs text-[#85857e] mt-1">
                Latest customer purchases
              </p>
            </div>

            <Link
              to="/admin/orders"
              className="text-xs font-medium text-[#c9c5b9] hover:text-white flex items-center gap-1 transition"
            >
              View all
              <ArrowRight size={13} />
            </Link>

          </div>

          {recentOrders.length === 0 ? (
            <div className="py-10 text-center">
              <ClipboardList
                size={25}
                className="mx-auto text-[#55554e] mb-3"
              />

              <p className="text-sm text-[#85857e]">
                No orders yet
              </p>
            </div>
          ) : (
            <div className="space-y-3">

              {recentOrders.map((order) => (
                <div
                  key={order._id}
                  className="flex items-center gap-3 bg-[#222220] border border-[#30302d] rounded-xl p-3 hover:border-[#55554e] transition"
                >

                  <div className="w-9 h-9 rounded-lg bg-[#30302d] flex items-center justify-center shrink-0">
                    <ClipboardList
                      size={15}
                      className="text-[#c9c5b9]"
                    />
                  </div>

                  <div className="flex-1 min-w-0">

                    <p className="text-sm font-medium text-[#f3f1eb] truncate">
                      {order.user?.name || "Guest"}
                    </p>

                    <p className="text-[11px] text-[#85857e] font-mono mt-1">
                      #{order._id?.slice(-8)}
                    </p>

                  </div>

                  <div className="text-right shrink-0">

                    <p className="text-sm font-semibold text-[#f3f1eb]">
                      {formatPrice(order.totalPrice)}
                    </p>

                    <span className="inline-block text-[10px] mt-1 px-2 py-1 rounded-md bg-[#30302d] text-[#c9c5b9]">
                      {order.status || "Pending"}
                    </span>

                  </div>

                </div>
              ))}

            </div>
          )}

        </div>

        {/* Low Stock */}

        <div className="bg-[#181817] border border-[#30302d] rounded-xl p-5 sm:p-6">

          <div className="flex items-center justify-between mb-5">

            <div>
              <h2 className="text-sm font-semibold text-[#f3f1eb] flex items-center gap-2">
                <AlertTriangle size={16} className="text-amber-400" />
                Low Stock Alert
              </h2>

              <p className="text-xs text-[#85857e] mt-1">
                Products running low on inventory
              </p>
            </div>

            <Link
              to="/admin/products"
              className="text-xs font-medium text-[#c9c5b9] hover:text-white flex items-center gap-1 transition"
            >
              Manage
              <ArrowRight size={13} />
            </Link>

          </div>

          {lowStock.length === 0 ? (
            <div className="py-10 text-center">

              <Package
                size={25}
                className="mx-auto text-[#55554e] mb-3"
              />

              <p className="text-sm text-[#85857e]">
                All products are well stocked
              </p>

            </div>
          ) : (
            <div className="space-y-3">

              {lowStock.map((product) => (
                <div
                  key={product._id}
                  className="flex items-center gap-3 bg-[#222220] border border-[#30302d] rounded-xl p-3"
                >

                  <img
                    src={
                      product.image ||
                      "https://placehold.co/100x100/222220/F5F5F0?text=Item"
                    }
                    alt={product.name}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src =
                        "https://placehold.co/100x100/222220/F5F5F0?text=Item";
                    }}
                    className="w-10 h-10 rounded-lg object-cover shrink-0"
                  />

                  <div className="flex-1 min-w-0">

                    <p className="text-sm font-medium text-[#f3f1eb] truncate">
                      {product.name}
                    </p>

                    <p className="text-xs text-[#85857e] mt-1">
                      {product.category}
                    </p>

                  </div>

                  <span className="text-[11px] font-semibold px-2.5 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400 shrink-0">
                    {product.stock} left
                  </span>

                </div>
              ))}

            </div>
          )}

        </div>

      </div>

      {/* =====================================================
          QUICK ACTIONS
      ===================================================== */}

      <div>

        <div className="flex items-center justify-between mb-4">

          <div>
            <h2 className="text-sm font-semibold text-[#f3f1eb]">
              Quick Actions
            </h2>

            <p className="text-xs text-[#85857e] mt-1">
              Manage your store
            </p>
          </div>

          <TrendingUp size={17} className="text-[#85857e]" />

        </div>

        <div className="grid sm:grid-cols-3 gap-3">

          {quickActions.map(({ to, icon: Icon, title, desc }) => (
            <Link
              key={to}
              to={to}
              className="group bg-[#181817] border border-[#30302d] rounded-xl p-4 flex items-center gap-3 hover:border-[#77776f] transition duration-200"
            >

              <div className="w-10 h-10 rounded-xl bg-[#222220] border border-[#383832] flex items-center justify-center shrink-0 group-hover:bg-[#30302d] transition">

                <Icon size={18} className="text-[#c9c5b9]" />

              </div>

              <div className="flex-1 min-w-0">

                <p className="text-sm font-semibold text-[#f3f1eb]">
                  {title}
                </p>

                <p className="text-xs text-[#85857e] mt-1">
                  {desc}
                </p>

              </div>

              <ArrowRight
                size={15}
                className="text-[#66665f] group-hover:text-[#e9e6dd] group-hover:translate-x-1 transition shrink-0"
              />

            </Link>
          ))}

        </div>

      </div>

    </div>
  );
};

export default Dashboard;