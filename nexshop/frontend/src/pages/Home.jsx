import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  ArrowRight,
  Truck,
  RotateCcw,
  ShieldCheck,
  Headphones,
  Cpu,
  Watch,
  Wallet,
  Sofa,
  Shirt,
  Dumbbell,
  BookOpen,
  Package,
  Heart,
  ShoppingBag,
} from "lucide-react";

import api from "../api/axios.js";
import Loader from "../components/Loader.jsx";

// =====================================================
// CATEGORIES
// =====================================================

const categories = [
  { name: "Electronics", icon: Cpu },
  { name: "Wearables", icon: Watch },
  { name: "Accessories", icon: Wallet },
  { name: "Furniture", icon: Sofa },
  { name: "Clothing", icon: Shirt },
  { name: "Footwear", icon: ShoppingBag },
  { name: "Sports", icon: Dumbbell },
  { name: "Books", icon: BookOpen },
  { name: "Other", icon: Package },
];

// =====================================================
// SERVICES
// =====================================================

const services = [
  {
    icon: Truck,
    title: "Free Shipping",
    desc: "On orders over $100",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payments",
    desc: "SSL encrypted checkout",
  },
  {
    icon: RotateCcw,
    title: "Easy Returns",
    desc: "30-day return policy",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    desc: "Always here to help",
  },
];

// =====================================================
// HOME COMPONENT
// =====================================================

