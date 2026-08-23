import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Minus, Plus, ShoppingCart, Truck, ShieldCheck, RotateCcw } from "lucide-react";
import api, { getApiErrorMessage } from "../api/axios.js";
import StarRating from "../components/StarRating.jsx";
import Loader from "../components/Loader.jsx";
import { useCart } from "../context/CartContext.jsx";
import { useToast } from "../context/ToastContext.jsx";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError("");
      try {
        const { data } = await api.get(`/products/${id}`);
        setProduct(data);
        setQty(1);
      } catch (err) {
        setError(getApiErrorMessage(err));
      } finally {
        setLoading(false);
      }
    };
    load();
    window.scrollTo(0, 0);
  }, [id]);

  if (loading) return <Loader full />;

  if (error || !product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <p className="text-slate-400 mb-4">{error || "Product not found"}</p>
        <Link to="/products" className="btn-outline inline-flex">
          Back to Products
        </Link>
      </div>
    );
  }

  const discount =
    product.originalPrice > product.price
      ? Math.round(
          ((product.originalPrice - product.price) / product.originalPrice) *
            100
        )
      : 0;

  const handleAddToCart = () => {
    addToCart(product, qty);
    showToast(`${product.name} added to cart`, "success");
  };

  const handleBuyNow = () => {
    addToCart(product, qty);
    navigate("/cart");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link
        to="/products"
        className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-white mb-6"
      >
        <ArrowLeft size={15} /> Back to Products
      </Link>

      <div className="grid md:grid-cols-2 gap-10">
        <div className="rounded-2xl overflow-hidden bg-ink-900 border border-white/10 aspect-square">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-accent-600/20 text-accent-300">
              {product.category}
            </span>
            {product.featured && (
              <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-gold-400/20 text-gold-400">
                ★ Featured
              </span>
            )}
            {discount > 0 && (
              <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-rose-500/20 text-rose-400">
                -{discount}% OFF
              </span>
            )}
          </div>

          <p className="text-sm font-medium text-accent-400 mb-1.5">
            {product.brand}
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            {product.name}
          </h1>

          <div className="mb-4">
            <StarRating
              rating={product.rating}
              size={16}
              showCount
              count={product.numReviews}
            />
          </div>

          <div className="flex items-baseline gap-3 mb-5">
            <span className="text-3xl font-bold text-white">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-lg text-slate-500 line-through">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          <p className="text-slate-400 leading-relaxed mb-6">
            {product.description}
          </p>

          <p className="text-sm mb-6">
            {product.stock > 0 ? (
              <span className="text-emerald-400 font-medium">
                ● {product.stock} in stock
              </span>
            ) : (
              <span className="text-rose-400 font-medium">● Out of stock</span>
            )}
          </p>

          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center border border-white/15 rounded-lg">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="p-2.5 text-slate-300 hover:text-white"
              >
                <Minus size={15} />
              </button>
              <span className="w-10 text-center text-sm font-semibold text-white">
                {qty}
              </span>
              <button
                onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
                className="p-2.5 text-slate-300 hover:text-white"
              >
                <Plus size={15} />
              </button>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={product.stock <= 0}
              className="btn-primary flex-1"
            >
              <ShoppingCart size={16} /> Add to Cart
            </button>
          </div>

          <button
            onClick={handleBuyNow}
            disabled={product.stock <= 0}
            className="btn-outline w-full mb-8"
          >
            Buy Now
          </button>

          <div className="grid grid-cols-3 gap-3">
            {[
              [Truck, "Free shipping"],
              [ShieldCheck, "Warranty"],
              [RotateCcw, "Easy Returns"],
            ].map(([Icon, label]) => (
              <div
                key={label}
                className="card-surface rounded-lg py-4 flex flex-col items-center gap-1.5 text-center"
              >
                <Icon size={17} className="text-accent-400" />
                <span className="text-xs text-slate-400">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Reviews */}
      {product.reviews?.length > 0 && (
        <div className="mt-16">
          <h2 className="text-xl font-bold text-white mb-6">
            Customer Reviews
          </h2>
          <div className="space-y-4">
            {product.reviews.map((r, idx) => (
              <div key={idx} className="card-surface rounded-xl p-5">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-semibold text-white text-sm">{r.name}</p>
                  <StarRating rating={r.rating} size={13} />
                </div>
                {r.comment && (
                  <p className="text-sm text-slate-400">{r.comment}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;
