import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Package } from "lucide-react";
import api from "../api/axios.js";
import Loader from "../components/Loader.jsx";

const statusColors = {
  Pending: "bg-amber-500/20 text-amber-400",
  Processing: "bg-blue-500/20 text-blue-400",
  Shipped: "bg-indigo-500/20 text-indigo-400",
  Delivered: "bg-emerald-500/20 text-emerald-400",
  Cancelled: "bg-rose-500/20 text-rose-400",
};

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await api.get("/orders/mine");
        setOrders(data);
      } catch (err) {
        setOrders([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <Loader full />;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-2xl sm:text-3xl font-bold text-white mb-8">
        My Orders
      </h1>

      {orders.length === 0 ? (
        <div className="text-center py-20">
          <Package size={32} className="text-slate-600 mx-auto mb-4" />
          <p className="text-slate-400 mb-5">You haven't placed any orders yet.</p>
          <Link to="/products" className="btn-primary inline-flex">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order._id} className="card-surface rounded-xl p-5">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <p className="text-sm font-mono text-slate-400">
                    #{order._id.slice(-10)}
                  </p>
                  <p className="text-xs text-slate-500">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <span
                  className={`text-xs font-semibold px-3 py-1.5 rounded-full ${statusColors[order.status]}`}
                >
                  {order.status}
                </span>
              </div>

              <div className="flex -space-x-3 mb-4">
                {order.items.slice(0, 5).map((item, idx) => (
                  <img
                    key={idx}
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-12 rounded-lg object-cover border-2 border-ink-900"
                  />
                ))}
                {order.items.length > 5 && (
                  <div className="w-12 h-12 rounded-lg bg-ink-900 border-2 border-ink-900 flex items-center justify-center text-xs text-slate-400 font-semibold">
                    +{order.items.length - 5}
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-400">
                  {order.items.length} item{order.items.length > 1 ? "s" : ""}
                </p>
                <p className="font-bold text-white text-lg">
                  ${order.totalPrice.toFixed(2)}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
