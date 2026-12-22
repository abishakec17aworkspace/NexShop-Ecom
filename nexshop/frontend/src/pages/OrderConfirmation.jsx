import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  CheckCircle2,
  Package,
  ShoppingBag,
  ArrowRight,
  ClipboardCheck,
} from "lucide-react";

import api from "../api/axios.js";
import Loader from "../components/Loader.jsx";

const OrderConfirmation = () => {
  const { id } = useParams();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadOrder = async () => {
      try {
        const { data } = await api.get(`/orders/${id}`);
        setOrder(data);
      } catch (err) {
        setOrder(null);
      } finally {
        setLoading(false);
      }
    };

    loadOrder();
  }, [id]);

  const formatPrice = (price) =>
    `₹${Number(price || 0).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  if (loading) return <Loader full />;

  if (!order) {
    return (
      <div className="min-h-[70vh] bg-[#101010] flex items-center justify-center px-4 py-16">
        <div className="text-center max-w-md">

          <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-[#181817] border border-[#30302d] flex items-center justify-center">
            <Package size={27} className="text-[#85857e]" />
          </div>

          <h1 className="text-xl font-semibold text-[#f3f1eb] mb-2">
            Order Not Found
          </h1>

          <p className="text-sm text-[#929087] mb-6">
            We couldn't find the order you're looking for. Please check your
            order ID or visit your orders page.
          </p>

          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 bg-[#e9e6dd] hover:bg-white text-[#101010] font-semibold text-sm px-6 py-3 rounded-xl transition"
          >
            Go Home
            <ArrowRight size={16} />
          </Link>

        </div>
      </div>
    );
  }

  const orderId = order._id?.slice(-8)?.toUpperCase() || "N/A";
  const items = Array.isArray(order.items) ? order.items : [];

  return (
    <div className="min-h-screen bg-[#101010] px-4 py-12 sm:py-16">

      <div className="max-w-2xl mx-auto">

        {/* Success Header */}
        <div className="text-center mb-9">

          <div className="relative w-20 h-20 mx-auto mb-6">

            <div className="absolute inset-0 rounded-full bg-emerald-500/10 animate-pulse" />

            <div className="relative w-full h-full rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
              <CheckCircle2
                size={38}
                className="text-emerald-400"
                strokeWidth={1.7}
              />
            </div>

          </div>

          <p className="text-xs uppercase tracking-[0.2em] text-emerald-400 font-semibold mb-3">
            Order Confirmed
          </p>

          <h1 className="text-2xl sm:text-3xl font-semibold text-[#f3f1eb] mb-3">
            Order Placed Successfully!
          </h1>

          <p className="text-sm text-[#929087] leading-relaxed max-w-md mx-auto">
            Thank you for shopping with NEXSHOP. Your order has been
            successfully recorded.
          </p>

          {/* Order ID */}
          <div className="inline-flex items-center gap-2 mt-5 bg-[#181817] border border-[#30302d] rounded-full px-4 py-2">

            <ClipboardCheck size={15} className="text-[#a9a69a]" />

            <span className="text-xs text-[#929087]">
              Order ID:
            </span>

            <span className="text-xs font-mono font-semibold text-[#e9e6dd]">
              #{orderId}
            </span>

          </div>

        </div>

        {/* Order Summary */}
        <div className="bg-[#181817] border border-[#30302d] rounded-2xl p-5 sm:p-7 mb-6">

          {/* Card Header */}
          <div className="flex items-center justify-between gap-3 pb-5 border-b border-[#30302d]">

            <div className="flex items-center gap-3">

              <div className="w-10 h-10 rounded-xl bg-[#222220] flex items-center justify-center">
                <Package size={19} className="text-[#e9e6dd]" />
              </div>

              <div>
                <h2 className="text-base font-semibold text-[#f3f1eb]">
                  Order Summary
                </h2>

                <p className="text-xs text-[#85857e] mt-0.5">
                  {items.length} {items.length === 1 ? "product" : "products"}
                </p>
              </div>

            </div>

            <span className="text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-full">
              Confirmed
            </span>

          </div>

          {/* Product Items */}
          <div className="py-5 space-y-4">

            {items.map((item, index) => (
              <div
                key={item.product || index}
                className="flex items-center gap-3 sm:gap-4"
              >

                <div className="w-14 h-14 shrink-0 rounded-xl bg-[#222220] border border-[#30302d] overflow-hidden">

                  <img
                    src={
                      item.image ||
                      "https://placehold.co/200x200/222220/F5F5F0?text=NEXSHOP"
                    }
                    alt={item.name || "Product"}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src =
                        "https://placehold.co/200x200/222220/F5F5F0?text=NEXSHOP";
                    }}
                  />

                </div>

                <div className="flex-1 min-w-0">

                  <p className="text-sm font-medium text-[#f3f1eb] truncate">
                    {item.name || "Product"}
                  </p>

                  <p className="text-xs text-[#85857e] mt-1">
                    Quantity: {item.qty}
                  </p>

                  <p className="text-xs text-[#929087] mt-1">
                    {formatPrice(item.price)} each
                  </p>

                </div>

                <p className="text-sm font-semibold text-[#e9e6dd] whitespace-nowrap">
                  {formatPrice(Number(item.price || 0) * Number(item.qty || 0))}
                </p>

              </div>
            ))}

          </div>

          {/* Total */}
          <div className="border-t border-[#30302d] pt-5">

            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm font-semibold text-[#f3f1eb]">
                  Total Amount
                </p>

                <p className="text-xs text-[#85857e] mt-1">
                  Payment on delivery
                </p>
              </div>

              <p className="text-xl sm:text-2xl font-bold text-[#e9e6dd]">
                {formatPrice(order.totalPrice)}
              </p>

            </div>

          </div>

        </div>

        {/* Next Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

          <Link
            to="/orders"
            className="flex items-center justify-center gap-2 bg-[#181817] border border-[#383832] hover:border-[#77776f] text-[#e9e6dd] font-medium text-sm py-3.5 rounded-xl transition"
          >
            <Package size={17} />
            View My Orders
          </Link>

          <Link
            to="/products"
            className="flex items-center justify-center gap-2 bg-[#e9e6dd] hover:bg-white text-[#101010] font-semibold text-sm py-3.5 rounded-xl transition"
          >
            <ShoppingBag size={17} />
            Continue Shopping
            <ArrowRight size={15} />
          </Link>

        </div>

        {/* Footer Note */}
        <p className="text-center text-xs text-[#66665f] mt-7">
          Thank you for choosing NEXSHOP.
        </p>

      </div>
    </div>
  );
};

export default OrderConfirmation;