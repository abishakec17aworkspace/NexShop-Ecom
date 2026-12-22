import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";

import {
  ArrowLeft,
  Minus,
  Plus,
  ShoppingBag,
  Truck,
  ShieldCheck,
  RotateCcw,
  Heart,
  Check,
} from "lucide-react";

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
  const [wishlist, setWishlist] = useState(false);

  // =====================================================
  // FETCH PRODUCT
  // =====================================================

  useEffect(() => {
    const loadProduct = async () => {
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

    loadProduct();
    window.scrollTo(0, 0);
  }, [id]);

  // =====================================================
  // LOADING STATE
  // =====================================================

  if (loading) return <Loader full />;

  // =====================================================
  // ERROR STATE
  // =====================================================

  if (error || !product) {
    return (
      <div className="min-h-[65vh] bg-[#101010] text-[#f3f1eb] flex flex-col items-center justify-center px-5 text-center">

        <h2 className="text-2xl font-serif text-[#f3f1eb] mb-2">
          Product unavailable
        </h2>

        <p className="text-sm text-[#929087] mb-5">
          {error || "Product not found"}
        </p>

        <Link
          to="/products"
          className="bg-[#e9e6dd] text-[#171715] px-6 py-2.5 text-xs tracking-wide hover:bg-white transition"
        >
          BACK TO COLLECTION
        </Link>

      </div>
    );
  }

  // =====================================================
  // PRODUCT CALCULATIONS
  // =====================================================

  const discount =
    product.originalPrice > product.price
      ? Math.round(
          ((product.originalPrice - product.price) /
            product.originalPrice) *
            100
        )
      : 0;

  const inStock = product.stock > 0;

  // =====================================================
  // ADD TO CART
  // =====================================================

  const handleAddToCart = () => {
    if (!inStock) return;

    addToCart(product, qty);

    showToast(`${product.name} added to cart`, "success");
  };

  // =====================================================
  // BUY NOW
  // =====================================================

  const handleBuyNow = () => {
    if (!inStock) return;

    addToCart(product, qty);

    navigate("/cart");
  };

  // =====================================================
  // PRODUCT BENEFITS
  // =====================================================

  const features = [
    {
      icon: Truck,
      title: "Free Shipping",
      description: "On eligible orders",
    },
    {
      icon: ShieldCheck,
      title: "Secure Payment",
      description: "Protected checkout",
    },
    {
      icon: RotateCcw,
      title: "Easy Returns",
      description: "Hassle-free returns",
    },
  ];

  // =====================================================
  // MAIN UI
  // =====================================================

  return (
    <main className="min-h-full bg-[#101010] text-[#f3f1eb]">

      {/* ================================================= */}
      {/* BREADCRUMB */}
      {/* ================================================= */}

      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 pt-24 pb-4">

        <div className="flex items-center justify-between">

          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-[10px] tracking-wider text-[#99968d] hover:text-white transition"
          >
            <ArrowLeft size={13} />
            BACK TO COLLECTION
          </Link>

          <span className="hidden sm:block text-[9px] tracking-widest text-[#686860] uppercase">
            NexShop / Product Details
          </span>

        </div>

      </div>

      {/* ================================================= */}
      {/* PRODUCT SECTION */}
      {/* ================================================= */}

      <section className="max-w-[1100px] mx-auto px-4 sm:px-6 pb-12">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 items-start">

          {/* ============================================= */}
          {/* PRODUCT IMAGE */}
          {/* ============================================= */}

          <div className="relative">

            <div className="relative bg-[#1c1c1a] border border-[#30302d] overflow-hidden aspect-square max-h-[480px]">

              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
              />

              {/* DISCOUNT BADGE */}

              {discount > 0 && (
                <span className="absolute top-3 left-3 bg-[#e9e6dd] text-[#171715] text-[9px] tracking-wider px-3 py-1.5">
                  SAVE {discount}%
                </span>
              )}

              {/* WISHLIST */}

              <button
                onClick={() => setWishlist(!wishlist)}
                aria-label="Toggle wishlist"
                type="button"
                className="absolute top-3 right-3 w-9 h-9 bg-[#171717]/90 border border-white/10 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition"
              >

                <Heart
                  size={15}
                  className={
                    wishlist
                      ? "fill-red-500 text-red-500"
                      : "text-[#e9e6dd]"
                  }
                />

              </button>

            </div>

            {/* IMAGE CAPTION */}

            <div className="flex justify-between items-center mt-2.5 text-[9px] tracking-wider text-[#77756e] uppercase">

              <span>Designed for everyday living</span>

              <span>NEXSHOP COLLECTION</span>

            </div>

          </div>

          {/* ============================================= */}
          {/* PRODUCT INFORMATION */}
          {/* ============================================= */}

          <div className="md:pt-2">

            {/* CATEGORY AND BRAND */}

            <div className="flex items-center gap-2 mb-3">

              <span className="text-[10px] tracking-widest uppercase text-[#aaa69a]">
                {product.category}
              </span>

              <span className="w-5 h-px bg-[#4a4942]" />

              <span className="text-[10px] tracking-wider uppercase text-[#aaa69a]">
                {product.brand}
              </span>

            </div>

            {/* PRODUCT NAME */}

            <h1 className="font-serif text-2xl sm:text-3xl lg:text-[34px] leading-tight tracking-tight text-[#f3f1eb] mb-3">
              {product.name}
            </h1>

            {/* RATING */}

            <div className="flex items-center gap-2 mb-4">

              <StarRating
                rating={product.rating}
                size={13}
                showCount
                count={product.numReviews}
              />

            </div>

            <div className="w-full h-px bg-[#30302d] mb-4" />

            {/* =========================================== */}
            {/* PRICE */}
            {/* =========================================== */}

            <div className="flex items-center gap-3 mb-4 flex-wrap">

              <span className="text-2xl font-medium tracking-tight text-[#f3f1eb]">

                ${Number(product.price).toFixed(2)}

              </span>

              {product.originalPrice > product.price && (
                <>

                  <span className="text-sm text-[#77756e] line-through">

                    ${Number(product.originalPrice).toFixed(2)}

                  </span>

                  <span className="text-[9px] tracking-wider uppercase text-[#d5d0c4] border border-[#55534c] px-2 py-1">

                    {discount}% OFF

                  </span>

                </>
              )}

            </div>

            {/* DESCRIPTION */}

            <p className="text-[13px] leading-6 text-[#aaa69a] mb-4 max-w-xl">

              {product.description}

            </p>

            {/* =========================================== */}
            {/* STOCK STATUS */}
            {/* =========================================== */}

            <div className="flex items-center gap-2 mb-4">

              {inStock ? (
                <>

                  <Check size={13} className="text-[#91a987]" />

                  <span className="text-[10px] tracking-wider uppercase text-[#91a987]">

                    In Stock — {product.stock} Available

                  </span>

                </>
              ) : (

                <span className="text-[10px] tracking-wider uppercase text-red-400">

                  Currently Unavailable

                </span>

              )}

            </div>

            <div className="w-full h-px bg-[#30302d] mb-4" />

            {/* =========================================== */}
            {/* QUANTITY */}
            {/* =========================================== */}

            <div className="mb-4">

              <p className="text-[9px] tracking-widest uppercase text-[#99968d] mb-2">

                Quantity

              </p>

              <div className="inline-flex items-center border border-[#44433d]">

                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  disabled={qty <= 1 || !inStock}
                  type="button"
                  className="w-9 h-9 flex items-center justify-center text-[#e9e6dd] hover:bg-[#292925] disabled:opacity-40 transition"
                >

                  <Minus size={13} />

                </button>

                <span className="w-9 text-center text-xs font-medium text-[#f3f1eb]">

                  {qty}

                </span>

                <button
                  onClick={() =>
                    setQty((q) => Math.min(product.stock, q + 1))
                  }
                  disabled={qty >= product.stock || !inStock}
                  type="button"
                  className="w-9 h-9 flex items-center justify-center text-[#e9e6dd] hover:bg-[#292925] disabled:opacity-40 transition"
                >

                  <Plus size={13} />

                </button>

              </div>

            </div>

            {/* =========================================== */}
            {/* ADD TO CART */}
            {/* =========================================== */}

            <button
              onClick={handleAddToCart}
              disabled={!inStock}
              type="button"
              className="w-full h-11 bg-[#e9e6dd] text-[#171715] flex items-center justify-center gap-2 text-[10px] tracking-widest uppercase font-semibold hover:bg-white transition disabled:opacity-40 disabled:cursor-not-allowed"
            >

              <ShoppingBag size={15} />

              Add to Cart

            </button>

            {/* =========================================== */}
            {/* BUY NOW */}
            {/* =========================================== */}

            <button
              onClick={handleBuyNow}
              disabled={!inStock}
              type="button"
              className="w-full h-11 mt-2 border border-[#66635a] text-[#e9e6dd] text-[10px] tracking-widest uppercase hover:bg-[#e9e6dd] hover:text-[#171715] hover:border-[#e9e6dd] transition disabled:opacity-40 disabled:cursor-not-allowed"
            >

              Buy Now

            </button>

            {/* =========================================== */}
            {/* PRODUCT BENEFITS */}
            {/* =========================================== */}

            <div className="grid grid-cols-3 gap-2 mt-6 pt-5 border-t border-[#30302d]">

              {features.map(({ icon: Icon, title, description }) => (

                <div
                  key={title}
                  className="flex flex-col items-center text-center gap-2"
                >

                  <Icon
                    size={17}
                    strokeWidth={1.4}
                    className="text-[#c4c0b5]"
                  />

                  <div>

                    <p className="text-[8px] sm:text-[9px] tracking-wider uppercase text-[#e1ded5]">

                      {title}

                    </p>

                    <p className="hidden sm:block text-[9px] text-[#77756e] mt-1">

                      {description}

                    </p>

                  </div>

                </div>

              ))}

            </div>

          </div>

        </div>

        {/* =============================================== */}
        {/* PRODUCT DESCRIPTION SECTION */}
        {/* =============================================== */}

        <div className="mt-12 border-t border-[#30302d] pt-8">

          <div className="max-w-2xl mx-auto text-center">

            <p className="text-[9px] tracking-[0.25em] uppercase text-[#77756e] mb-3">

              THE NEXSHOP EXPERIENCE

            </p>

            <h2 className="font-serif text-2xl sm:text-3xl mb-3 text-[#f3f1eb]">

              Thoughtfully selected.
              <br />
              Made for you.

            </h2>

            <p className="text-[13px] leading-6 text-[#aaa69a]">

              {product.description}

            </p>

          </div>

        </div>

        {/* =============================================== */}
        {/* CUSTOMER REVIEWS */}
        {/* =============================================== */}

        {product.reviews?.length > 0 && (

          <section className="mt-12 border-t border-[#30302d] pt-8">

            <div className="text-center mb-7">

              <p className="text-[9px] tracking-[0.2em] uppercase text-[#77756e] mb-2">

                CUSTOMER EXPERIENCE

              </p>

              <h2 className="font-serif text-2xl sm:text-3xl text-[#f3f1eb]">

                What Our Customers Say

              </h2>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">

              {product.reviews.map((review, idx) => (

                <div
                  key={review._id || idx}
                  className="border border-[#30302d] bg-[#181817] p-4"
                >

                  <div className="flex justify-between items-center mb-3">

                    <p className="text-xs font-medium text-[#e9e6dd]">

                      {review.name}

                    </p>

                    <StarRating
                      rating={review.rating}
                      size={11}
                    />

                  </div>

                  {review.comment && (

                    <p className="text-xs leading-5 text-[#aaa69a]">

                      "{review.comment}"

                    </p>

                  )}

                </div>

              ))}

            </div>

          </section>

        )}

      </section>

      {/* ================================================= */}
      {/* BOTTOM SERVICE STRIP */}
      {/* ================================================= */}

      <section className="bg-[#181817] border-t border-[#30302d] py-6 px-4">

        <div className="max-w-5xl mx-auto text-center">

          <h3 className="font-serif text-xl mb-1.5 text-[#f3f1eb]">

            Shopping, made simple.

          </h3>

          <p className="text-[9px] tracking-wider text-[#77756e]">

            DISCOVER QUALITY. EXPERIENCE COMFORT. SHOP WITH CONFIDENCE.

          </p>

        </div>

      </section>

    </main>
  );
};

export default ProductDetail;