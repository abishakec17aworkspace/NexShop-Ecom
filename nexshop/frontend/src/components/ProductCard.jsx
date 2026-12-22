import React from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, Zap } from "lucide-react";

import StarRating from "./StarRating.jsx";
import { useCart } from "../context/CartContext.jsx";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const discount =
    product.originalPrice > product.price
      ? Math.round(
          ((product.originalPrice - product.price) /
            product.originalPrice) *
            100
        )
      : 0;

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (product.stock > 0) {
      addToCart(product, 1);
    }
  };

  const handleImageError = (e) => {
    e.currentTarget.src =
      "https://placehold.co/600x600/222220/F5F5F0?text=NEXSHOP";
  };

  return (
    <Link
      to={`/products/${product._id}`}
      className="
        group relative flex flex-col min-w-0
        overflow-hidden rounded-xl
        bg-[#181817]
        border border-[#30302d]
        hover:border-[#77776f]
        transition-all duration-300
      "
    >
      {/* ===================================== */}
      {/* PRODUCT IMAGE */}
      {/* ===================================== */}

      <div className="relative aspect-square overflow-hidden bg-[#222220]">

        <img
          src={product.image}
          alt={product.name}
          onError={handleImageError}
          loading="lazy"
          className="
            h-full w-full object-cover
            transition-transform duration-700
            group-hover:scale-105
          "
        />

        {/* IMAGE OVERLAY */}

        <div className="
          absolute inset-0
          bg-black/[0.04]
          group-hover:bg-transparent
          transition duration-300
          pointer-events-none
        " />

        {/* PRODUCT LABELS */}

        <div className="absolute top-3 left-3 flex flex-col items-start gap-2">

          {discount > 0 && (
            <span className="
              bg-[#e9e6dd]
              text-[#171717]
              text-[9px] font-bold
              tracking-wider
              px-2.5 py-1.5
            ">
              -{discount}% OFF
            </span>
          )}

          {product.featured && (
            <span className="
              flex items-center gap-1
              bg-[#171717]/90
              border border-white/10
              text-[#e9e6dd]
              text-[9px] font-semibold
              tracking-wide
              px-2.5 py-1.5
            ">
              <Zap size={11} />
              FEATURED
            </span>
          )}

        </div>

        {/* ADD TO CART */}

        <button
          type="button"
          onClick={handleAdd}
          disabled={product.stock <= 0}
          className="
            absolute bottom-0 left-0 right-0
            flex items-center justify-center gap-2
            bg-[#e9e6dd] text-[#171717]
            text-[10px] sm:text-xs
            font-semibold tracking-wider
            py-3
            translate-y-full
            group-hover:translate-y-0
            transition-transform duration-300
            hover:bg-white
            disabled:bg-[#77776f]
            disabled:text-white
            disabled:translate-y-0
          "
        >
          <ShoppingCart size={14} />

          {product.stock <= 0 ? "OUT OF STOCK" : "ADD TO CART"}
        </button>

      </div>

      {/* ===================================== */}
      {/* PRODUCT DETAILS */}
      {/* ===================================== */}

      <div className="p-3 sm:p-4 flex flex-col gap-1.5">

        {/* BRAND */}

        <span className="
          text-[9px] sm:text-[10px]
          uppercase tracking-[0.16em]
          text-[#929087]
          font-medium
        ">
          {product.brand || product.category || "NEXSHOP"}
        </span>

        {/* PRODUCT NAME */}

        <h3 className="
          text-xs sm:text-sm
          font-medium
          text-[#e5e5df]
          line-clamp-1
          group-hover:text-white
          transition-colors
        ">
          {product.name}
        </h3>

        {/* RATING */}

        <div className="mt-1 [&_*]:!text-[#aaa69a]">
          <StarRating
            rating={product.rating}
            showCount
            count={product.numReviews}
          />
        </div>

        {/* PRICE */}

        <div className="flex items-baseline flex-wrap gap-2 mt-1">

          <span className="text-sm sm:text-base font-semibold text-[#f0f0eb]">
            ₹{Number(product.price || 0).toLocaleString("en-IN")}
          </span>

          {product.originalPrice > product.price && (
            <span className="
              text-[10px] sm:text-xs
              text-[#77776f]
              line-through
            ">
              ₹{Number(product.originalPrice).toLocaleString("en-IN")}
            </span>
          )}

        </div>

        {/* STOCK STATUS */}

        {product.stock > 0 && product.stock <= 10 && (
          <span className="
            text-[10px]
            text-[#c5a875]
            font-medium
            mt-1
          ">
            Only {product.stock} left!
          </span>
        )}

        {product.stock <= 0 && (
          <span className="
            text-[10px]
            text-[#d47d7d]
            font-medium
            mt-1
          ">
            Currently unavailable
          </span>
        )}

      </div>

    </Link>
  );
};

export default ProductCard;