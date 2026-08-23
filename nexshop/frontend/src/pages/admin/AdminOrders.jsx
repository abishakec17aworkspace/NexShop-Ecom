import React, { useEffect, useState } from "react";
import { Eye, Truck, X } from "lucide-react";
import api, { getApiErrorMessage } from "../../api/axios.js";
import Loader from "../../components/Loader.jsx";
import { useToast } from "../../context/ToastContext.jsx";

const statuses = ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"];

const statusColors = {
  Pending: "bg-amber-500/20 text-amber-400",
  Processing: "bg-blue-500/20 text-blue-400",
  Shipped: "bg-indigo-500/20 text-indigo-400",
  Delivered: "bg-emerald-500/20 text-emerald-400",
  Cancelled: "bg-rose-500/20 text-rose-400",
};

const AdminOrders = () => {
  const { showToast } = useToast();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState("All");
  const [viewOrder, setViewOrder] = useState(null);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/orders", {
        params: { status: filterStatus !== "All" ? filterStatus : undefined },
      });
      setOrders(data);
    } catch (err) {
      showToast(getApiErrorMessage(err), "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterStatus]);

  const handleStatusChange = async (id, status) => {
    try {
      await api.put(`/orders/${id}/status`, { status });
      setOrders((prev) =>
        prev.map((o) => (o._id === id ? { ...o, status } : o))
      );
      showToast("Order status updated", "success");
    } catch (err) {
      showToast(getApiErrorMessage(err), "error");
    }
  };

  if (loading) return <Loader full />;

  return (
    <div>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-white">
            Order{" "}
            <span className="font-script text-gold-400 text-3xl">
              management
            </span>
          </h1>
          <p className="text-sm text-slate-400">{orders.length} total orders</p>
        </div>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="input-field w-auto"
        >
          <option value="All">All statuses</option>
          {statuses.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {orders.length === 0 ? (
        <div className="card-surface rounded-2xl py-20 text-center text-slate-400">
          No orders found
        </div>
      ) : (
        <div className="card-surface rounded-2xl overflow-hidden overflow-x-auto">
          <table className="w-full text-sm min-w-[750px]">
            <thead>
              <tr className="border-b border-white/10 text-left text-xs uppercase tracking-wide text-slate-500">
                <th className="px-5 py-3 font-medium">Order</th>
                <th className="px-5 py-3 font-medium">Customer</th>
                <th className="px-5 py-3 font-medium">Total</th>
                <th className="px-5 py-3 font-medium">Payment</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr
                  key={order._id}
                  className="border-b border-white/5 last:border-0 hover:bg-white/[0.02]"
                >
                  <td className="px-5 py-3">
                    <p className="font-mono text-xs text-slate-300">
                      {order._id.slice(-14)}...
                    </p>
                    <p className="text-xs text-slate-500">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </td>
                  <td className="px-5 py-3">
                    <p className="font-medium text-white">
                      {order.user?.name || "Guest"}
                    </p>
                    <p className="text-xs text-slate-500">
                      {order.user?.email}
                    </p>
                  </td>
                  <td className="px-5 py-3 font-bold text-white">
                    ${order.totalPrice.toFixed(2)}
                  </td>
                  <td className="px-5 py-3">
                    <span className="text-xs font-medium px-2.5 py-1 rounded-md bg-white/10 text-slate-300">
                      {order.paymentMethod}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <select
                      value={order.status}
                      onChange={(e) =>
                        handleStatusChange(order._id, e.target.value)
                      }
                      className={`text-xs font-semibold rounded-full px-3 py-1.5 border-0 outline-none cursor-pointer ${statusColors[order.status]}`}
                    >
                      {statuses.map((s) => (
                        <option key={s} value={s} className="bg-ink-900 text-white">
                          {s}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-5 py-3 text-right">
                    <button
                      onClick={() => setViewOrder(order)}
                      className="p-1.5 text-slate-400 hover:text-accent-400"
                    >
                      <Eye size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {viewOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="card-surface rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto bg-ink-900">
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 sticky top-0 bg-ink-900">
              <h2 className="font-bold text-white flex items-center gap-2">
                <Truck size={16} className="text-accent-400" /> Order Details
              </h2>
              <button
                onClick={() => setViewOrder(null)}
                className="text-slate-400 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>
            <div className="p-6 space-y-5">
              <div>
                <p className="text-xs text-slate-500 mb-1">Order ID</p>
                <p className="font-mono text-sm text-white">{viewOrder._id}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-slate-500 mb-1">Customer</p>
                  <p className="text-sm text-white">{viewOrder.user?.name}</p>
                  <p className="text-xs text-slate-500">{viewOrder.user?.email}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-1">Status</p>
                  <span
                    className={`text-xs font-semibold px-2.5 py-1 rounded-full ${statusColors[viewOrder.status]}`}
                  >
                    {viewOrder.status}
                  </span>
                </div>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1.5">
                  Shipping Address
                </p>
                <p className="text-sm text-slate-300">
                  {viewOrder.shippingAddress.fullName},{" "}
                  {viewOrder.shippingAddress.street},{" "}
                  {viewOrder.shippingAddress.city},{" "}
                  {viewOrder.shippingAddress.state}{" "}
                  {viewOrder.shippingAddress.zip},{" "}
                  {viewOrder.shippingAddress.country}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-2">Items</p>
                <div className="space-y-2">
                  {viewOrder.items.map((item) => (
                    <div key={item.product} className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-10 h-10 rounded-lg object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-white truncate">
                          {item.name}
                        </p>
                        <p className="text-xs text-slate-500">
                          Qty: {item.qty}
                        </p>
                      </div>
                      <p className="text-sm font-semibold text-white">
                        ${(item.price * item.qty).toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="border-t border-white/10 pt-4 flex justify-between">
                <span className="font-bold text-white">Total</span>
                <span className="font-bold text-xl text-accent-400">
                  ${viewOrder.totalPrice.toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminOrders;
