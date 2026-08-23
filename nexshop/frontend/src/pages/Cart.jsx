import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Trash2, Minus, Plus, ArrowLeft, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const Cart = () => {
  const {
    items,
    updateQty,
    removeFromCart,
    clearCart,
    itemCount,
    subtotal,
    shipping,
    tax,
    total,
  } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (!user) {
      navigate("/login", { state: { from: { pathname: "/checkout" } } });
      return;
    }
    navigate("/checkout");
  };

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <div className="w-16 h-16 rounded-full bg-accent-600/15 flex items-center justify-center mx-auto mb-5">
          <ShoppingBag size={26} className="text-accent-400" />
        </div>
        <h1 className="text-2xl font-bold text-white mb-2">
          Your cart is empty
        </h1>
        <p className="text-slate-400 mb-6">
          Looks like you haven't added anything yet.
        </p>
        <Link to="/products" className="btn-primary inline-flex">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-white">
          Shopping{" "}
          <span className="font-script text-gold-400 text-3xl sm:text-4xl">
            Cart
          </span>
        </h1>
        <button
          onClick={clearCart}
          className="text-sm text-rose-400 hover:text-rose-300 flex items-center gap-1.5"
        >
          <Trash2 size={14} /> Clear All
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div
              key={item.product}
              className="card-surface rounded-xl p-4 flex gap-4 items-center"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-20 h-20 rounded-lg object-cover shrink-0"
              />
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-white text-sm truncate">
                  {item.name}
                </p>
                <p className="text-xs text-slate-500 mb-2">{item.brand}</p>
                <p className="text-accent-400 font-bold">
                  ${item.price.toFixed(2)}
                </p>
              </div>

              <div className="flex items-center border border-white/15 rounded-lg shrink-0">
                <button
                  onClick={() => updateQty(item.product, item.qty - 1)}
                  className="p-2 text-slate-300 hover:text-white"
                >
                  <Minus size={14} />
                </button>
                <span className="w-8 text-center text-sm font-semibold text-white">
                  {item.qty}
                </span>
                <button
                  onClick={() => updateQty(item.product, item.qty + 1)}
                  className="p-2 text-slate-300 hover:text-white"
                >
                  <Plus size={14} />
                </button>
              </div>

              <p className="w-20 text-right font-bold text-white shrink-0 hidden sm:block">
                ${(item.price * item.qty).toFixed(2)}
              </p>

              <button
                onClick={() => removeFromCart(item.product)}
                className="text-slate-500 hover:text-rose-400 shrink-0"
              >
                <Trash2 size={17} />
              </button>
            </div>
          ))}
        </div>

        <div className="card-surface rounded-2xl p-6 h-fit sticky top-24">
          <h2 className="font-bold text-white text-lg mb-5">Order Summary</h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between text-slate-400">
              <span>Subtotal ({itemCount} items)</span>
              <span className="text-white font-medium">
                ${subtotal.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Shipping</span>
              <span className="text-emerald-400 font-medium">
                {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
              </span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Tax (8%)</span>
              <span className="text-white font-medium">
                ${tax.toFixed(2)}
              </span>
            </div>
          </div>
          <div className="border-t border-white/10 my-4" />
          <div className="flex justify-between items-center mb-6">
            <span className="font-bold text-white">Total</span>
            <span className="font-bold text-2xl text-accent-400">
              ${total.toFixed(2)}
            </span>
          </div>
          <button onClick={handleCheckout} className="btn-primary w-full">
            Checkout <ArrowLeft size={15} className="rotate-180" />
          </button>
          <Link
            to="/products"
            className="block text-center text-sm text-slate-400 hover:text-white mt-4"
          >
            ← Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;
