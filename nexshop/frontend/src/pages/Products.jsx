import React, { useEffect, useState, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal, X } from "lucide-react";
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

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [sortDropdownOpen, setSortDropdownOpen] = useState(false);

  const search = searchParams.get("search") || "";
  const category = searchParams.get("category") || "All";
  const sort = searchParams.get("sort") || "featured";
  const [minPrice, setMinPrice] = useState(searchParams.get("minPrice") || "");
  const [maxPrice, setMaxPrice] = useState(searchParams.get("maxPrice") || "");
  const [searchInput, setSearchInput] = useState(search);

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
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
          minPrice: minPrice || undefined,
          maxPrice: maxPrice || undefined,
        },
      });
      setProducts(data);
    } catch (err) {
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, [search, category, sort, minPrice, maxPrice]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    updateParam("search", searchInput);
  };

  const applyPriceFilter = () => {
    const next = new URLSearchParams(searchParams);
    if (minPrice) next.set("minPrice", minPrice);
    else next.delete("minPrice");
    if (maxPrice) next.set("maxPrice", maxPrice);
    else next.delete("maxPrice");
    setSearchParams(next);
    setShowFilters(false);
  };

  const clearFilters = () => {
    setMinPrice("");
    setMaxPrice("");
    setSearchParams({});
    setSearchInput("");
  };

  const currentSortLabel =
    sortOptions.find((o) => o.value === sort)?.label || "Featured First";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="font-display italic text-3xl sm:text-4xl text-white mb-1">
          All Products
        </h1>
        <p className="text-sm text-slate-400">
          {loading ? "Loading..." : `${products.length} products available`}
        </p>
      </div>

      {/* Search + sort + filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <form onSubmit={handleSearchSubmit} className="relative flex-1">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500"
          />
          <input
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search products, brands..."
            className="input-field pl-10"
          />
        </form>

        <div className="relative">
          <button
            onClick={() => setSortDropdownOpen((v) => !v)}
            className="input-field flex items-center justify-between gap-3 min-w-[180px] cursor-pointer"
          >
            {currentSortLabel}
            <span className="text-slate-500">▾</span>
          </button>
          {sortDropdownOpen && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setSortDropdownOpen(false)}
              />
              <div className="absolute right-0 mt-1.5 w-52 rounded-lg card-surface shadow-glow z-50 overflow-hidden fade-in">
                {sortOptions.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => {
                      updateParam("sort", opt.value);
                      setSortDropdownOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2.5 text-sm transition ${
                      sort === opt.value
                        ? "bg-accent-600 text-white"
                        : "text-slate-200 hover:bg-white/5"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        <button
          onClick={() => setShowFilters((v) => !v)}
          className="btn-outline !px-4 !py-2.5 text-sm shrink-0"
        >
          <SlidersHorizontal size={15} /> Filters
        </button>
      </div>

      {showFilters && (
        <div className="card-surface rounded-xl p-5 mb-6 fade-in flex flex-wrap items-end gap-4">
          <div>
            <label className="label-field">Min Price</label>
            <input
              type="number"
              min="0"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              placeholder="$0"
              className="input-field w-32"
            />
          </div>
          <div>
            <label className="label-field">Max Price</label>
            <input
              type="number"
              min="0"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              placeholder="$5000"
              className="input-field w-32"
            />
          </div>
          <button onClick={applyPriceFilter} className="btn-primary !py-2.5 text-sm">
            Apply
          </button>
          <button
            onClick={clearFilters}
            className="text-sm text-slate-400 hover:text-white flex items-center gap-1"
          >
            <X size={14} /> Clear all
          </button>
        </div>
      )}

      {/* Category pills */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-8 -mx-1 px-1">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => updateParam("category", c === "All" ? "" : c)}
            className={`pill ${category === c ? "pill-active" : ""}`}
          >
            {c}
          </button>
        ))}
      </div>

      {loading ? (
        <Loader />
      ) : products.length === 0 ? (
        <div className="text-center py-24">
          <p className="text-slate-400 mb-2">No products found</p>
          <button
            onClick={clearFilters}
            className="text-accent-400 hover:text-accent-300 text-sm font-medium"
          >
            Clear filters and try again
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {products.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Products;
