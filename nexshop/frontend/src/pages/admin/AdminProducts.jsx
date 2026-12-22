import React, { useEffect, useState } from "react";
import {
  Eye,
  Pencil,
  Trash2,
  Plus,
  X,
  Package,
  RefreshCw,
  Image as ImageIcon,
} from "lucide-react";

import api, { getApiErrorMessage } from "../../api/axios.js";
import Loader from "../../components/Loader.jsx";
import StarRating from "../../components/StarRating.jsx";
import { useToast } from "../../context/ToastContext.jsx";

const categories = [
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

const emptyForm = {
  name: "",
  brand: "",
  category: "Electronics",
  description: "",
  image: "",
  price: "",
  originalPrice: "",
  stock: "",
  featured: false,
  status: "active",
};

const formatPrice = (price) =>
  `₹${Number(price || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const AdminProducts = () => {
  const { showToast } = useToast();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const fetchProducts = async (isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    try {
      const { data } = await api.get("/products");

      const fetchedProducts = Array.isArray(data)
        ? data
        : data?.products || [];

      setProducts(fetchedProducts);
    } catch (err) {
      showToast(getApiErrorMessage(err), "error");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const openAddModal = () => {
    setEditingId(null);
    setForm({ ...emptyForm });
    setModalOpen(true);
  };

  const openEditModal = (product) => {
    setEditingId(product._id);

    setForm({
      name: product.name || "",
      brand: product.brand || "",
      category: product.category || "Electronics",
      description: product.description || "",
      image: product.image || "",
      price: product.price ?? "",
      originalPrice: product.originalPrice ?? "",
      stock: product.stock ?? "",
      featured: Boolean(product.featured),
      status: product.status || "active",
    });

    setModalOpen(true);
  };

  const closeModal = () => {
    if (saving) return;

    setModalOpen(false);
    setEditingId(null);
    setForm({ ...emptyForm });
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (Number(form.price) < 0 || Number(form.stock) < 0) {
      showToast("Price and stock cannot be negative", "error");
      return;
    }

    if (
      form.originalPrice !== "" &&
      Number(form.originalPrice) < Number(form.price)
    ) {
      showToast(
        "Original price should be greater than or equal to the selling price",
        "error"
      );
      return;
    }

    setSaving(true);

    const payload = {
      ...form,
      price: Number(form.price),
      originalPrice: Number(form.originalPrice) || 0,
      stock: Number(form.stock),
    };

    try {
      if (editingId) {
        await api.put(`/products/${editingId}`, payload);
        showToast("Product updated successfully", "success");
      } else {
        await api.post("/products", payload);
        showToast("Product created successfully", "success");
      }

      setModalOpen(false);
      setEditingId(null);
      setForm({ ...emptyForm });

      await fetchProducts(true);
    } catch (err) {
      showToast(getApiErrorMessage(err), "error");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (
      !window.confirm(
        "Are you sure you want to delete this product? This action cannot be undone."
      )
    ) {
      return;
    }

    setDeletingId(id);

    try {
      await api.delete(`/products/${id}`);

      setProducts((prev) => prev.filter((product) => product._id !== id));

      showToast("Product deleted successfully", "success");
    } catch (err) {
      showToast(getApiErrorMessage(err), "error");
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) return <Loader full />;

  const activeProducts = products.filter(
    (product) => product.status === "active"
  ).length;

  const lowStockProducts = products.filter(
    (product) => Number(product.stock) <= 10
  ).length;

  return (
    <div className="space-y-6 text-[#f3f1eb]">
      {/* HEADER */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Package size={18} className="text-[#e9e6dd]" />

            <h1 className="text-xl sm:text-2xl font-semibold tracking-tight">
              Product Management
            </h1>
          </div>

          <p className="text-xs sm:text-sm text-[#929087]">
            Manage your store products, inventory and pricing.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => fetchProducts(true)}
            disabled={refreshing}
            title="Refresh products"
            className="h-10 w-10 flex items-center justify-center rounded-xl border border-[#30302d] bg-[#181817] text-[#aaa69a] hover:text-white hover:border-[#77776f] transition disabled:opacity-50"
          >
            <RefreshCw
              size={15}
              className={refreshing ? "animate-spin" : ""}
            />
          </button>

          <button
            type="button"
            onClick={openAddModal}
            className="h-10 inline-flex items-center gap-2 rounded-xl bg-[#e9e6dd] px-4 text-sm font-semibold text-[#101010] hover:bg-white transition"
          >
            <Plus size={16} />
            Add Product
          </button>
        </div>
      </div>

      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="rounded-xl border border-[#30302d] bg-[#181817] p-4">
          <p className="text-xs text-[#929087]">Total Products</p>
          <p className="mt-1 text-xl font-semibold text-[#f3f1eb]">
            {products.length}
          </p>
        </div>

        <div className="rounded-xl border border-[#30302d] bg-[#181817] p-4">
          <p className="text-xs text-[#929087]">Active Products</p>
          <p className="mt-1 text-xl font-semibold text-emerald-400">
            {activeProducts}
          </p>
        </div>

        <div className="rounded-xl border border-[#30302d] bg-[#181817] p-4">
          <p className="text-xs text-[#929087]">Low Stock Items</p>
          <p className="mt-1 text-xl font-semibold text-amber-400">
            {lowStockProducts}
          </p>
        </div>
      </div>

      {/* PRODUCTS TABLE */}
      {products.length === 0 ? (
        <div className="rounded-2xl border border-[#30302d] bg-[#181817] py-20 text-center">
          <Package
            size={30}
            className="mx-auto mb-3 text-[#77776f]"
          />

          <p className="text-sm font-medium text-[#e5e5df]">
            No products available
          </p>

          <p className="mt-1 text-xs text-[#85857e]">
            Add your first product to get started.
          </p>

          <button
            type="button"
            onClick={openAddModal}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#e9e6dd] px-4 py-2.5 text-xs font-semibold text-[#101010] hover:bg-white transition"
          >
            <Plus size={14} />
            Add Product
          </button>
        </div>
      ) : (
        <div className="rounded-2xl border border-[#30302d] bg-[#181817] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-sm">
              <thead>
                <tr className="border-b border-[#30302d] bg-[#1c1c1a] text-left text-[10px] uppercase tracking-wider text-[#85857e]">
                  <th className="px-5 py-4 font-medium">#</th>
                  <th className="px-5 py-4 font-medium">Product</th>
                  <th className="px-5 py-4 font-medium">Category</th>
                  <th className="px-5 py-4 font-medium">Price</th>
                  <th className="px-5 py-4 font-medium">Stock</th>
                  <th className="px-5 py-4 font-medium">Rating</th>
                  <th className="px-5 py-4 font-medium">Status</th>
                  <th className="px-5 py-4 font-medium text-right">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>
                {products.map((product, index) => (
                  <tr
                    key={product._id}
                    className="border-b border-[#30302d]/70 last:border-0 hover:bg-white/[0.02] transition"
                  >
                    <td className="px-5 py-4 text-xs text-[#77776f]">
                      {String(index + 1).padStart(2, "0")}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={
                            product.image ||
                            "https://placehold.co/100x100/222220/F5F5F0?text=NEXSHOP"
                          }
                          alt={product.name || "Product"}
                          onError={(e) => {
                            e.currentTarget.src =
                              "https://placehold.co/100x100/222220/F5F5F0?text=NEXSHOP";
                          }}
                          className="h-11 w-11 rounded-lg border border-[#30302d] bg-[#222220] object-cover shrink-0"
                        />

                        <div className="min-w-0">
                          <p className="max-w-[180px] truncate text-sm font-medium text-[#f3f1eb]">
                            {product.name}
                          </p>

                          <p className="mt-1 text-[11px] text-[#85857e]">
                            {product.brand || "No brand"}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <span className="inline-flex rounded-lg border border-[#30302d] bg-[#222220] px-2.5 py-1 text-[11px] font-medium text-[#c4c1b8]">
                        {product.category}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <p className="font-semibold text-[#f3f1eb]">
                        {formatPrice(product.price)}
                      </p>

                      {Number(product.originalPrice) >
                        Number(product.price) && (
                        <p className="mt-1 text-[11px] text-[#85857e] line-through">
                          {formatPrice(product.originalPrice)}
                        </p>
                      )}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`text-xs font-semibold ${
                          Number(product.stock) <= 10
                            ? "text-amber-400"
                            : "text-emerald-400"
                        }`}
                      >
                        {product.stock ?? 0}
                      </span>

                      {Number(product.stock) <= 10 && (
                        <p className="mt-1 text-[10px] text-amber-400/70">
                          Low stock
                        </p>
                      )}
                    </td>

                    <td className="px-5 py-4">
                      <StarRating
                        rating={product.rating || 0}
                        showCount
                        count={product.numReviews || 0}
                      />
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex flex-wrap gap-1.5">
                        {product.featured && (
                          <span className="rounded-full border border-[#77776f]/30 bg-[#e9e6dd]/10 px-2 py-0.5 text-[10px] font-semibold text-[#e9e6dd]">
                            Featured
                          </span>
                        )}

                        <span
                          className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${
                            product.status === "active"
                              ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                              : "border-[#77776f]/20 bg-[#77776f]/10 text-[#aaa69a]"
                          }`}
                        >
                          {product.status === "active" ? "Active" : "Draft"}
                        </span>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-1.5">
                        <a
                          href={`/products/${product._id}`}
                          target="_blank"
                          rel="noreferrer"
                          title="View product"
                          className="flex h-8 w-8 items-center justify-center rounded-lg text-[#929087] hover:bg-[#222220] hover:text-white transition"
                        >
                          <Eye size={15} />
                        </a>

                        <button
                          type="button"
                          onClick={() => openEditModal(product)}
                          title="Edit product"
                          className="flex h-8 w-8 items-center justify-center rounded-lg text-[#929087] hover:bg-[#222220] hover:text-[#e9e6dd] transition"
                        >
                          <Pencil size={15} />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(product._id)}
                          disabled={deletingId === product._id}
                          title="Delete product"
                          className="flex h-8 w-8 items-center justify-center rounded-lg text-[#929087] hover:bg-rose-500/10 hover:text-rose-400 transition disabled:opacity-40"
                        >
                          {deletingId === product._id ? (
                            <RefreshCw size={14} className="animate-spin" />
                          ) : (
                            <Trash2 size={15} />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="border-t border-[#30302d] px-5 py-3">
            <p className="text-[11px] text-[#85857e]">
              Showing {products.length} product
              {products.length !== 1 ? "s" : ""}
            </p>
          </div>
        </div>
      )}

      {/* ADD / EDIT PRODUCT MODAL */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-3 sm:p-5"
          onClick={closeModal}
        >
          <div
            className="w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-2xl border border-[#30302d] bg-[#181817] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* MODAL HEADER */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#30302d] bg-[#181817]/95 backdrop-blur-md px-5 sm:px-6 py-4">
              <div>
                <h2 className="text-sm font-semibold text-[#f3f1eb]">
                  {editingId ? "Edit Product" : "Add New Product"}
                </h2>

                <p className="mt-1 text-[11px] text-[#85857e]">
                  {editingId
                    ? "Update your product information."
                    : "Enter the details to add a product to your store."}
                </p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                disabled={saving}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-[#929087] hover:bg-[#222220] hover:text-white transition disabled:opacity-40"
              >
                <X size={17} />
              </button>
            </div>

            {/* FORM */}
            <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-5">
              {/* PRODUCT NAME + BRAND */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="mb-2 block text-xs font-medium text-[#aaa69a]">
                    Product Name
                  </label>

                  <input
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter product name"
                    className="w-full rounded-xl border border-[#30302d] bg-[#222220] px-3.5 py-3 text-sm text-[#f3f1eb] placeholder:text-[#77776f] outline-none focus:border-[#77776f] transition"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-medium text-[#aaa69a]">
                    Brand
                  </label>

                  <input
                    name="brand"
                    required
                    value={form.brand}
                    onChange={handleChange}
                    placeholder="Enter brand name"
                    className="w-full rounded-xl border border-[#30302d] bg-[#222220] px-3.5 py-3 text-sm text-[#f3f1eb] placeholder:text-[#77776f] outline-none focus:border-[#77776f] transition"
                  />
                </div>
              </div>

              {/* IMAGE URL */}
              <div>
                <label className="mb-2 block text-xs font-medium text-[#aaa69a]">
                  Product Image URL
                </label>

                <div className="relative">
                  <ImageIcon
                    size={15}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#77776f]"
                  />

                  <input
                    name="image"
                    type="url"
                    required
                    value={form.image}
                    onChange={handleChange}
                    placeholder="https://example.com/image.jpg"
                    className="w-full rounded-xl border border-[#30302d] bg-[#222220] py-3 pl-10 pr-3.5 text-sm text-[#f3f1eb] placeholder:text-[#77776f] outline-none focus:border-[#77776f] transition"
                  />
                </div>

                {form.image && (
                  <div className="mt-3 flex items-center gap-3 rounded-xl border border-[#30302d] bg-[#222220]/50 p-3">
                    <img
                      src={form.image}
                      alt="Product preview"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                      className="h-14 w-14 rounded-lg border border-[#30302d] object-cover"
                    />

                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[#e5e5df]">
                        Image Preview
                      </p>

                      <p className="mt-1 truncate text-[11px] text-[#85857e]">
                        {form.image}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* DESCRIPTION */}
              <div>
                <label className="mb-2 block text-xs font-medium text-[#aaa69a]">
                  Description
                </label>

                <textarea
                  name="description"
                  required
                  rows={4}
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Describe your product..."
                  className="w-full resize-none rounded-xl border border-[#30302d] bg-[#222220] px-3.5 py-3 text-sm text-[#f3f1eb] placeholder:text-[#77776f] outline-none focus:border-[#77776f] transition"
                />
              </div>

              {/* CATEGORY + STATUS */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="mb-2 block text-xs font-medium text-[#aaa69a]">
                    Category
                  </label>

                  <select
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-[#30302d] bg-[#222220] px-3.5 py-3 text-sm text-[#e5e5df] outline-none focus:border-[#77776f]"
                  >
                    {categories.map((category) => (
                      <option
                        key={category}
                        value={category}
                        className="bg-[#181817]"
                      >
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-medium text-[#aaa69a]">
                    Product Status
                  </label>

                  <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-[#30302d] bg-[#222220] px-3.5 py-3 text-sm text-[#e5e5df] outline-none focus:border-[#77776f]"
                  >
                    <option value="active" className="bg-[#181817]">
                      Active
                    </option>

                    <option value="draft" className="bg-[#181817]">
                      Draft
                    </option>
                  </select>
                </div>
              </div>

              {/* PRICING + STOCK */}
              <div>
                <p className="mb-3 text-xs font-semibold text-[#e5e5df]">
                  Pricing & Inventory
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="mb-2 block text-xs text-[#aaa69a]">
                      Selling Price (₹)
                    </label>

                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      name="price"
                      required
                      value={form.price}
                      onChange={handleChange}
                      placeholder="0.00"
                      className="w-full rounded-xl border border-[#30302d] bg-[#222220] px-3 py-3 text-sm text-[#f3f1eb] outline-none focus:border-[#77776f]"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-xs text-[#aaa69a]">
                      Original Price (₹)
                    </label>

                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      name="originalPrice"
                      value={form.originalPrice}
                      onChange={handleChange}
                      placeholder="0.00"
                      className="w-full rounded-xl border border-[#30302d] bg-[#222220] px-3 py-3 text-sm text-[#f3f1eb] outline-none focus:border-[#77776f]"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-xs text-[#aaa69a]">
                      Stock Quantity
                    </label>

                    <input
                      type="number"
                      min="0"
                      step="1"
                      name="stock"
                      required
                      value={form.stock}
                      onChange={handleChange}
                      placeholder="0"
                      className="w-full rounded-xl border border-[#30302d] bg-[#222220] px-3 py-3 text-sm text-[#f3f1eb] outline-none focus:border-[#77776f]"
                    />
                  </div>
                </div>
              </div>

              {/* FEATURED */}
              <label className="flex items-center gap-3 rounded-xl border border-[#30302d] bg-[#222220]/50 p-3.5 cursor-pointer">
                <input
                  type="checkbox"
                  name="featured"
                  checked={form.featured}
                  onChange={handleChange}
                  className="h-4 w-4 rounded accent-[#e9e6dd]"
                />

                <div>
                  <p className="text-xs font-medium text-[#e5e5df]">
                    Featured Product
                  </p>

                  <p className="mt-1 text-[11px] text-[#85857e]">
                    Highlight this product on the homepage.
                  </p>
                </div>
              </label>

              {/* FORM ACTIONS */}
              <div className="flex flex-col-reverse sm:flex-row gap-3 border-t border-[#30302d] pt-5">
                <button
                  type="button"
                  onClick={closeModal}
                  disabled={saving}
                  className="flex-1 rounded-xl border border-[#30302d] bg-[#222220] px-4 py-3 text-sm font-medium text-[#c4c1b8] hover:border-[#77776f] hover:text-white transition disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 rounded-xl bg-[#e9e6dd] px-4 py-3 text-sm font-semibold text-[#101010] hover:bg-white transition disabled:opacity-50"
                >
                  {saving
                    ? "Saving..."
                    : editingId
                      ? "Update Product"
                      : "Create Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProducts;