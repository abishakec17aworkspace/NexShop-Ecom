import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  UserPlus,
  Eye,
  EyeOff,
  ShoppingBag,
  User,
  Mail,
  Lock,
} from "lucide-react";

import { useAuth } from "../context/AuthContext.jsx";
import { useToast } from "../context/ToastContext.jsx";

const Signup = () => {
  const { register } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));

    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const name = form.name.trim();
    const email = form.email.trim();

    if (!name) {
      setError("Please enter your full name.");
      return;
    }

    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (form.password !== form.confirm) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const result = await register(name, email, form.password);

      if (result.success) {
        showToast("Account created! Welcome to NexShop.", "success");
        navigate("/");
      } else {
        setError(result.message || "Unable to create your account.");
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-[#101010] flex items-center justify-center px-4 py-12">

      <div className="w-full max-w-md">

        {/* Signup Card */}
        <div className="bg-[#181817] border border-[#30302d] rounded-2xl p-6 sm:p-8 shadow-2xl">

          {/* Header */}
          <div className="text-center mb-7">

            <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-[#222220] border border-[#383832] flex items-center justify-center">
              <ShoppingBag size={25} className="text-[#e9e6dd]" />
            </div>

            <h1 className="text-2xl font-semibold text-[#f3f1eb] mb-2">
              Create Your Account
            </h1>

            <p className="text-sm text-[#929087]">
              Join{" "}
              <span className="text-[#e9e6dd] font-medium">
                NEXSHOP
              </span>{" "}
              and start exploring.
            </p>

          </div>

          {/* Error Message */}
          {error && (
            <div
              role="alert"
              className="bg-red-500/10 border border-red-500/25 text-red-300 text-sm rounded-xl px-4 py-3 mb-5"
            >
              {error}
            </div>
          )}

          {/* Signup Form */}
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Full Name */}
            <div>

              <label className="block text-sm font-medium text-[#d5d2c9] mb-2">
                Full Name
              </label>

              <div className="relative">

                <User
                  size={17}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#85857e]"
                />

                <input
                  type="text"
                  name="name"
                  required
                  autoComplete="name"
                  value={form.name}
                  onChange={handleChange}
                  disabled={loading}
                  className="w-full bg-[#222220] border border-[#383832] rounded-xl pl-11 pr-4 py-3 text-sm text-[#f3f1eb] placeholder:text-[#77776f] outline-none focus:border-[#a9a69a] focus:ring-1 focus:ring-[#a9a69a]/30 transition disabled:opacity-50"
                  placeholder="Enter your full name"
                />

              </div>
            </div>

            {/* Email */}
            <div>

              <label className="block text-sm font-medium text-[#d5d2c9] mb-2">
                Email Address
              </label>

              <div className="relative">

                <Mail
                  size={17}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#85857e]"
                />

                <input
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  value={form.email}
                  onChange={handleChange}
                  disabled={loading}
                  className="w-full bg-[#222220] border border-[#383832] rounded-xl pl-11 pr-4 py-3 text-sm text-[#f3f1eb] placeholder:text-[#77776f] outline-none focus:border-[#a9a69a] focus:ring-1 focus:ring-[#a9a69a]/30 transition disabled:opacity-50"
                  placeholder="you@example.com"
                />

              </div>
            </div>

            {/* Password */}
            <div>

              <label className="block text-sm font-medium text-[#d5d2c9] mb-2">
                Password
              </label>

              <div className="relative">

                <Lock
                  size={17}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#85857e]"
                />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  required
                  minLength={6}
                  autoComplete="new-password"
                  value={form.password}
                  onChange={handleChange}
                  disabled={loading}
                  className="w-full bg-[#222220] border border-[#383832] rounded-xl pl-11 pr-12 py-3 text-sm text-[#f3f1eb] placeholder:text-[#77776f] outline-none focus:border-[#a9a69a] focus:ring-1 focus:ring-[#a9a69a]/30 transition disabled:opacity-50"
                  placeholder="At least 6 characters"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  disabled={loading}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#85857e] hover:text-[#e9e6dd] transition"
                >
                  {showPassword ? (
                    <EyeOff size={17} />
                  ) : (
                    <Eye size={17} />
                  )}
                </button>

              </div>
            </div>

            {/* Confirm Password */}
            <div>

              <label className="block text-sm font-medium text-[#d5d2c9] mb-2">
                Confirm Password
              </label>

              <div className="relative">

                <Lock
                  size={17}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#85857e]"
                />

                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirm"
                  required
                  autoComplete="new-password"
                  value={form.confirm}
                  onChange={handleChange}
                  disabled={loading}
                  className="w-full bg-[#222220] border border-[#383832] rounded-xl pl-11 pr-12 py-3 text-sm text-[#f3f1eb] placeholder:text-[#77776f] outline-none focus:border-[#a9a69a] focus:ring-1 focus:ring-[#a9a69a]/30 transition disabled:opacity-50"
                  placeholder="Re-enter your password"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword((value) => !value)
                  }
                  disabled={loading}
                  aria-label={
                    showConfirmPassword
                      ? "Hide confirm password"
                      : "Show confirm password"
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#85857e] hover:text-[#e9e6dd] transition"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={17} />
                  ) : (
                    <Eye size={17} />
                  )}
                </button>

              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-[#e9e6dd] hover:bg-white text-[#101010] font-semibold text-sm py-3.5 rounded-xl transition duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-[#101010]/30 border-t-[#101010] rounded-full animate-spin" />
                  Creating Account...
                </>
              ) : (
                <>
                  <UserPlus size={17} />
                  Create Account
                </>
              )}
            </button>

          </form>

          {/* Login Link */}
          <div className="mt-7 pt-5 border-t border-[#30302d] text-center">

            <p className="text-sm text-[#929087]">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-[#e9e6dd] font-medium hover:text-white transition underline underline-offset-4"
              >
                Sign In
              </Link>
            </p>

          </div>

        </div>

        {/* Footer Note */}
        <p className="text-center text-xs text-[#66665f] mt-5">
          Secure registration · NEXSHOP
        </p>

      </div>
    </div>
  );
};

export default Signup;