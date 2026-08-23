import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { LogIn, Eye, EyeOff, ShieldCheck, User as UserIcon } from "lucide-react";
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
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const result = await login(email, password);
    setLoading(false);
    if (result.success) {
      showToast("Welcome back!", "success");
      navigate(from, { replace: true });
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <div className="card-surface rounded-2xl p-8">
        <div className="text-center mb-7">
          <h1 className="text-2xl font-bold text-white mb-1">
            Sign in to your account
          </h1>
          <p className="text-sm text-slate-400">
            Welcome back to{" "}
            <span className="font-script text-gold-400">Nex·Shopy</span>
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-6">
          <button
            type="button"
            onClick={() => fillDemo("admin")}
            className="flex items-center justify-center gap-2 rounded-lg border border-accent-500 bg-accent-600/15 text-accent-300 text-sm font-medium py-2.5 hover:bg-accent-600/25 transition"
          >
            <ShieldCheck size={15} /> Admin Demo
          </button>
          <button
            type="button"
            onClick={() => fillDemo("user")}
            className="flex items-center justify-center gap-2 rounded-lg border border-white/15 text-slate-300 text-sm font-medium py-2.5 hover:border-white/30 transition"
          >
            <UserIcon size={15} /> User Demo
          </button>
        </div>

        {error && (
          <div className="bg-rose-500/15 border border-rose-500/30 text-rose-300 text-sm rounded-lg px-4 py-3 mb-5">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label-field">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input-field"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="label-field">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-field pr-10"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full"
          >
            <LogIn size={16} /> {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p className="text-center text-sm text-slate-400 mt-6">
          Don't have an account?{" "}
          <Link to="/signup" className="text-accent-400 hover:text-accent-300 font-medium">
            Sign up for free
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
