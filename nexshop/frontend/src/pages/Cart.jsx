import React from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  Trash2,
  Minus,
  Plus,
  ArrowLeft,
  ShoppingBag,
  ShieldCheck,
  Truck,
  ShoppingCart,
} from "lucide-react";

import { useCart } from "../context/CartContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";

// =====================================================
// CART COMPONENT
// =====================================================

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

  // =====================================================
  // FORMAT PRICE
  // =====================================================

  const formatPrice = (price) =>
    `₹${Number(price || 0).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  // =====================================================
  // CHECKOUT
  // =====================================================

  const handleCheckout = () => {
    if (!user) {
      navigate("/login", {
        state: {
          from: {
            pathname: "/checkout",
          },
        },
      });

      return;
    }

    navigate("/checkout");
  };

  // =====================================================
  // EMPTY CART
  // =====================================================

  if (items.length === 0) {
    return (
      <main className="min-h-screen bg-[#101010] text-[#f5f5f0] flex items-center justify-center px-4">

        <div className="max-w-md w-full text-center py-20">

          <div className="
            w-20 h-20
            bg-[#181817]
            border border-[#30302d]
            rounded-full
            flex items-center justify-center
            mx-auto mb-6
          ">
            <ShoppingBag
              size={30}
              strokeWidth={1.4}
              className="text-[#aaa69a]"
            />
          </div>

          <p className="text-[10px] tracking-[0.25em] text-[#77776f] mb-3">
            YOUR SHOPPING BAG
          </p>

          <h1 className="font-serif text-3xl sm:text-4xl text-[#f0f0eb] mb-3">
            Your Cart is Empty
          </h1>

          <p className="text-sm text-[#85857e] leading-6 mb-8">
            Looks like you haven't added anything to your cart yet.
            Discover something you'll love.
          </p>

          <Link
            to="/products"
            className="
              inline-flex items-center justify-center gap-3
              bg-[#e9e6dd]
              hover:bg-white
              text-[#171717]
              px-8 py-3.5
              text-[10px]
              font-semibold
              tracking-widest
              transition
            "
          >
            START SHOPPING
            <ArrowLeft size={14} className="rotate-180" />
          </Link>

        </div>

      </main>
    );
  }

  // =====================================================
  // MAIN CART
  // =====================================================

  return (
    <main className="min-h-screen bg-[#101010] text-[#f5f5f0]">

      {/* ============================================= */}
      {/* PAGE HEADER */}
      {/* ============================================= */}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8">

        <Link
          to="/products"
          className="
            inline-flex items-center gap-2
            text-xs text-[#929087]
            hover:text-white
            transition mb-6
          "
        >
          <ArrowLeft size={14} />
          CONTINUE SHOPPING
        </Link>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">

          <div>

            <p className="text-[10px] tracking-[0.25em] text-[#77776f] mb-2">
              YOUR SELECTION
            </p>

            <h1 className="font-serif text-3xl sm:text-4xl text-[#f0f0eb]">
              Shopping Cart
            </h1>

            <p className="text-xs text-[#85857e] mt-2">
              Review your selected products before checkout.
            </p>

          </div>

          <div className="flex items-center gap-2 text-xs text-[#929087]">

            <ShoppingBag size={16} />

            {itemCount} {itemCount === 1 ? "ITEM" : "ITEMS"}

          </div>

        </div>

      </section>

      {/* ============================================= */}
      {/* CART CONTENT */}
      {/* ============================================= */}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">

          {/* ========================================= */}
          {/* LEFT - CART ITEMS */}
          {/* ========================================= */}

          <div className="lg:col-span-2">

            {/* ITEMS HEADER */}

            <div className="
              flex items-center justify-between
              border-b border-[#30302d]
              pb-4 mb-4
            ">

              <h2 className="text-sm font-semibold text-[#e5e5df]">
                Your Items
              </h2>

              <button
                type="button"
                onClick={clearCart}
                className="
                  flex items-center gap-2
                  text-[10px]
                  tracking-wider
                  text-[#929087]
                  hover:text-[#e29b9b]
                  transition
                "
              >
                <Trash2 size={13} />
                CLEAR ALL
              </button>

            </div>

            {/* PRODUCT LIST */}

            <div className="space-y-3">

              {items.map((item) => (

                <div
                  key={item.product}
                  className="
                    bg-[#181817]
                    border border-[#30302d]
                    rounded-xl
                    p-3 sm:p-4
                    flex items-center gap-3 sm:gap-5
                    transition
                    hover:border-[#45453f]
                  "
                >

                  {/* PRODUCT IMAGE */}

                  <Link
                    to={`/products/${item.product}`}
                    className="
                      w-20 h-20 sm:w-24 sm:h-24
                      shrink-0
                      bg-[#222220]
                      rounded-lg
                      overflow-hidden
                    "
                  >

                    <img
                      src={item.image}
                      alt={item.name}
                      onError={(e) => {
                        e.currentTarget.src =
                          "https://placehold.co/300x300/222220/F5F5F0?text=NEXSHOP";
                      }}
                      className="
                        w-full h-full
                        object-cover
                        hover:scale-105
                        transition duration-500
                      "
                    />

                  </Link>

                  {/* PRODUCT DETAILS */}

                  <div className="flex-1 min-w-0">

                    <p className="
                      text-[9px]
                      uppercase
                      tracking-[0.16em]
                      text-[#77776f]
                      mb-1
                    ">
                      {item.brand || "NEXSHOP"}
                    </p>

                    <Link
                      to={`/products/${item.product}`}
                      className="
                        block
                        text-xs sm:text-sm
                        font-medium
                        text-[#e5e5df]
                        truncate
                        hover:text-white
                        transition
                      "
                    >
                      {item.name}
                    </Link>

                    <p className="text-sm font-semibold text-[#f0f0eb] mt-2">
                      {formatPrice(item.price)}
                    </p>

                    {/* MOBILE ITEM TOTAL */}

                    <p className="text-[10px] text-[#77776f] mt-1 sm:hidden">
                      Total: {formatPrice(item.price * item.qty)}
                    </p>

                  </div>

                  {/* QUANTITY CONTROLS */}

                  <div className="
                    flex items-center
                    border border-[#383834]
                    bg-[#222220]
                    rounded-lg
                    shrink-0
                  ">

                    <button
                      type="button"
                      onClick={() =>
                        updateQty(item.product, item.qty - 1)
                      }
                      disabled={item.qty <= 1}
                      aria-label="Decrease quantity"
                      className="
                        p-2
                        text-[#929087]
                        hover:text-white
                        disabled:opacity-30
                        transition
                      "
                    >
                      <Minus size={13} />
                    </button>

                    <span className="
                      w-7
                      text-center
                      text-xs
                      font-semibold
                      text-[#f0f0eb]
                    ">
                      {item.qty}
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        updateQty(item.product, item.qty + 1)
                      }
                      aria-label="Increase quantity"
                      className="
                        p-2
                        text-[#929087]
                        hover:text-white
                        transition
                      "
                    >
                      <Plus size={13} />
                    </button>

                  </div>

                  {/* ITEM TOTAL - DESKTOP */}

                  <p className="
                    w-24
                    text-right
                    text-xs
                    font-semibold
                    text-[#f0f0eb]
                    shrink-0
                    hidden sm:block
                  ">
                    {formatPrice(item.price * item.qty)}
                  </p>

                  {/* REMOVE ITEM */}

                  <button
                    type="button"
                    onClick={() => removeFromCart(item.product)}
                    aria-label={`Remove ${item.name} from cart`}
                    className="
                      p-2
                      text-[#77776f]
                      hover:text-[#e29b9b]
                      hover:bg-[#352020]
                      rounded-lg
                      transition
                      shrink-0
                    "
                  >
                    <Trash2 size={16} />
                  </button>

                </div>

              ))}

            </div>

            {/* CONTINUE SHOPPING */}

            <Link
              to="/products"
              className="
                inline-flex items-center gap-2
                text-[10px]
                tracking-widest
                text-[#929087]
                hover:text-white
                transition
                mt-6
              "
            >
              <ArrowLeft size={13} />
              CONTINUE EXPLORING
            </Link>

          </div>

          {/* ========================================= */}
          {/* RIGHT - ORDER SUMMARY */}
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

                <ShoppingCart
                  size={18}
                  className="text-[#929087]"
                />

              </div>

              {/* ITEM COUNT */}

              <div className="flex justify-between text-xs mb-5">

                <span className="text-[#929087]">
                  Subtotal ({itemCount} items)
                </span>

                <span className="text-[#e5e5df] font-medium">
                  {formatPrice(subtotal)}
                </span>

              </div>

              {/* PRICE DETAILS */}

              <div className="space-y-4 text-xs">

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
                    Tax (8%)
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

              </div>

              {/* CHECKOUT BUTTON */}

              <button
                type="button"
                onClick={handleCheckout}
                className="
                  w-full
                  mt-6
                  bg-[#e9e6dd]
                  hover:bg-white
                  text-[#171717]
                  font-semibold
                  text-[11px]
                  tracking-widest
                  py-3.5
                  rounded-lg
                  transition
                  flex items-center justify-center gap-2
                "
              >
                PROCEED TO CHECKOUT
                <ArrowLeft size={14} className="rotate-180" />
              </button>

              {/* CONTINUE SHOPPING */}

              <Link
                to="/products"
                className="
                  block
                  text-center
                  text-[10px]
                  tracking-wider
                  text-[#929087]
                  hover:text-white
                  mt-4
                  transition
                "
              >
                CONTINUE SHOPPING
              </Link>

              {/* TRUST INFORMATION */}

              <div className="border-t border-[#30302d] mt-6 pt-5 space-y-4">

                <div className="flex items-center gap-3">

                  <ShieldCheck
                    size={17}
                    className="text-[#aaa69a]"
                  />

                  <span className="text-[10px] text-[#929087]">
                    Secure shopping experience
                  </span>

                </div>

                <div className="flex items-center gap-3">

                  <Truck
                    size={17}
                    className="text-[#aaa69a]"
                  />

                  <span className="text-[10px] text-[#929087]">
                    Reliable order delivery
                  </span>

                </div>

              </div>

            </div>

            <p className="
              text-center
              text-[10px]
              text-[#77776f]
              leading-5
              mt-4
              px-3
            ">
              Thank you for shopping with NEXSHOP.
            </p>

          </aside>

        </div>

      </section>

    </main>
  );
};

export default Cart;