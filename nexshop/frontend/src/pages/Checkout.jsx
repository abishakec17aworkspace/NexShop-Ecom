import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import { useCart } from "../context/CartContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { useToast } from "../context/ToastContext.jsx";
import api, { getApiErrorMessage } from "../api/axios.js";

const Checkout = () => {
  const { items, subtotal, shipping, tax, total, clearCart } = useCart();
  const { user } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [step, setStep] = useState(1); // 1 = address, 2 = payment
  const [placing, setPlacing] = useState(false);
  const [formError, setFormError] = useState("");
  const [address, setAddress] = useState({
    fullName: user?.name || "",
    street: user?.address?.street || "",
    city: user?.address?.city || "",
    state: user?.address?.state || "",
    zip: user?.address?.zip || "",
    country: user?.address?.country || "",
  });

  if (items.length === 0) {
    navigate("/cart");
    return null;
  }

  const handleChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const handleContinue = (e) => {
    e.preventDefault();
    const required = ["fullName", "street", "city", "state", "zip", "country"];
    const missing = required.some((f) => !address[f]?.trim());
    if (missing) {
      setFormError("Please fill in all address fields");
      return;
    }
    setFormError("");
    setStep(2);
  };

  const handlePlaceOrder = async () => {
    setPlacing(true);
    try {
      const { data } = await api.post("/orders", {
        items: items.map((i) => ({ product: i.product, qty: i.qty })),
        shippingAddress: address,
        paymentMethod: "COD",
      });
      clearCart();
      showToast("Order placed successfully!", "success");
      navigate(`/order-confirmation/${data._id}`);
    } catch (err) {
      showToast(getApiErrorMessage(err), "error");
    } finally {
      setPlacing(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">
        Checkout
      </h1>

      {/* Step indicator */}
      <div className="flex items-center gap-3 mb-8">
        {[
          [1, "Shipping"],
          [2, "Payment"],
        ].map(([n, label], idx) => (
          <React.Fragment key={n}>
            {idx > 0 && (
              <div
                className={`h-px w-10 ${
                  step >= n ? "bg-accent-500" : "bg-white/15"
                }`}
              />
            )}
            <div className="flex items-center gap-2">
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                  step >= n
                    ? "bg-accent-600 text-white"
                    : "bg-white/10 text-slate-400"
                }`}
              >
                {step > n ? <CheckCircle2 size={15} /> : n}
              </div>
              <span
                className={`text-sm font-medium ${
                  step >= n ? "text-white" : "text-slate-500"
                }`}
              >
                {label}
              </span>
            </div>
          </React.Fragment>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {step === 1 && (
            <form onSubmit={handleContinue} className="card-surface rounded-2xl p-6 space-y-5">
              {formError && (
                <div className="bg-rose-500/15 border border-rose-500/30 text-rose-300 text-sm rounded-lg px-4 py-3">
                  {formError}
                </div>
              )}
              <div>
                <label className="label-field">Full Name</label>
                <input
                  name="fullName"
                  value={address.fullName}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="Admin User"
                />
              </div>
              <div>
                <label className="label-field">Street Address</label>
                <input
                  name="street"
                  value={address.street}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="123 Main St"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label-field">City</label>
                  <input
                    name="city"
                    value={address.city}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="New York"
                  />
                </div>
                <div>
                  <label className="label-field">State</label>
                  <input
                    name="state"
                    value={address.state}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="NY"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label-field">ZIP Code</label>
                  <input
                    name="zip"
                    value={address.zip}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="10001"
                  />
                </div>
                <div>
                  <label className="label-field">Country</label>
                  <input
                    name="country"
                    value={address.country}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="US"
                  />
                </div>
              </div>
              <button type="submit" className="btn-primary w-full">
                Continue to Payment
              </button>
            </form>
          )}

          {step === 2 && (
            <div className="card-surface rounded-2xl p-6 space-y-6">
              <div>
                <h3 className="font-semibold text-white mb-3">Order Items</h3>
                <div className="space-y-3">
                  {items.map((item) => (
                    <div
                      key={item.product}
                      className="flex items-center gap-3"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-12 rounded-lg object-cover"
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

              <div className="border-t border-white/10 pt-4">
                <p className="text-sm text-slate-400">
                  Shipping to:{" "}
                  <span className="text-white font-medium">
                    {address.fullName} — {address.city}, {address.state}
                  </span>
                </p>
                <p className="text-sm text-slate-400 mt-1">
                  Payment:{" "}
                  <span className="text-white font-medium">
                    Cash on Delivery (COD)
                  </span>
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setStep(1)}
                  className="btn-outline flex-1"
                  disabled={placing}
                >
                  Back
                </button>
                <button
                  onClick={handlePlaceOrder}
                  disabled={placing}
                  className="btn-primary flex-1"
                >
                  {placing ? "Placing Order..." : "Place Order 🎉"}
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="card-surface rounded-2xl p-6 h-fit">
          <h2 className="font-bold text-white text-lg mb-5">Summary</h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between text-slate-400">
              <span>Subtotal</span>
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
              <span>Tax</span>
              <span className="text-white font-medium">
                ${tax.toFixed(2)}
              </span>
            </div>
          </div>
          <div className="border-t border-white/10 my-4" />
          <div className="flex justify-between items-center">
            <span className="font-bold text-white">Total</span>
            <span className="font-bold text-2xl text-accent-400">
              ${total.toFixed(2)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
