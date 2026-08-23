import React, { useState } from "react";
import { User, Save, MapPin, Mail, Phone } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";
import { useToast } from "../context/ToastContext.jsx";

const Profile = () => {
  const { user, updateProfile } = useAuth();
  const { showToast } = useToast();
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || "",
    phone: user?.phone || "",
    street: user?.address?.street || "",
    city: user?.address?.city || "",
    state: user?.address?.state || "",
    zip: user?.address?.zip || "",
    country: user?.address?.country || "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const result = await updateProfile({
      name: form.name,
      phone: form.phone,
      address: {
        street: form.street,
        city: form.city,
        state: form.state,
        zip: form.zip,
        country: form.country,
      },
    });
    setSaving(false);
    if (result.success) {
      showToast("Profile updated successfully", "success");
    } else {
      showToast(result.message, "error");
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent-500 to-rose-500 flex items-center justify-center text-white text-2xl font-bold">
          {user?.name?.charAt(0).toUpperCase()}
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white">{user?.name}</h1>
          <p className="text-sm text-slate-400 flex items-center gap-1.5">
            <Mail size={13} /> {user?.email}
          </p>
        </div>
        {user?.role === "admin" && (
          <span className="ml-auto text-xs font-semibold px-3 py-1.5 rounded-full bg-accent-600/20 text-accent-300">
            Admin
          </span>
        )}
      </div>

      <form onSubmit={handleSubmit} className="card-surface rounded-2xl p-6 space-y-6">
        <div>
          <h2 className="font-semibold text-white mb-4 flex items-center gap-2">
            <User size={16} className="text-accent-400" /> Personal
            Information
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="label-field">Full Name</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                className="input-field"
              />
            </div>
            <div>
              <label className="label-field">Phone</label>
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                className="input-field"
                placeholder="+1 (555) 000-0000"
              />
            </div>
          </div>
        </div>

        <div>
          <h2 className="font-semibold text-white mb-4 flex items-center gap-2">
            <MapPin size={16} className="text-accent-400" /> Default Address
          </h2>
          <div className="space-y-4">
            <div>
              <label className="label-field">Street Address</label>
              <input
                name="street"
                value={form.street}
                onChange={handleChange}
                className="input-field"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label-field">City</label>
                <input
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  className="input-field"
                />
              </div>
              <div>
                <label className="label-field">State</label>
                <input
                  name="state"
                  value={form.state}
                  onChange={handleChange}
                  className="input-field"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label-field">ZIP Code</label>
                <input
                  name="zip"
                  value={form.zip}
                  onChange={handleChange}
                  className="input-field"
                />
              </div>
              <div>
                <label className="label-field">Country</label>
                <input
                  name="country"
                  value={form.country}
                  onChange={handleChange}
                  className="input-field"
                />
              </div>
            </div>
          </div>
        </div>

        <button type="submit" disabled={saving} className="btn-primary">
          <Save size={16} /> {saving ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </div>
  );
};

export default Profile;
