import React, { useEffect, useState, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Search,
  X,
  ChevronDown,
  SlidersHorizontal,
  Truck,
  RotateCcw,
  ShieldCheck,
  Headphones,
} from "lucide-react";

import api from "../api/axios.js";
import ProductCard from "../components/ProductCard.jsx";
import Loader from "../components/Loader.jsx";

const categories = [
  "All",
  "Electronics",
  "Wearables",
  "Accessories",
  "Furniture",
  "Clothing",
  "Footwear",
  "Sports",
  "Books",
  "Other",
];

const sortOptions = [
  { value: "featured", label: "Featured First" },
  { value: "newest", label: "Newest" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "top_rated", label: "Top Rated" },
];

const Products2 = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const search = searchParams.get("search") || "";
  const category = searchParams.get("category") || "All";
  const sort = searchParams.get("sort") || "featured";

  const appliedMinPrice = searchParams.get("minPrice") || "";
  const appliedMaxPrice = searchParams.get("maxPrice") || "";

  const [searchInput, setSearchInput] = useState(search);
  const [minPrice, setMinPrice] = useState(appliedMinPrice);
  const [maxPrice, setMaxPrice] = useState(appliedMaxPrice);

  useEffect(() => {
    setSearchInput(search);
  }, [search]);

  useEffect(() => {
    setMinPrice(appliedMinPrice);
    setMaxPrice(appliedMaxPrice);
  }, [appliedMinPrice, appliedMaxPrice]);

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);

    if (value) {
      next.set(key, value);
    } else {
      next.delete(key);
    }

    setSearchParams(next);
  };

  const fetchProducts = useCallback(async () => {
    setLoading(true);

    try {
      const { data } = await api.get("/products", {
        params: {
          search: search || undefined,
          category: category !== "All" ? category : undefined,
          sort,
          minPrice: appliedMinPrice || undefined,
          maxPrice: appliedMaxPrice || undefined,
        },
      });

      setProducts(data);
    } catch (err) {
      console.error("Failed to fetch products:", err);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, [
    search,
    category,
    sort,
    appliedMinPrice,
    appliedMaxPrice,
  ]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    updateParam("search", searchInput.trim());
  };

  const applyPriceFilter = () => {
    const next = new URLSearchParams(searchParams);

    if (minPrice) next.set("minPrice", minPrice);
    else next.delete("minPrice");

    if (maxPrice) next.set("maxPrice", maxPrice);
    else next.delete("maxPrice");

    setSearchParams(next);
  };

  const handleSortChange = (value) => {
    updateParam("sort", value);
  };

  const clearFilters = () => {
    setSearchInput("");
    setMinPrice("");
    setMaxPrice("");
    setSearchParams({});
  };

  const hasFilters =
    search ||
    category !== "All" ||
    appliedMinPrice ||
    appliedMaxPrice ||
    sort !== "featured";

  const activeSort =
    sortOptions.find((item) => item.value === sort)?.label ||
    "Featured First";

  return (
    <main className="min-h-screen bg-[#101010] text-[#f3f1eb]">

      {/* PAGE HEADER */}
      <section className="max-w-[1500px] mx-auto px-5 sm:px-8 lg:px-12 pt-12 pb-10">

        <p className="text-[10px] tracking-[0.25em] text-[#a19e94] mb-3">
          DISCOVER OUR COLLECTION
        </p>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">

          <div>
            <h1 className="font-serif text-4xl sm:text-5xl text-[#f5f3ed]">
              All Products
            </h1>

            <p className="text-xs text-[#929087] mt-3">
              Explore our carefully selected collection of everyday essentials.
            </p>
          </div>

          <p className="text-xs text-[#929087]">
            {loading
              ? "Loading collection..."
              : `${products.length} Products Available`}
          </p>

        </div>
      </section>

      {/* MAIN TWO COLUMN LAYOUT */}
      <section className="max-w-[1500px] mx-auto px-5 sm:px-8 lg:px-12 pb-16">

        <div className="grid grid-cols-1 lg:grid-cols-[240px_minmax(0,1fr)] xl:grid-cols-[270px_minmax(0,1fr)] gap-9 xl:gap-12">

          {/* LEFT SIDEBAR */}
          <aside className="lg:sticky lg:top-24 lg:self-start">

            <div className="border border-[#30302d] bg-[#181817] p-5 sm:p-6">

              {/* SIDEBAR HEADER */}
              <div className="flex items-center justify-between mb-6">

                <h2 className="font-serif text-xl text-[#f3f1eb]">
                  Filters
                </h2>

                <SlidersHorizontal
                  size={17}
                  strokeWidth={1.4}
                  className="text-[#aaa79e]"
                />

              </div>

              {/* SEARCH */}
              <div className="mb-7">

                <h3 className="text-[10px] tracking-[0.18em] font-semibold mb-4 text-[#d8d5cc]">
                  SEARCH PRODUCTS
                </h3>

                <form onSubmit={handleSearchSubmit} className="relative">

                  <Search
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[#77756e]"
                  />

                  <input
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    placeholder="Search products..."
                    className="w-full bg-[#222220] border border-[#373631] text-[#f3f1eb] placeholder:text-[#77756e] py-3 pl-9 pr-3 text-xs outline-none focus:border-[#aaa69a] transition"
                  />

                </form>

              </div>

              <div className="border-t border-[#33322e] my-6" />

              {/* CATEGORIES */}
              <div className="mb-7">

                <h3 className="text-[10px] tracking-[0.18em] font-semibold mb-5 text-[#d8d5cc]">
                  SHOP BY CATEGORY
                </h3>

                <div className="flex flex-col gap-4">

                  {categories.map((c) => (

                    <button
                      key={c}
                      onClick={() =>
                        updateParam(
                          "category",
                          c === "All" ? "" : c
                        )
                      }
                      className={`flex items-center justify-between text-left text-xs transition ${
                        category === c
                          ? "text-white font-semibold"
                          : "text-[#99968d] hover:text-white"
                      }`}
                    >

                      <span>
                        {c === "All" ? "All Products" : c}
                      </span>

                      {category === c && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#e6e0d2]" />
                      )}

                    </button>

                  ))}

                </div>

              </div>

              <div className="border-t border-[#33322e] my-6" />

              {/* PRICE FILTER */}
              <div className="mb-7">

                <h3 className="text-[10px] tracking-[0.18em] font-semibold mb-5 text-[#d8d5cc]">
                  FILTER BY PRICE
                </h3>

                <div className="space-y-4">

                  <div>
                    <label className="block text-[10px] text-[#99968d] mb-2">
                      MINIMUM PRICE
                    </label>

                    <input
                      type="number"
                      min="0"
                      value={minPrice}
                      onChange={(e) => setMinPrice(e.target.value)}
                      placeholder="₹ 0"
                      className="w-full bg-[#222220] border border-[#373631] text-[#f3f1eb] placeholder:text-[#77756e] px-3 py-3 text-xs outline-none focus:border-[#aaa69a] transition"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] text-[#99968d] mb-2">
                      MAXIMUM PRICE
                    </label>

                    <input
                      type="number"
                      min="0"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(e.target.value)}
                      placeholder="₹ 5000"
                      className="w-full bg-[#222220] border border-[#373631] text-[#f3f1eb] placeholder:text-[#77756e] px-3 py-3 text-xs outline-none focus:border-[#aaa69a] transition"
                    />
                  </div>

                  <button
                    onClick={applyPriceFilter}
                    className="w-full bg-[#e9e6dd] text-[#171715] py-3 text-[10px] tracking-[0.15em] hover:bg-white transition"
                  >
                    APPLY PRICE FILTER
                  </button>

                </div>

              </div>

              <div className="border-t border-[#33322e] my-6" />

              {/* SORT OPTIONS */}
              <div className="mb-7">

                <h3 className="text-[10px] tracking-[0.18em] font-semibold mb-4 text-[#d8d5cc]">
                  SORT PRODUCTS
                </h3>

                <div className="relative">

                  <select
                    value={sort}
                    onChange={(e) => handleSortChange(e.target.value)}
                    className="appearance-none w-full bg-[#222220] border border-[#373631] text-[#e9e6dd] px-3 py-3 pr-9 text-xs outline-none focus:border-[#aaa69a] cursor-pointer transition"
                  >

                    {sortOptions.map((option) => (
                      <option
                        key={option.value}
                        value={option.value}
                        className="bg-[#222220] text-white"
                      >
                        {option.label}
                      </option>
                    ))}

                  </select>

                  <ChevronDown
                    size={15}
                    className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#99968d]"
                  />

                </div>

              </div>

              <div className="border-t border-[#33322e] my-6" />

              {/* CLEAR FILTERS */}
              <button
                onClick={clearFilters}
                className="w-full flex items-center justify-center gap-2 border border-[#55534c] text-[#d5d2c9] py-3 text-[10px] tracking-[0.15em] hover:bg-[#e9e6dd] hover:text-[#171715] hover:border-[#e9e6dd] transition"
              >
                <X size={14} />
                CLEAR ALL FILTERS
              </button>

            </div>

          </aside>

          {/* RIGHT SIDE - PRODUCTS */}
          <div className="min-w-0">

            {/* PRODUCT HEADER */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#30302d] pb-5 mb-7">

              <div>
                <p className="text-[10px] tracking-[0.2em] text-[#99968d] mb-2">
                  NEXSHOP COLLECTION
                </p>

                <h2 className="font-serif text-2xl sm:text-3xl text-[#f3f1eb]">
                  {category === "All" ? "Explore Products" : category}
                </h2>
              </div>

              <p className="text-[10px] tracking-widest text-[#99968d]">
                {loading
                  ? "UPDATING..."
                  : `${products.length} PRODUCTS`}
              </p>

            </div>

            {/* ACTIVE FILTERS */}
            {hasFilters && (
              <div className="flex flex-wrap items-center gap-2 mb-6">

                <span className="text-[9px] tracking-widest text-[#99968d]">
                  FILTERED BY:
                </span>

                {search && (
                  <span className="bg-[#242421] border border-[#353530] text-[#e4e1d8] px-3 py-2 text-[10px] flex items-center gap-2">
                    {search}
                    <button
                      onClick={() => updateParam("search", "")}
                      className="hover:text-white"
                    >
                      <X size={12} />
                    </button>
                  </span>
                )}

                {category !== "All" && (
                  <span className="bg-[#242421] border border-[#353530] text-[#e4e1d8] px-3 py-2 text-[10px] flex items-center gap-2">
                    {category}
                    <button
                      onClick={() => updateParam("category", "")}
                      className="hover:text-white"
                    >
                      <X size={12} />
                    </button>
                  </span>
                )}

                {(appliedMinPrice || appliedMaxPrice) && (
                  <span className="bg-[#242421] border border-[#353530] text-[#e4e1d8] px-3 py-2 text-[10px] flex items-center gap-2">
                    Price Range
                    <button
                      onClick={() => {
                        const next = new URLSearchParams(searchParams);
                        next.delete("minPrice");
                        next.delete("maxPrice");
                        setSearchParams(next);
                      }}
                      className="hover:text-white"
                    >
                      <X size={12} />
                    </button>
                  </span>
                )}

                {sort !== "featured" && (
                  <span className="bg-[#242421] border border-[#353530] text-[#e4e1d8] px-3 py-2 text-[10px]">
                    {activeSort}
                  </span>
                )}

              </div>
            )}

            {/* PRODUCTS GRID */}
            {loading ? (

              <div className="py-20">
                <Loader />
              </div>

            ) : products.length === 0 ? (

              <div className="text-center py-28">

                <div className="w-16 h-16 border border-[#373631] rounded-full flex items-center justify-center mx-auto mb-6">
                  <Search
                    size={22}
                    className="text-[#77756e]"
                  />
                </div>

                <h3 className="font-serif text-2xl text-[#f3f1eb] mb-3">
                  No Products Found
                </h3>

                <p className="text-xs text-[#99968d] mb-7">
                  We couldn't find products matching your selection.
                </p>

                <button
                  onClick={clearFilters}
                  className="bg-[#e9e6dd] text-[#171715] px-7 py-3 text-[10px] tracking-widest hover:bg-white transition"
                >
                  CLEAR FILTERS
                </button>

              </div>

            ) : (

              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-4 sm:gap-x-6 gap-y-10">

                {products.map((p) => (
                  <ProductCard
                    key={p._id}
                    product={p}
                  />
                ))}

              </div>

            )}

          </div>

        </div>

      </section>

      {/* SERVICE STRIP */}
      <section className="border-t border-[#30302d] bg-[#181817]">

        <div className="max-w-[1500px] mx-auto px-5 sm:px-8 lg:px-12 py-9 grid grid-cols-2 lg:grid-cols-4 gap-7">

          {[
            {
              icon: Truck,
              title: "Complimentary Shipping",
              desc: "On qualifying orders",
            },
            {
              icon: RotateCcw,
              title: "Easy Returns",
              desc: "Simple return process",
            },
            {
              icon: ShieldCheck,
              title: "Secure Payments",
              desc: "Safe and protected",
            },
            {
              icon: Headphones,
              title: "Customer Support",
              desc: "Always here to help",
            },
          ].map(({ icon: Icon, title, desc }) => (

            <div key={title} className="flex items-center gap-3">

              <Icon
                size={21}
                strokeWidth={1.3}
                className="text-[#c1bdb2] shrink-0"
              />

              <div>
                <p className="text-[10px] sm:text-xs font-semibold mb-1 text-[#e9e6dd]">
                  {title}
                </p>

                <p className="text-[9px] sm:text-[10px] text-[#929087]">
                  {desc}
                </p>
              </div>

            </div>

          ))}

        </div>

      </section>

    </main>
  );
};

export default Products2;
