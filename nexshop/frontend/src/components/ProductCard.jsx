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
          ((product.originalPrice - product.price) / product.originalPrice) *
            100
        )
      : 0;

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
  };

  return (
    <Link
      to={`/products/${product._id}`}
      className="group relative flex flex-col rounded-2xl overflow-hidden card-surface hover:border-accent-500/60 transition"
    >
      <div className="relative aspect-square overflow-hidden bg-ink-900">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {discount > 0 && (
            <span className="bg-accent-600 text-white text-[11px] font-bold px-2 py-1 rounded-md">
              -{discount}%
            </span>
          )}
          {product.featured && (
            <span className="flex items-center gap-1 bg-gold-400 text-ink-950 text-[11px] font-bold px-2 py-1 rounded-md">
              <Zap size={11} className="fill-ink-950" /> Featured
            </span>
          )}
        </div>
        <button
          onClick={handleAdd}
          disabled={product.stock <= 0}
          className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition duration-300 bg-white text-ink-950 font-semibold text-sm py-2.5 flex items-center justify-center gap-2 disabled:bg-slate-500"
        >
          <ShoppingCart size={15} />
          {product.stock <= 0 ? "Out of stock" : "Add to Cart"}
        </button>
      </div>
      <div className="p-4 flex flex-col gap-1.5">
        <span className="text-[11px] uppercase tracking-wide text-accent-400 font-semibold">
          {product.brand}
        </span>
        <h3 className="text-sm font-semibold text-slate-100 line-clamp-1">
          {product.name}
        </h3>
        <StarRating rating={product.rating} showCount count={product.numReviews} />
        <div className="flex items-baseline gap-2 mt-1">
          <span className="text-lg font-bold text-white">
            ${product.price.toFixed(2)}
          </span>
          {product.originalPrice > product.price && (
            <span className="text-xs text-slate-500 line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>
        {product.stock > 0 && product.stock <= 10 && (
          <span className="text-xs text-gold-400 font-medium">
            Only {product.stock} left!
          </span>
        )}
      </div>
    </Link>
  );
};

export default ProductCard;
