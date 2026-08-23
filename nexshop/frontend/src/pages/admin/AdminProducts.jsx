import React, { useEffect, useState } from "react";
import { Eye, Pencil, Trash2, Plus, X } from "lucide-react";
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

const AdminProducts = () => {
  const { showToast } = useToast();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/products");
      setProducts(data);
    } catch (err) {
      showToast(getApiErrorMessage(err), "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const openAddModal = () => {
    setEditingId(null);
    setForm(emptyForm);
    setModalOpen(true);
  };

  const openEditModal = (p) => {
    setEditingId(p._id);
    setForm({
      name: p.name,
      brand: p.brand,
      category: p.category,
      description: p.description,
      image: p.image,
      price: p.price,
      originalPrice: p.originalPrice || "",
      stock: p.stock,
      featured: p.featured,
      status: p.status,
    });
    setModalOpen(true);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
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
        showToast("Product updated", "success");
      } else {
        await api.post("/products", payload);
        showToast("Product created", "success");
      }
      setModalOpen(false);
      fetchProducts();
    } catch (err) {
      showToast(getApiErrorMessage(err), "error");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product? This cannot be undone.")) return;
    try {
      await api.delete(`/products/${id}`);
      showToast("Product deleted", "success");
      setProducts((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      showToast(getApiErrorMessage(err), "error");
    }
  };

  if (loading) return <Loader full />;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Product Management</h1>
          <p className="text-sm text-slate-400">{products.length} products</p>
        </div>
        <button onClick={openAddModal} className="btn-primary">
          <Plus size={16} /> Add Product
        </button>
      </div>

      <div className="card-surface rounded-2xl overflow-hidden overflow-x-auto">
        <table className="w-full text-sm min-w-[800px]">
          <thead>
            <tr className="border-b border-white/10 text-left text-xs uppercase tracking-wide text-slate-500">
              <th className="px-5 py-3 font-medium">#</th>
              <th className="px-5 py-3 font-medium">Product</th>
              <th className="px-5 py-3 font-medium">Category</th>
              <th className="px-5 py-3 font-medium">Price</th>
              <th className="px-5 py-3 font-medium">Stock</th>
              <th className="px-5 py-3 font-medium">Rating</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p, idx) => (
              <tr
                key={p._id}
                className="border-b border-white/5 last:border-0 hover:bg-white/[0.02]"
              >
                <td className="px-5 py-3 text-slate-500">{idx + 1}</td>
                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-10 h-10 rounded-lg object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-medium text-white truncate max-w-[180px]">
                        {p.name}
                      </p>
                      <p className="text-xs text-slate-500">{p.brand}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3">
                  <span className="text-xs font-medium px-2.5 py-1 rounded-md bg-accent-600/15 text-accent-300">
                    {p.category}
                  </span>
                </td>
                <td className="px-5 py-3">
                  <p className="font-semibold text-white">
                    ${p.price.toFixed(2)}
                  </p>
                  {p.originalPrice > p.price && (
                    <p className="text-xs text-slate-500 line-through">
                      ${p.originalPrice.toFixed(2)}
                    </p>
                  )}
                </td>
                <td className="px-5 py-3">
                  <span
                    className={
                      p.stock <= 10
                        ? "text-amber-400 font-semibold"
                        : "text-emerald-400 font-semibold"
                    }
                  >
                    {p.stock}
                  </span>
                </td>
                <td className="px-5 py-3">
                  <StarRating rating={p.rating} showCount count={p.numReviews} />
                </td>
                <td className="px-5 py-3">
                  <div className="flex gap-1.5 flex-wrap">
                    {p.featured && (
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-gold-400/20 text-gold-400">
                        Featured
                      </span>
                    )}
                    <span
                      className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                        p.status === "active"
                          ? "bg-emerald-500/20 text-emerald-400"
                          : "bg-slate-500/20 text-slate-400"
                      }`}
                    >
                      {p.status === "active" ? "Active" : "Draft"}
                    </span>
                  </div>
                </td>
                <td className="px-5 py-3">
                  <div className="flex items-center justify-end gap-2">
                    <a
                      href={`/products/${p._id}`}
                      target="_blank"
                      rel="noreferrer"
                      className="p-1.5 text-slate-400 hover:text-white"
                    >
                      <Eye size={15} />
                    </a>
                    <button
                      onClick={() => openEditModal(p)}
                      className="p-1.5 text-slate-400 hover:text-accent-400"
                    >
                      <Pencil size={15} />
                    </button>
                    <button
                      onClick={() => handleDelete(p._id)}
                      className="p-1.5 text-slate-400 hover:text-rose-400"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="card-surface rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto bg-ink-900">
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 sticky top-0 bg-ink-900 z-10">
              <h2 className="font-bold text-white">
                {editingId ? "Edit Product" : "Add Product"}
              </h2>
              <button
                onClick={() => setModalOpen(false)}
                className="text-slate-400 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label-field">Product Name</label>
                  <input
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="label-field">Brand</label>
                  <input
                    name="brand"
                    required
                    value={form.brand}
                    onChange={handleChange}
                    className="input-field"
                  />
                </div>
              </div>

              <div>
                <label className="label-field">Image URL</label>
                <input
                  name="image"
                  required
                  value={form.image}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="https://..."
                />
              </div>

              <div>
                <label className="label-field">Description</label>
                <textarea
                  name="description"
                  required
                  rows={3}
                  value={form.description}
                  onChange={handleChange}
                  className="input-field resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label-field">Category</label>
                  <select
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    className="input-field"
                  >
                    {categories.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="label-field">Status</label>
                  <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                    className="input-field"
                  >
                    <option value="active">Active</option>
                    <option value="draft">Draft</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="label-field">Price</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    name="price"
                    required
                    value={form.price}
                    onChange={handleChange}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="label-field">Original Price</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    name="originalPrice"
                    value={form.originalPrice}
                    onChange={handleChange}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="label-field">Stock</label>
                  <input
                    type="number"
                    min="0"
                    name="stock"
                    required
                    value={form.stock}
                    onChange={handleChange}
                    className="input-field"
                  />
                </div>
              </div>

              <label className="flex items-center gap-2 text-sm text-slate-300">
                <input
                  type="checkbox"
                  name="featured"
                  checked={form.featured}
                  onChange={handleChange}
                  className="rounded accent-accent-500"
                />
                Mark as Featured
              </label>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="btn-outline flex-1"
                >
                  Cancel
                </button>
                <button type="submit" disabled={saving} className="btn-primary flex-1">
                  {saving ? "Saving..." : editingId ? "Update Product" : "Create Product"}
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
