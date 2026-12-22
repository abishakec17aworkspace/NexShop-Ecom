import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  CheckCircle2,
  MapPin,
  CreditCard,
  ShoppingBag,
  Truck,
  ShieldCheck,
  ArrowLeft,
  LockKeyhole,
} from "lucide-react";

import { useCart } from "../context/CartContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { useToast } from "../context/ToastContext.jsx";
import api, { getApiErrorMessage } from "../api/axios.js";

// =====================================================
// CHECKOUT COMPONENT
// =====================================================

const Checkout = () => {
  const { items, subtotal, shipping, tax, total, clearCart } = useCart();

  const { user } = useAuth();
  const { showToast } = useToast();

  const navigate = useNavigate();

  const [step, setStep] = useState(1);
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

  // =====================================================
  // EMPTY CART
  // =====================================================

  if (items.length === 0) {
    navigate("/cart");
    return null;
  }

  // =====================================================
  // FORMAT PRICE
  // =====================================================

  const formatPrice = (price) =>
    `₹${Number(price || 0).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  // =====================================================
  // ADDRESS CHANGE
  // =====================================================

  const handleChange = (e) => {
    setAddress({
      ...address,
      [e.target.name]: e.target.value,
    });
  };

  // =====================================================
  // CONTINUE TO PAYMENT
  // =====================================================

  const handleContinue = (e) => {
    e.preventDefault();

    const required = [
      "fullName",
      "street",
      "city",
      "state",
      "zip",
      "country",
    ];

    const missing = required.some((field) => !address[field]?.trim());

    if (missing) {
      setFormError("Please complete all shipping address fields.");
      return;
    }

    setFormError("");
    setStep(2);
  };

  // =====================================================
  // PLACE ORDER
  // =====================================================

  const handlePlaceOrder = async () => {
    if (placing) return;

    setPlacing(true);

    try {
      const { data } = await api.post("/orders", {
        items: items.map((item) => ({
          product: item.product,
          qty: item.qty,
        })),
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

  // =====================================================
  // INPUT COMPONENT
  // =====================================================

  const inputClass = `
    w-full
    bg-[#222220]
    border border-[#30302d]
    rounded-lg
    px-4 py-3
    text-sm text-[#f0f0eb]
    placeholder:text-[#686860]
    outline-none
    transition
    focus:border-[#aaa69a]
  `;

  const labelClass = `
    block
    text-[11px]
    font-medium
    tracking-wide
    text-[#aaa69a]
    mb-2
  `;

  // =====================================================
  // RENDER
  // =====================================================

  return (
    <main className="min-h-screen bg-[#101010] text-[#f5f5f0]">

      {/* ============================================= */}
      {/* PAGE HEADER */}
      {/* ============================================= */}

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8">

        <button
          onClick={() => navigate("/cart")}
          className="
            flex items-center gap-2
            text-xs text-[#929087]
            hover:text-white
            transition mb-6
          "
        >
          <ArrowLeft size={15} />
          BACK TO CART
        </button>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">

          <div>
            <p className="text-[10px] tracking-[0.25em] text-[#929087] mb-2">
              COMPLETE YOUR PURCHASE
            </p>

            <h1 className="font-serif text-3xl sm:text-4xl text-[#f0f0eb]">
              Checkout
            </h1>

            <p className="text-xs text-[#85857e] mt-2">
              Review your details and complete your order.
            </p>
          </div>

          <div className="flex items-center gap-2 text-[#85857e] text-xs">
            <LockKeyhole size={14} />
            Secure Checkout
          </div>

        </div>

      </section>

      {/* ============================================= */}
      {/* CHECKOUT CONTENT */}
      {/* ============================================= */}

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">

        {/* STEP INDICATOR */}

        <div className="
          bg-[#181817]
          border border-[#30302d]
          rounded-xl
          p-4 sm:p-5
          mb-7
        ">

          <div className="flex items-center max-w-md mx-auto">

            {/* SHIPPING */}

            <div className="flex items-center gap-2">

              <div className={`
                w-9 h-9 rounded-full
                flex items-center justify-center
                text-xs font-semibold
                transition
                ${
                  step >= 1
                    ? "bg-[#e9e6dd] text-[#171717]"
                    : "bg-[#292927] text-[#77776f]"
                }
              `}>
                {step > 1 ? <CheckCircle2 size={17} /> : "01"}
              </div>

              <div>
                <p className="text-xs font-semibold text-[#f0f0eb]">
                  Shipping
                </p>
                <p className="text-[10px] text-[#77776f]">
                  Address details
                </p>
              </div>

            </div>

            <div className={`
              flex-1 h-px mx-4
              ${step >= 2 ? "bg-[#e9e6dd]" : "bg-[#383834]"}
            `} />

            {/* PAYMENT */}

            <div className="flex items-center gap-2">

              <div className={`
                w-9 h-9 rounded-full
                flex items-center justify-center
                text-xs font-semibold
                transition
                ${
                  step >= 2
                    ? "bg-[#e9e6dd] text-[#171717]"
                    : "bg-[#292927] text-[#77776f]"
                }
              `}>
                02
              </div>

              <div>
                <p className={`
                  text-xs font-semibold
                  ${step >= 2 ? "text-[#f0f0eb]" : "text-[#77776f]"}
                `}>
                  Payment
                </p>

                <p className="text-[10px] text-[#77776f]">
                  Order review
                </p>
              </div>

            </div>

          </div>

        </div>

        {/* MAIN GRID */}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">

          {/* ========================================= */}
          {/* LEFT SIDE */}
          {/* ========================================= */}

          <div className="lg:col-span-2">

            {/* ===================================== */}
            {/* SHIPPING FORM */}
            {/* ===================================== */}

            {step === 1 && (

              <form
                onSubmit={handleContinue}
                className="
                  bg-[#181817]
                  border border-[#30302d]
                  rounded-xl
                  p-5 sm:p-7
                "
              >

                <div className="flex items-center gap-3 mb-7">

                  <div className="
                    w-10 h-10
                    rounded-lg
                    bg-[#242421]
                    flex items-center justify-center
                    text-[#e9e6dd]
                  ">
                    <MapPin size={19} />
                  </div>

                  <div>
                    <h2 className="text-base font-semibold text-[#f0f0eb]">
                      Shipping Information
                    </h2>

                    <p className="text-[11px] text-[#85857e] mt-1">
                      Enter your delivery address.
                    </p>
                  </div>

                </div>

                {/* FORM ERROR */}

                {formError && (
                  <div className="
                    bg-[#351e1e]
                    border border-[#754040]
                    text-[#e5a5a5]
                    text-xs
                    rounded-lg
                    px-4 py-3
                    mb-5
                  ">
                    {formError}
                  </div>
                )}

                <div className="space-y-5">

                  {/* FULL NAME */}

                  <div>
                    <label className={labelClass}>
                      FULL NAME
                    </label>

                    <input
                      type="text"
                      name="fullName"
                      value={address.fullName}
                      onChange={handleChange}
                      className={inputClass}
                      placeholder="Enter your full name"
                      autoComplete="name"
                    />
                  </div>

                  {/* STREET */}

                  <div>
                    <label className={labelClass}>
                      STREET ADDRESS
                    </label>

                    <input
                      type="text"
                      name="street"
                      value={address.street}
                      onChange={handleChange}
                      className={inputClass}
                      placeholder="House number and street name"
                      autoComplete="street-address"
                    />
                  </div>

                  {/* CITY + STATE */}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                    <div>
                      <label className={labelClass}>
                        CITY
                      </label>

                      <input
                        type="text"
                        name="city"
                        value={address.city}
                        onChange={handleChange}
                        className={inputClass}
                        placeholder="Enter city"
                        autoComplete="address-level2"
                      />
                    </div>

                    <div>
                      <label className={labelClass}>
                        STATE
                      </label>

                      <input
                        type="text"
                        name="state"
                        value={address.state}
                        onChange={handleChange}
                        className={inputClass}
                        placeholder="Enter state"
                        autoComplete="address-level1"
                      />
                    </div>

                  </div>

                  {/* ZIP + COUNTRY */}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                    <div>
                      <label className={labelClass}>
                        PIN CODE / ZIP CODE
                      </label>

                      <input
                        type="text"
                        name="zip"
                        value={address.zip}
                        onChange={handleChange}
                        className={inputClass}
                        placeholder="Enter postal code"
                        autoComplete="postal-code"
                      />
                    </div>

                    <div>
                      <label className={labelClass}>
                        COUNTRY
                      </label>

                      <input
                        type="text"
                        name="country"
                        value={address.country}
                        onChange={handleChange}
                        className={inputClass}
                        placeholder="Enter country"
                        autoComplete="country-name"
                      />
                    </div>

                  </div>

                </div>

                {/* CONTINUE */}

                <div className="border-t border-[#30302d] mt-7 pt-6">

                  <button
                    type="submit"
                    className="
                      w-full
                      bg-[#e9e6dd]
                      hover:bg-white
                      text-[#171717]
                      font-semibold
                      text-xs
                      tracking-wider
                      py-3.5
                      rounded-lg
                      transition
                      flex items-center justify-center gap-2
                    "
                  >
                    CONTINUE TO PAYMENT
                    <CheckCircle2 size={15} />
                  </button>

                </div>

              </form>

            )}

            {/* ===================================== */}
            {/* PAYMENT / ORDER REVIEW */}
            {/* ===================================== */}

            {step === 2 && (

              <div className="
                bg-[#181817]
                border border-[#30302d]
                rounded-xl
                p-5 sm:p-7
              ">

                {/* HEADER */}

                <div className="flex items-center gap-3 mb-7">

                  <div className="
                    w-10 h-10
                    rounded-lg
                    bg-[#242421]
                    flex items-center justify-center
                    text-[#e9e6dd]
                  ">
                    <CreditCard size={19} />
                  </div>

                  <div>
                    <h2 className="text-base font-semibold text-[#f0f0eb]">
                      Review Your Order
                    </h2>

                    <p className="text-[11px] text-[#85857e] mt-1">
                      Confirm your items and payment method.
                    </p>
                  </div>

                </div>

                {/* ORDER ITEMS */}

                <div>

                  <h3 className="text-[10px] tracking-[0.18em] text-[#929087] font-semibold mb-4">
                    ORDER ITEMS ({items.length})
                  </h3>

                  <div className="space-y-4">

                    {items.map((item) => (

                      <div
                        key={item.product}
                        className="
                          flex items-center gap-3 sm:gap-4
                          border-b border-[#30302d]
                          pb-4
                          last:border-0
                        "
                      >

                        <div className="
                          w-16 h-16 sm:w-20 sm:h-20
                          bg-[#222220]
                          rounded-lg
                          overflow-hidden
                          shrink-0
                        ">

                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />

                        </div>

                        <div className="flex-1 min-w-0">

                          <p className="text-xs sm:text-sm font-medium text-[#e5e5df] truncate">
                            {item.name}
                          </p>

                          <p className="text-[10px] text-[#77776f] mt-1">
                            Quantity: {item.qty}
                          </p>

                          <p className="text-[10px] text-[#929087] mt-1">
                            {formatPrice(item.price)} each
                          </p>

                        </div>

                        <p className="text-xs sm:text-sm font-semibold text-[#f0f0eb] whitespace-nowrap">
                          {formatPrice(item.price * item.qty)}
                        </p>

                      </div>

                    ))}

                  </div>

                </div>

                {/* SHIPPING ADDRESS */}

                <div className="border-t border-[#30302d] mt-6 pt-6">

                  <h3 className="text-[10px] tracking-[0.18em] text-[#929087] font-semibold mb-4">
                    DELIVERY ADDRESS
                  </h3>

                  <div className="bg-[#222220] rounded-lg p-4">

                    <div className="flex items-start gap-3">

                      <MapPin
                        size={17}
                        className="text-[#aaa69a] mt-0.5 shrink-0"
                      />

                      <div className="text-xs leading-6">

                        <p className="font-semibold text-[#f0f0eb]">
                          {address.fullName}
                        </p>

                        <p className="text-[#929087]">
                          {address.street}
                        </p>

                        <p className="text-[#929087]">
                          {address.city}, {address.state} - {address.zip}
                        </p>

                        <p className="text-[#929087]">
                          {address.country}
                        </p>

                      </div>

                    </div>

                  </div>

                </div>

                {/* PAYMENT METHOD */}

                <div className="border-t border-[#30302d] mt-6 pt-6">

                  <h3 className="text-[10px] tracking-[0.18em] text-[#929087] font-semibold mb-4">
                    PAYMENT METHOD
                  </h3>

                  <div className="
                    flex items-center gap-3
                    bg-[#222220]
                    rounded-lg
                    p-4
                    border border-[#383834]
                  ">

                    <div className="
                      w-10 h-10
                      bg-[#30302d]
                      rounded-lg
                      flex items-center justify-center
                    ">
                      <ShoppingBag size={18} className="text-[#e9e6dd]" />
                    </div>

                    <div className="flex-1">

                      <p className="text-xs font-semibold text-[#f0f0eb]">
                        Cash on Delivery
                      </p>

                      <p className="text-[10px] text-[#85857e] mt-1">
                        Pay when your order arrives.
                      </p>

                    </div>

                    <CheckCircle2 size={17} className="text-[#c5c0b3]" />

                  </div>

                </div>

                {/* ACTION BUTTONS */}

                <div className="flex flex-col-reverse sm:flex-row gap-3 border-t border-[#30302d] mt-7 pt-6">

                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    disabled={placing}
                    className="
                      flex-1
                      border border-[#45453f]
                      text-[#d4d4ce]
                      hover:bg-[#252522]
                      rounded-lg
                      py-3.5
                      text-xs font-semibold
                      transition
                      disabled:opacity-50
                    "
                  >
                    BACK TO SHIPPING
                  </button>

                  <button
                    type="button"
                    onClick={handlePlaceOrder}
                    disabled={placing}
                    className="
                      flex-1
                      bg-[#e9e6dd]
                      hover:bg-white
                      text-[#171717]
                      rounded-lg
                      py-3.5
                      text-xs font-semibold
                      tracking-wider
                      transition
                      disabled:opacity-50
                      disabled:cursor-not-allowed
                    "
                  >
                    {placing ? "PLACING ORDER..." : "PLACE ORDER"}
                  </button>

                </div>

              </div>

            )}

          </div>

          {/* ========================================= */}
          {/* RIGHT SIDE - ORDER SUMMARY */}
          {/* ========================================= */}

          <aside className="lg:sticky lg:top-24 h-fit">

            <div className="
              bg-[#181817]
              border border-[#30302d]
              rounded-xl
              p-5 sm:p-6
            ">

              {/* SUMMARY HEADER */}

              <div className="flex items-center justify-between mb-6">

                <h2 className="font-serif text-xl text-[#f0f0eb]">
                  Order Summary
                </h2>

                <ShoppingBag size={18} className="text-[#929087]" />

              </div>

              {/* ITEM COUNT */}

              <div className="flex justify-between text-xs mb-5">

                <span className="text-[#929087]">
                  Items in cart
                </span>

                <span className="text-[#e5e5df] font-medium">
                  {items.reduce((sum, item) => sum + item.qty, 0)}
                </span>

              </div>

              {/* PRICE DETAILS */}

              <div className="space-y-4 text-xs">

                <div className="flex justify-between">

                  <span className="text-[#929087]">
                    Subtotal
                  </span>

                  <span className="text-[#e5e5df] font-medium">
                    {formatPrice(subtotal)}
                  </span>

                </div>

                <div className="flex justify-between">

                  <span className="text-[#929087]">
                    Shipping
                  </span>

                  <span className={`
                    font-medium
                    ${shipping === 0 ? "text-[#b5c5a6]" : "text-[#e5e5df]"}
                  `}>
                    {shipping === 0 ? "FREE" : formatPrice(shipping)}
                  </span>

                </div>

                <div className="flex justify-between">

                  <span className="text-[#929087]">
                    Tax
                  </span>

                  <span className="text-[#e5e5df] font-medium">
                    {formatPrice(tax)}
                  </span>

                </div>

              </div>

              {/* TOTAL */}

              <div className="border-t border-[#30302d] mt-5 pt-5">

                <div className="flex justify-between items-center">

                  <span className="text-sm font-semibold text-[#f0f0eb]">
                    Total
                  </span>

                  <span className="text-xl font-semibold text-[#f0f0eb]">
                    {formatPrice(total)}
                  </span>

                </div>

                <p className="text-[10px] text-[#77776f] mt-2">
                  Inclusive of applicable charges.
                </p>

              </div>

              {/* TRUST INFORMATION */}

              <div className="border-t border-[#30302d] mt-6 pt-5 space-y-4">

                <div className="flex items-center gap-3">

                  <ShieldCheck size={17} className="text-[#aaa69a]" />

                  <span className="text-[10px] text-[#929087]">
                    Safe and secure checkout
                  </span>

                </div>

                <div className="flex items-center gap-3">

                  <Truck size={17} className="text-[#aaa69a]" />

                  <span className="text-[10px] text-[#929087]">
                    Reliable order delivery
                  </span>

                </div>

              </div>

            </div>

            {/* SUPPORT NOTE */}

            <p className="
              text-center
              text-[10px]
              text-[#77776f]
              leading-5
              mt-4
              px-3
            ">
              Need assistance with your order?
              Contact our customer support team.
            </p>

          </aside>

        </div>

      </section>

    </main>
  );
};

export default Checkout;