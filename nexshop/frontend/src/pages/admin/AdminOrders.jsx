import React, { useEffect, useState } from "react";
import { Eye, Truck, X, Package, RefreshCw } from "lucide-react";

import api, { getApiErrorMessage } from "../../api/axios.js";
import Loader from "../../components/Loader.jsx";
import { useToast } from "../../context/ToastContext.jsx";

const statuses = [
  "Pending",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
];

const statusColors = {
  Pending: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  Processing: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  Shipped: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
  Delivered: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  Cancelled: "bg-rose-500/10 text-rose-400 border-rose-500/20",
};

const formatPrice = (price) =>
  `₹${Number(price || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const AdminOrders = () => {
  const { showToast } = useToast();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [filterStatus, setFilterStatus] = useState("All");
  const [viewOrder, setViewOrder] = useState(null);
  const [updatingOrderId, setUpdatingOrderId] = useState(null);

  const fetchOrders = async (isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    try {
      const { data } = await api.get("/orders", {
        params: {
          status: filterStatus !== "All" ? filterStatus : undefined,
        },
      });

      const fetchedOrders = Array.isArray(data)
        ? data
        : data?.orders || [];

      setOrders(fetchedOrders);

      // Keep the open modal synchronized with refreshed order data.
      setViewOrder((current) => {
        if (!current) return null;

        return (
          fetchedOrders.find((order) => order._id === current._id) || current
        );
      });
    } catch (err) {
      showToast(getApiErrorMessage(err), "error");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchOrders();

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterStatus]);

  const handleStatusChange = async (id, status) => {
    const previousOrders = orders;

    setUpdatingOrderId(id);

    // Optimistic update.
    setOrders((prev) =>
      prev.map((order) =>
        order._id === id ? { ...order, status } : order
      )
    );

    setViewOrder((current) =>
      current?._id === id ? { ...current, status } : current
    );

    try {
      await api.put(`/orders/${id}/status`, { status });

      showToast("Order status updated successfully", "success");
    } catch (err) {
      setOrders(previousOrders);

      setViewOrder((current) => {
        if (!current || current._id !== id) return current;

        const previousOrder = previousOrders.find(
          (order) => order._id === id
        );

        return previousOrder || current;
      });

      showToast(getApiErrorMessage(err), "error");
    } finally {
      setUpdatingOrderId(null);
    }
  };

  if (loading) return <Loader full />;

  return (
    <div className="space-y-6 text-[#f3f1eb]">
      {/* PAGE HEADER */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Package size={18} className="text-[#e9e6dd]" />
            <h1 className="text-xl sm:text-2xl font-semibold tracking-tight">
              Order Management
            </h1>
          </div>

          <p className="text-xs sm:text-sm text-[#929087]">
            Manage customer orders and track their delivery status.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => fetchOrders(true)}
            disabled={refreshing}
            className="h-10 w-10 flex items-center justify-center rounded-xl border border-[#30302d] bg-[#181817] text-[#aaa69a] hover:text-white hover:border-[#77776f] transition disabled:opacity-50"
            title="Refresh orders"
          >
            <RefreshCw
              size={15}
              className={refreshing ? "animate-spin" : ""}
            />
          </button>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="h-10 rounded-xl border border-[#30302d] bg-[#181817] px-3 text-sm text-[#e5e5df] outline-none focus:border-[#77776f]"
          >
            <option value="All">All statuses</option>

            {statuses.map((status) => (
              <option
                key={status}
                value={status}
                className="bg-[#181817] text-white"
              >
                {status}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* ORDER COUNT */}
      <div className="flex items-center justify-between rounded-xl border border-[#30302d] bg-[#181817] px-4 py-3">
        <div>
          <p className="text-xs text-[#929087]">Orders displayed</p>
          <p className="text-lg font-semibold text-[#f3f1eb]">
            {orders.length}
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-[#aaa69a]">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          Order records
        </div>
      </div>

      {/* ORDERS TABLE */}
      {orders.length === 0 ? (
        <div className="rounded-2xl border border-[#30302d] bg-[#181817] py-20 text-center">
          <Package size={30} className="mx-auto mb-3 text-[#77776f]" />

          <p className="text-sm font-medium text-[#e5e5df]">
            No orders found
          </p>

          <p className="text-xs text-[#85857e] mt-1">
            Orders matching this filter will appear here.
          </p>
        </div>
      ) : (
        <div className="rounded-2xl border border-[#30302d] bg-[#181817] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] text-sm">
              <thead>
                <tr className="border-b border-[#30302d] bg-[#1c1c1a] text-left text-[10px] uppercase tracking-wider text-[#85857e]">
                  <th className="px-5 py-4 font-medium">Order</th>
                  <th className="px-5 py-4 font-medium">Customer</th>
                  <th className="px-5 py-4 font-medium">Total</th>
                  <th className="px-5 py-4 font-medium">Payment</th>
                  <th className="px-5 py-4 font-medium">Status</th>
                  <th className="px-5 py-4 font-medium text-right">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>
                {orders.map((order) => (
                  <tr
                    key={order._id}
                    className="border-b border-[#30302d]/70 last:border-0 hover:bg-white/[0.02] transition"
                  >
                    <td className="px-5 py-4">
                      <p className="font-mono text-xs text-[#e5e5df]">
                        #{order._id?.slice(-10)?.toUpperCase()}
                      </p>

                      <p className="text-[11px] text-[#85857e] mt-1">
                        {order.createdAt
                          ? new Date(order.createdAt).toLocaleDateString(
                              "en-IN",
                              {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                              }
                            )
                          : "Date unavailable"}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <p className="font-medium text-[#f3f1eb]">
                        {order.user?.name || "Guest"}
                      </p>

                      <p className="text-xs text-[#85857e] mt-1">
                        {order.user?.email || "No email available"}
                      </p>
                    </td>

                    <td className="px-5 py-4 font-semibold text-[#f3f1eb]">
                      {formatPrice(order.totalPrice)}
                    </td>

                    <td className="px-5 py-4">
                      <span className="inline-flex rounded-lg border border-[#30302d] bg-[#222220] px-2.5 py-1 text-[11px] font-medium text-[#c4c1b8]">
                        {order.paymentMethod || "N/A"}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <select
                        value={order.status || "Pending"}
                        disabled={updatingOrderId === order._id}
                        onChange={(e) =>
                          handleStatusChange(order._id, e.target.value)
                        }
                        className={`max-w-[140px] rounded-full border px-3 py-1.5 text-[11px] font-semibold outline-none cursor-pointer disabled:opacity-50 ${
                          statusColors[order.status] ||
                          "bg-[#222220] text-[#c4c1b8] border-[#30302d]"
                        }`}
                      >
                        {statuses.map((status) => (
                          <option
                            key={status}
                            value={status}
                            className="bg-[#181817] text-white"
                          >
                            {status}
                          </option>
                        ))}
                      </select>
                    </td>

                    <td className="px-5 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => setViewOrder(order)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#30302d] bg-[#222220] text-[#aaa69a] hover:text-white hover:border-[#77776f] transition"
                        title="View order details"
                      >
                        <Eye size={15} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="border-t border-[#30302d] px-5 py-3">
            <p className="text-[11px] text-[#85857e]">
              Showing {orders.length} order{orders.length !== 1 ? "s" : ""}
            </p>
          </div>
        </div>
      )}

      {/* ORDER DETAILS MODAL */}
      {viewOrder && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-3 sm:p-5"
          onClick={() => setViewOrder(null)}
        >
          <div
            className="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[#30302d] bg-[#181817] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* MODAL HEADER */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#30302d] bg-[#181817]/95 backdrop-blur-md px-5 sm:px-6 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#222220] text-[#e9e6dd]">
                  <Truck size={17} />
                </div>

                <div>
                  <h2 className="text-sm font-semibold text-[#f3f1eb]">
                    Order Details
                  </h2>

                  <p className="text-[11px] text-[#85857e]">
                    #{viewOrder._id?.slice(-10)?.toUpperCase()}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setViewOrder(null)}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-[#929087] hover:bg-[#222220] hover:text-white transition"
                title="Close"
              >
                <X size={17} />
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-6">
              {/* ORDER ID */}
              <div>
                <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#85857e]">
                  Order ID
                </p>

                <p className="break-all font-mono text-xs text-[#e5e5df]">
                  {viewOrder._id}
                </p>
              </div>

              {/* CUSTOMER AND STATUS */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#85857e]">
                    Customer
                  </p>

                  <p className="text-sm font-medium text-[#f3f1eb]">
                    {viewOrder.user?.name || "Guest"}
                  </p>

                  <p className="mt-1 break-all text-xs text-[#929087]">
                    {viewOrder.user?.email || "No email available"}
                  </p>
                </div>

                <div>
                  <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#85857e]">
                    Status
                  </p>

                  <span
                    className={`inline-flex rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
                      statusColors[viewOrder.status] ||
                      "bg-[#222220] text-[#c4c1b8] border-[#30302d]"
                    }`}
                  >
                    {viewOrder.status || "Pending"}
                  </span>
                </div>
              </div>

              {/* SHIPPING ADDRESS */}
              <div className="rounded-xl border border-[#30302d] bg-[#222220]/50 p-4">
                <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-[#85857e]">
                  Shipping Address
                </p>

                <p className="text-sm leading-6 text-[#d2d0c8]">
                  {[
                    viewOrder.shippingAddress?.fullName,
                    viewOrder.shippingAddress?.street,
                    viewOrder.shippingAddress?.city,
                    viewOrder.shippingAddress?.state,
                    viewOrder.shippingAddress?.zip,
                    viewOrder.shippingAddress?.country,
                  ]
                    .filter(Boolean)
                    .join(", ") || "Shipping address unavailable"}
                </p>
              </div>

              {/* ORDER ITEMS */}
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#85857e]">
                    Order Items
                  </p>

                  <span className="text-[11px] text-[#929087]">
                    {viewOrder.items?.length || 0} item
                    {viewOrder.items?.length !== 1 ? "s" : ""}
                  </span>
                </div>

                <div className="space-y-3">
                  {viewOrder.items?.map((item, index) => (
                    <div
                      key={item.product || item._id || index}
                      className="flex items-center gap-3 rounded-xl border border-[#30302d] bg-[#222220]/40 p-3"
                    >
                      <img
                        src={
                          item.image ||
                          "https://placehold.co/100x100/222220/F5F5F0?text=NEXSHOP"
                        }
                        alt={item.name || "Product"}
                        className="h-12 w-12 rounded-lg border border-[#30302d] bg-[#222220] object-cover"
                      />

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-[#f3f1eb]">
                          {item.name || "Product"}
                        </p>

                        <p className="mt-1 text-xs text-[#85857e]">
                          Qty: {item.qty || 0} × {formatPrice(item.price)}
                        </p>
                      </div>

                      <p className="whitespace-nowrap text-sm font-semibold text-[#e5e5df]">
                        {formatPrice(
                          Number(item.price || 0) * Number(item.qty || 0)
                        )}
                      </p>
                    </div>
                  ))}

                  {!viewOrder.items?.length && (
                    <p className="py-4 text-center text-xs text-[#85857e]">
                      No order items available.
                    </p>
                  )}
                </div>
              </div>

              {/* PAYMENT INFORMATION */}
              <div className="rounded-xl border border-[#30302d] bg-[#222220]/50 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#929087]">
                    Payment Method
                  </span>

                  <span className="text-xs font-medium text-[#e5e5df]">
                    {viewOrder.paymentMethod || "N/A"}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#929087]">
                    Order Date
                  </span>

                  <span className="text-xs text-[#e5e5df]">
                    {viewOrder.createdAt
                      ? new Date(viewOrder.createdAt).toLocaleDateString(
                          "en-IN",
                          {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          }
                        )
                      : "N/A"}
                  </span>
                </div>

                <div className="border-t border-[#30302d] pt-3 flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#f3f1eb]">
                    Total Amount
                  </span>

                  <span className="text-xl font-bold text-[#e9e6dd]">
                    {formatPrice(viewOrder.totalPrice)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminOrders;