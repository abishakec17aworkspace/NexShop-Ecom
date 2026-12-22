import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  LogIn,
  Eye,
  EyeOff,
  ShieldCheck,
  User as UserIcon,
  ShoppingBag,
} from "lucide-react";

import { useAuth } from "../context/AuthContext.jsx";
import { useToast } from "../context/ToastContext.jsx";

const Login = () => {
  const { login } = useAuth();
  const { showToast } = useToast();

  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const from = location.state?.from?.pathname || "/";

  const fillDemo = (type) => {
    if (type === "admin") {
      setEmail("admin@nexshop.com");
      setPassword("admin123");
    } else {
      setEmail("user@nexshop.com");
      setPassword("user1234");
    }

    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const result = await login(email, password);

      if (result.success) {
        showToast("Welcome back!", "success");
        navigate(from, { replace: true });
      } else {
        setError(result.message || "Invalid email or password.");
      }
    } catch (err) {
      setError("Unable to sign in. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-[#101010] flex items-center justify-center px-4 py-12">

      <div className="w-full max-w-md">

        {/* Login Card */}
        <div className="bg-[#181817] border border-[#30302d] rounded-2xl p-6 sm:p-8 shadow-2xl">

          {/* Header */}
          <div className="text-center mb-7">

            <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-[#222220] border border-[#383832] flex items-center justify-center">
              <ShoppingBag size={25} className="text-[#e9e6dd]" />
            </div>

            <h1 className="text-2xl font-semibold text-[#f3f1eb] mb-2">
              Welcome Back
            </h1>

            <p className="text-sm text-[#929087]">
              Sign in to continue shopping at{" "}
              <span className="text-[#e9e6dd] font-medium">
                NEXSHOP
              </span>
            </p>

          </div>

          {/* Demo Accounts */}
          <div className="mb-6">

            <p className="text-xs uppercase tracking-wider text-[#85857e] font-medium mb-3">
              Quick Demo Access
            </p>

            <div className="grid grid-cols-2 gap-3">

              <button
                type="button"
                onClick={() => fillDemo("admin")}
                disabled={loading}
                className="flex items-center justify-center gap-2 rounded-xl border border-[#45443e] bg-[#222220] text-[#e9e6dd] text-sm font-medium py-3 hover:bg-[#2c2c28] hover:border-[#77776f] transition disabled:opacity-50"
              >
                <ShieldCheck size={16} />
                Admin
              </button>

              <button
                type="button"
                onClick={() => fillDemo("user")}
                disabled={loading}
                className="flex items-center justify-center gap-2 rounded-xl border border-[#45443e] bg-[#222220] text-[#e9e6dd] text-sm font-medium py-3 hover:bg-[#2c2c28] hover:border-[#77776f] transition disabled:opacity-50"
              >
                <UserIcon size={16} />
                Customer
              </button>

            </div>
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

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Email */}
            <div>

              <label className="block text-sm font-medium text-[#d5d2c9] mb-2">
                Email Address
              </label>

              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
                className="w-full bg-[#222220] border border-[#383832] rounded-xl px-4 py-3 text-sm text-[#f3f1eb] placeholder:text-[#77776f] outline-none focus:border-[#a9a69a] focus:ring-1 focus:ring-[#a9a69a]/30 transition disabled:opacity-50"
                placeholder="you@example.com"
              />

            </div>

            {/* Password */}
            <div>

              <label className="block text-sm font-medium text-[#d5d2c9] mb-2">
                Password
              </label>

              <div className="relative">

                <input
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={loading}
                  className="w-full bg-[#222220] border border-[#383832] rounded-xl px-4 py-3 pr-12 text-sm text-[#f3f1eb] placeholder:text-[#77776f] outline-none focus:border-[#a9a69a] focus:ring-1 focus:ring-[#a9a69a]/30 transition disabled:opacity-50"
                  placeholder="Enter your password"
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

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-[#e9e6dd] hover:bg-white text-[#101010] font-semibold text-sm py-3.5 rounded-xl transition duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-[#101010]/30 border-t-[#101010] rounded-full animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  <LogIn size={17} />
                  Sign In
                </>
              )}
            </button>

          </form>

          {/* Signup Link */}
          <div className="mt-7 pt-5 border-t border-[#30302d] text-center">

            <p className="text-sm text-[#929087]">
              Don't have an account?{" "}
              <Link
                to="/signup"
                className="text-[#e9e6dd] font-medium hover:text-white transition underline underline-offset-4"
              >
                Create Account
              </Link>
            </p>

          </div>

        </div>

        {/* Footer Note */}
        <p className="text-center text-xs text-[#66665f] mt-5">
          Secure sign-in · NEXSHOP
        </p>

      </div>
    </div>
  );
};

export default Login;