const Home2 = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // =====================================================
  // FETCH REAL PRODUCTS FROM BACKEND
  // =====================================================

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(false);

        const { data } = await api.get("/products", {
          params: {
            sort: "featured",
          },
        });

        setProducts(
          Array.isArray(data) ? data : data.products || []
        );
      } catch (err) {
        console.error("Homepage products error:", err);

        setProducts([]);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const featuredProducts = products.slice(0, 4);

  // =====================================================
  // PRODUCT IMAGE FALLBACK
  // =====================================================

  const handleImageError = (e) => {
    e.currentTarget.src =
      "https://placehold.co/600x750/202020/FFFFFF?text=Product";
  };

  // =====================================================
  // RENDER
  // =====================================================

  return (
    <main className="min-h-screen bg-[#101010] text-[#f5f5f0]">

      {/* ================================================ */}
      {/* ANNOUNCEMENT BAR */}
      {/* ================================================ */}

      <div className="bg-[#1b1b1b] border-b border-white/[0.06] text-[#d4d4ce] py-2 text-center text-[10px] sm:text-xs tracking-[0.15em]">
        FREE SHIPPING ON ORDERS OVER $100
      </div>

      {/* ================================================ */}
      {/* HERO SECTION - VIDEO + IMAGE BACKGROUND */}
      {/* ================================================ */}

      <section className="relative w-full h-[580px] sm:h-[640px] lg:h-[680px] overflow-hidden bg-[#202020]">

        {/* IMAGE BACKGROUND / VIDEO POSTER FALLBACK */}

        <img
          src="/Image/MelaninB.jpg"
          alt="Premium NexShop collection"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* VIDEO BACKGROUND */}

        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/Image/MelaninB.jpg"
          className="absolute inset-0 h-full w-full object-cover object-center"
          aria-hidden="true"
        >
          <source
            src="/Image/Kor.mp4"
            type="video/mp4"
          />
        </video>

        {/* DARK GRADIENT OVERLAY */}

        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/25 to-black/5 pointer-events-none" />

        <div className="absolute inset-0 bg-black/10 pointer-events-none" />

        {/* HERO CONTENT */}

        <div className="relative z-10 h-full flex items-center px-6 sm:px-12 lg:px-20 pb-28 sm:pb-32">

          <div className="max-w-xl text-white">

            <p className="text-[10px] sm:text-xs tracking-[0.3em] mb-5 uppercase text-white/65">
              Discover the NexShop Collection
            </p>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-7xl leading-[1.1] mb-6">
              Everything You
              <br />
              Love. In One Place.
            </h1>

            <p className="text-sm sm:text-base text-white/65 max-w-md leading-7 mb-8">
              Discover thoughtfully selected products,
              modern essentials and everyday favorites
              designed to make life better.
            </p>

            <div className="flex flex-wrap gap-3">

              <Link
                to="/products"
                className="bg-white text-[#171717] px-7 py-3.5 text-[10px] tracking-[0.15em] font-semibold hover:bg-[#d8d8d2] transition flex items-center gap-3"
              >
                SHOP COLLECTION
                <ArrowRight size={15} />
              </Link>

              <Link
                to="/products?sort=featured"
                className="border border-white/50 text-white px-7 py-3.5 text-[10px] tracking-[0.15em] hover:bg-white hover:text-black transition"
              >
                EXPLORE PRODUCTS
              </Link>

            </div>

          </div>

        </div>

        {/* HERO SERVICES */}

        <div className="absolute bottom-0 left-0 w-full z-20 bg-black/65 backdrop-blur-md border-t border-white/10">

          <div className="grid grid-cols-2 lg:grid-cols-4 max-w-[1500px] mx-auto px-5 sm:px-10 lg:px-14 py-5 sm:py-6 gap-y-5 lg:gap-y-0">

            {services.map(({ icon: Icon, title, desc }, index) => (
              <div
                key={title}
                className={`flex items-center gap-3 sm:gap-4 text-white ${
                  index % 2 === 0
                    ? "lg:border-r lg:border-white/10"
                    : ""
                } ${index > 0 ? "lg:pl-8" : ""}`}
              >

                <Icon
                  size={23}
                  strokeWidth={1.4}
                  className="shrink-0 text-white/75"
                />

                <div>
                  <h3 className="text-[10px] sm:text-xs font-semibold tracking-wide mb-1">
                    {title}
                  </h3>

                  <p className="text-[9px] sm:text-[10px] text-white/45">
                    {desc}
                  </p>
                </div>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* ================================================ */}
      {/* CATEGORY + FEATURED PRODUCTS */}
      {/* ================================================ */}

      <section className="max-w-[1500px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-20">

        <div className="grid grid-cols-1 lg:grid-cols-[190px_1fr] gap-10 lg:gap-12">

          {/* CATEGORY SIDEBAR */}

          <aside>

            <h2 className="font-serif text-xl mb-7 text-[#f0f0eb]">
              Shop by Category
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-1 gap-4 lg:gap-5">

              {categories.map(({ name, icon: Icon }) => (
                <Link
                  key={name}
                  to={`/products?category=${encodeURIComponent(name)}`}
                  className="group flex items-center gap-3 text-xs text-[#888880] hover:text-white transition duration-300"
                >

                  <Icon
                    size={15}
                    strokeWidth={1.5}
                    className="lg:hidden group-hover:text-white transition"
                  />

                  <span className="group-hover:translate-x-1 transition-transform duration-300">
                    {name}
                  </span>

                </Link>
              ))}

            </div>

            <Link
              to="/products"
              className="hidden lg:inline-flex items-center gap-2 mt-10 text-[10px] font-semibold tracking-widest border-b border-white/40 pb-1 text-[#deded7] hover:border-white hover:text-white transition"
            >
              VIEW ALL
              <ArrowRight size={12} />
            </Link>

          </aside>

          {/* DYNAMIC PRODUCT GRID */}

          <div>

            {/* PRODUCT HEADER */}

            <div className="flex items-center justify-between mb-7">

              <div>
                <p className="text-[10px] tracking-[0.2em] text-[#77776f] mb-2">
                  CURATED FOR YOU
                </p>

                <h2 className="font-serif text-2xl sm:text-3xl text-[#f0f0eb]">
                  Featured Collection
                </h2>
              </div>

              <Link
                to="/products"
                className="flex items-center gap-2 text-[10px] tracking-widest font-semibold text-[#b8b8b0] hover:text-white transition"
              >
                VIEW ALL
                <ArrowRight size={14} />
              </Link>

            </div>

            {/* LOADING */}

            {loading ? (
              <div className="py-20 flex justify-center">
                <Loader />
              </div>
            ) : error ? (

              /* ERROR */

              <div className="border border-[#30302d] bg-[#181817] py-16 px-5 text-center">

                <Package
                  size={30}
                  className="mx-auto mb-4 text-[#77776f]"
                />

                <h3 className="font-serif text-xl mb-2">
                  Unable to Load Products
                </h3>

                <p className="text-xs text-[#85857e] mb-5">
                  Please check your connection and try again.
                </p>

                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 text-[10px] tracking-widest border-b border-white/40 pb-1 hover:text-white"
                >
                  EXPLORE PRODUCTS
                  <ArrowRight size={13} />
                </Link>

              </div>
            ) : featuredProducts.length === 0 ? (

              /* EMPTY STATE */

              <div className="border border-[#30302d] bg-[#181817] py-16 px-5 text-center">

                <ShoppingBag
                  size={30}
                  className="mx-auto mb-4 text-[#77776f]"
                />

                <h3 className="font-serif text-xl mb-2">
                  No Products Available
                </h3>

                <p className="text-xs text-[#85857e]">
                  New products will appear here once they are added to our collection.
                </p>

              </div>
            ) : (

              /* PRODUCT CARDS */

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">

                {featuredProducts.map((product) => (
                  <div
                    key={product._id}
                    className="group min-w-0"
                  >

                    {/* PRODUCT IMAGE */}

                    <div className="relative overflow-hidden bg-[#1c1c1c] aspect-[4/5]">

                      <Link to={`/products/${product._id}`}>
                        <img
                          src={product.image}
                          alt={product.name}
                          onError={handleImageError}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                      </Link>

                      <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition duration-500 pointer-events-none" />

                      {/* WISHLIST */}

                      <button
                        className="absolute top-3 right-3 bg-[#171717]/85 text-white rounded-full p-2 hover:bg-white hover:text-black transition duration-300"
                        aria-label="Add to wishlist"
                        type="button"
                      >
                        <Heart size={15} strokeWidth={1.5} />
                      </button>

                      {/* FEATURED LABEL */}

                      <span className="absolute bottom-3 left-3 bg-[#171717]/90 border border-white/10 text-white px-2 py-1 text-[9px] tracking-wider">
                        {product.featured ? "FEATURED" : "COLLECTION"}
                      </span>

                    </div>

                    {/* PRODUCT DETAILS */}

                    <div className="pt-3">

                      <p className="text-[9px] uppercase tracking-widest text-[#77776f] mb-1">
                        {product.category}
                      </p>

                      <Link
                        to={`/products/${product._id}`}
                        className="block text-xs sm:text-sm font-medium text-[#e5e5df] truncate hover:text-white hover:underline transition"
                      >
                        {product.name}
                      </Link>

                      <div className="flex items-center gap-2 mt-2 flex-wrap">

                        <p className="text-xs font-medium text-[#f0f0eb]">
                          ₹{Number(product.price || 0).toLocaleString("en-IN")}
                        </p>

                        {product.originalPrice > product.price && (
                          <p className="text-[10px] text-[#77776f] line-through">
                            ₹{Number(product.originalPrice).toLocaleString("en-IN")}
                          </p>
                        )}

                      </div>

                    </div>

                  </div>
                ))}

              </div>
            )}

          </div>

        </div>

      </section>

    </main>
  );
};

export default Home2;