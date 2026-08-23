import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { CheckCircle2, Package } from "lucide-react";
import api from "../api/axios.js";
import Loader from "../components/Loader.jsx";

const OrderConfirmation = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await api.get(`/orders/${id}`);
        setOrder(data);
      } catch (err) {
        setOrder(null);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  if (loading) return <Loader full />;

  if (!order) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center">
        <p className="text-slate-400">Order not found.</p>
        <Link to="/" className="btn-primary inline-flex mt-5">
          Go Home
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
      <div className="w-16 h-16 rounded-full bg-emerald-500/15 flex items-center justify-center mx-auto mb-6">
        <CheckCircle2 size={30} className="text-emerald-400" />
      </div>
      <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">
        Order Placed Successfully!
      </h1>
      <p className="text-slate-400 mb-8">
        Thank you for shopping with NexShop. A confirmation has been recorded
        for order{" "}
        <span className="text-white font-mono">#{order._id.slice(-8)}</span>.
      </p>

      <div className="card-surface rounded-2xl p-6 text-left mb-8">
        <div className="flex items-center gap-2 mb-4">
          <Package size={16} className="text-accent-400" />
          <h2 className="font-semibold text-white">Order Summary</h2>
        </div>
        <div className="space-y-3 mb-4">
          {order.items.map((item) => (
            <div key={item.product} className="flex items-center gap-3">
              <img
                src={item.image}
                alt={item.name}
                className="w-12 h-12 rounded-lg object-cover"
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-white truncate">{item.name}</p>
                <p className="text-xs text-slate-500">Qty: {item.qty}</p>
              </div>
              <p className="text-sm font-semibold text-white">
                ${(item.price * item.qty).toFixed(2)}
              </p>
            </div>
          ))}
        </div>
        <div className="border-t border-white/10 pt-4 flex justify-between">
          <span className="font-bold text-white">Total</span>
          <span className="font-bold text-xl text-accent-400">
            ${order.totalPrice.toFixed(2)}
          </span>
        </div>
      </div>

      <div className="flex gap-3 justify-center">
        <Link to="/orders" className="btn-outline">
          View My Orders
        </Link>
        <Link to="/products" className="btn-primary">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
};

export default OrderConfirmation;
