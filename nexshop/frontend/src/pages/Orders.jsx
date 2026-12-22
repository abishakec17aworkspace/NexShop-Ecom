import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Package,
  ArrowRight,
  ShoppingBag,
  CalendarDays,
  Clock3,
} from "lucide-react";

import api from "../api/axios.js";
import Loader from "../components/Loader.jsx";

const statusColors = {
  Pending: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  Processing: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  Shipped: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
  Delivered: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  Cancelled: "bg-rose-500/10 text-rose-400 border-rose-500/20",
};

const formatPrice = (price) => {
  return `₹${Number(price || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};

const formatDate = (date) => {
  if (!date) return "Date unavailable";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Date unavailable";
  }

  return parsedDate.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const loadOrders = async () => {
      try {
        setLoading(true);
        setError("");

        const { data } = await api.get("/orders/mine");

        if (!active) return;

        const orderList = Array.isArray(data)
          ? data
          : Array.isArray(data?.orders)
            ? data.orders
            : [];

        setOrders(orderList);
      } catch (err) {
        if (!active) return;

        setOrders([]);
        setError(
          err.response?.data?.message ||
            "Unable to load your orders. Please try again."
        );
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadOrders();

    return () => {
      active = false;
    };
  }, []);

  if (loading) return <Loader full />;

  return (
    <div className="min-h-screen bg-[#101010] px-4 py-8 text-[#f3f1eb] sm:px-6 sm:py-10 lg:px-8">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#929087]">
              Your account
            </p>

            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              My Orders
            </h1>

            <p className="mt-2 text-sm text-[#929087]">
              Track and manage your recent purchases.
            </p>
          </div>

          <Link
            to="/products"
            className="inline-flex w-fit items-center gap-2 rounded-lg border border-[#30302d] px-4 py-2.5 text-sm font-semibold text-[#e5e5df] transition hover:border-[#77776f] hover:bg-[#181817]"
          >
            <ShoppingBag size={16} />
            Continue Shopping
          </Link>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-5 rounded-xl border border-rose-500/20 bg-rose-500/5 px-4 py-3 text-sm text-rose-400">
            {error}
          </div>
        )}

        {/* Empty State */}
        {orders.length === 0 ? (
          <div className="rounded-2xl border border-[#30302d] bg-[#181817] px-5 py-16 text-center">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#30302d] bg-[#222220]">
              <Package size={28} className="text-[#929087]" />
            </div>

            <h2 className="mb-2 text-lg font-semibold text-[#f3f1eb]">
              No orders yet
            </h2>

            <p className="mx-auto mb-6 max-w-sm text-sm leading-6 text-[#929087]">
              Your orders will appear here once you complete your first
              purchase.
            </p>

            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-lg bg-[#e9e6dd] px-5 py-3 text-sm font-bold text-[#101010] transition hover:bg-white"
            >
              Start Shopping
              <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => {
              const items = Array.isArray(order.items) ? order.items : [];

              const status = order.status || "Pending";

              return (
                <div
                  key={order._id}
                  className="group rounded-xl border border-[#30302d] bg-[#181817] p-4 transition duration-200 hover:border-[#55554f] sm:p-5"
                >
                  {/* Order Header */}
                  <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="font-mono text-xs text-[#929087]">
                        ORDER #{order._id?.slice(-10)?.toUpperCase() || "N/A"}
                      </p>

                      <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-[#85857e]">
                        <span className="inline-flex items-center gap-1.5">
                          <CalendarDays size={13} />
                          {formatDate(order.createdAt)}
                        </span>

                        <span className="inline-flex items-center gap-1.5">
                          <Clock3 size={13} />
                          {status}
                        </span>
                      </div>
                    </div>

                    <span
                      className={`rounded-full border px-3 py-1.5 text-[11px] font-semibold ${
                        statusColors[status] ||
                        "border-[#30302d] bg-[#222220] text-[#aaa69a]"
                      }`}
                    >
                      {status}
                    </span>
                  </div>

                  {/* Product Images */}
                  <div className="mb-4 flex items-center">
                    {items.slice(0, 5).map((item, idx) => (
                      <div
                        key={item._id || item.product?._id || idx}
                        className={`relative h-12 w-12 overflow-hidden rounded-lg border-2 border-[#181817] bg-[#222220] ${
                          idx > 0 ? "-ml-3" : ""
                        }`}
                      >
                        <img
                          src={
                            item.image ||
                            item.product?.image ||
                            "https://placehold.co/100x100/222220/F5F5F0?text=Item"
                          }
                          alt={item.name || item.product?.name || "Product"}
                          className="h-full w-full object-cover"
                          onError={(e) => {
                            e.currentTarget.src =
                              "https://placehold.co/100x100/222220/F5F5F0?text=Item";
                          }}
                        />
                      </div>
                    ))}

                    {items.length > 5 && (
                      <div className="-ml-3 flex h-12 w-12 items-center justify-center rounded-lg border-2 border-[#181817] bg-[#222220] text-xs font-semibold text-[#aaa69a]">
                        +{items.length - 5}
                      </div>
                    )}
                  </div>

                  {/* Order Footer */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#30302d] pt-4">
                    <div>
                      <p className="text-xs text-[#929087]">
                        {items.length} product{items.length !== 1 ? "s" : ""}
                      </p>

                      <p className="mt-1 text-lg font-bold text-[#f3f1eb]">
                        {formatPrice(order.totalPrice)}
                      </p>
                    </div>

                    <Link
                      to={`/order-confirmation/${order._id}`}
                      className="inline-flex items-center gap-2 rounded-lg border border-[#30302d] px-4 py-2.5 text-xs font-semibold text-[#e5e5df] transition hover:border-[#77776f] hover:bg-[#222220]"
                    >
                      View Order
                      <ArrowRight
                        size={14}
                        className="transition-transform group-hover:translate-x-0.5"
                      />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;