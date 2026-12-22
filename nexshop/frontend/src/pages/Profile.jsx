import React, { useState } from "react";
import {
  User,
  Save,
  MapPin,
  Mail,
  Phone,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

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

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name.trim()) {
      showToast("Please enter your full name", "error");
      return;
    }

    try {
      setSaving(true);

      const result = await updateProfile({
        name: form.name.trim(),
        phone: form.phone.trim(),
        address: {
          street: form.street.trim(),
          city: form.city.trim(),
          state: form.state.trim(),
          zip: form.zip.trim(),
          country: form.country.trim(),
        },
      });

      if (result?.success) {
        showToast("Profile updated successfully", "success");
      } else {
        showToast(
          result?.message || "Unable to update profile",
          "error"
        );
      }
    } catch (error) {
      showToast(
        error.response?.data?.message ||
          "Something went wrong. Please try again.",
        "error"
      );
    } finally {
      setSaving(false);
    }
  };

  const initial = user?.name?.trim()?.charAt(0)?.toUpperCase() || "U";

  const inputClass =
    "w-full rounded-lg border border-[#30302d] bg-[#222220] px-4 py-3 text-sm text-[#f3f1eb] outline-none placeholder:text-[#77776f] transition focus:border-[#85857e] focus:ring-1 focus:ring-[#85857e]/20 disabled:cursor-not-allowed disabled:opacity-60";

  const labelClass =
    "mb-2 block text-xs font-semibold tracking-wide text-[#aaa69a]";

  return (
    <div className="min-h-screen bg-[#101010] px-4 py-8 text-[#f3f1eb] sm:px-6 sm:py-10 lg:px-8">
      <div className="mx-auto max-w-3xl">
        {/* Page Heading */}
        <div className="mb-8">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#929087]">
            Account Settings
          </p>

          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            My Profile
          </h1>

          <p className="mt-2 text-sm text-[#929087]">
            Manage your personal information and default delivery address.
          </p>
        </div>

        {/* Profile Header */}
        <div className="mb-6 flex flex-wrap items-center gap-4 rounded-2xl border border-[#30302d] bg-[#181817] p-5 sm:p-6">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#e9e6dd] text-2xl font-bold text-[#101010]">
            {initial}
          </div>

          <div className="min-w-0 flex-1">
            <h2 className="truncate text-lg font-bold text-[#f3f1eb] sm:text-xl">
              {user?.name || "User"}
            </h2>

            <p className="mt-1 flex items-center gap-2 break-all text-sm text-[#929087]">
              <Mail size={14} className="shrink-0" />
              {user?.email || "Email unavailable"}
            </p>
          </div>

          {user?.role === "admin" && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#77776f]/30 bg-[#222220] px-3 py-1.5 text-xs font-semibold text-[#e9e6dd]">
              <ShieldCheck size={13} />
              Admin
            </span>
          )}
        </div>

        {/* Profile Form */}
        <form
          onSubmit={handleSubmit}
          className="overflow-hidden rounded-2xl border border-[#30302d] bg-[#181817]"
        >
          {/* Personal Information */}
          <div className="p-5 sm:p-6">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#222220]">
                <User size={17} className="text-[#e9e6dd]" />
              </div>

              <div>
                <h3 className="text-sm font-semibold text-[#f3f1eb]">
                  Personal Information
                </h3>
                <p className="mt-0.5 text-xs text-[#85857e]">
                  Your basic account details
                </p>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className={labelClass}>
                  Full Name
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className={inputClass}
                  required
                  disabled={saving}
                />
              </div>

              <div>
                <label htmlFor="phone" className={labelClass}>
                  Phone Number
                </label>

                <div className="relative">
                  <Phone
                    size={15}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#77776f]"
                  />

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className={`${inputClass} pl-10`}
                    disabled={saving}
                  />
                </div>
              </div>
            </div>

            <div className="mt-5">
              <label className={labelClass}>Email Address</label>

              <div className="flex items-center gap-3 rounded-lg border border-[#30302d] bg-[#222220]/60 px-4 py-3">
                <Mail size={15} className="shrink-0 text-[#77776f]" />

                <span className="break-all text-sm text-[#929087]">
                  {user?.email || "Email unavailable"}
                </span>

                <span className="ml-auto shrink-0 text-[10px] font-semibold uppercase tracking-wide text-[#77776f]">
                  Account
                </span>
              </div>
            </div>
          </div>

          <div className="border-t border-[#30302d]" />

          {/* Address Information */}
          <div className="p-5 sm:p-6">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#222220]">
                <MapPin size={17} className="text-[#e9e6dd]" />
              </div>

              <div>
                <h3 className="text-sm font-semibold text-[#f3f1eb]">
                  Default Address
                </h3>
                <p className="mt-0.5 text-xs text-[#85857e]">
                  Your preferred delivery location
                </p>
              </div>
            </div>

            <div className="space-y-5">
              <div>
                <label htmlFor="street" className={labelClass}>
                  Street Address
                </label>

                <input
                  id="street"
                  name="street"
                  type="text"
                  value={form.street}
                  onChange={handleChange}
                  placeholder="House number, street name"
                  className={inputClass}
                  disabled={saving}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="city" className={labelClass}>
                    City
                  </label>

                  <input
                    id="city"
                    name="city"
                    type="text"
                    value={form.city}
                    onChange={handleChange}
                    placeholder="Enter city"
                    className={inputClass}
                    disabled={saving}
                  />
                </div>

                <div>
                  <label htmlFor="state" className={labelClass}>
                    State
                  </label>

                  <input
                    id="state"
                    name="state"
                    type="text"
                    value={form.state}
                    onChange={handleChange}
                    placeholder="Enter state"
                    className={inputClass}
                    disabled={saving}
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="zip" className={labelClass}>
                    PIN Code
                  </label>

                  <input
                    id="zip"
                    name="zip"
                    type="text"
                    inputMode="numeric"
                    value={form.zip}
                    onChange={handleChange}
                    placeholder="Enter PIN code"
                    className={inputClass}
                    disabled={saving}
                  />
                </div>

                <div>
                  <label htmlFor="country" className={labelClass}>
                    Country
                  </label>

                  <input
                    id="country"
                    name="country"
                    type="text"
                    value={form.country}
                    onChange={handleChange}
                    placeholder="Enter country"
                    className={inputClass}
                    disabled={saving}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Form Footer */}
          <div className="flex flex-col-reverse gap-3 border-t border-[#30302d] bg-[#151514] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p className="flex items-center gap-2 text-xs text-[#85857e]">
              <CheckCircle2 size={14} />
              Your information is kept with your account.
            </p>

            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#e9e6dd] px-5 py-3 text-sm font-bold text-[#101010] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Save size={16} />
              {saving ? "Saving Changes..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Profile;