import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Zap,
  Truck,
  ShieldCheck,
  RotateCcw,
  Headphones,
  Cpu,
  Watch,
  Wallet,
  Sofa,
  Shirt,
  Dumbbell,
  BookOpen,
  Package,
} from "lucide-react";
import api from "../api/axios.js";
import ProductCard from "../components/ProductCard.jsx";
import Loader from "../components/Loader.jsx";

const categories = [
  { name: "Electronics", icon: Cpu },
  { name: "Wearables", icon: Watch },
  { name: "Accessories", icon: Wallet },
  { name: "Furniture", icon: Sofa },
  { name: "Clothing", icon: Shirt },
  { name: "Sports", icon: Dumbbell },
  { name: "Books", icon: BookOpen },
  { name: "Other", icon: Package },
];

const features = [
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

const Home = () => {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await api.get("/products", {
          params: { featured: "true" },
        });
        setFeatured(data.slice(0, 4));
      } catch (err) {
        // silently ignore on homepage
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-nex-radial" />
        <div
          className="absolute inset-0 bg-cover bg-center opacity-70"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600&q=80)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-transparent to-transparent" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-28">
          <span className="inline-flex items-center gap-2 border border-white/20 rounded-full px-4 py-1.5 text-xs font-medium text-slate-200 mb-6">
            <Zap size={12} className="text-gold-400" /> New arrivals every
            week
          </span>
          <h1 className="font-script text-5xl sm:text-6xl lg:text-7xl text-white max-w-2xl leading-[1.1] mb-5">
            The Shopping is here
          </h1>
          <p className="text-slate-300 max-w-md mb-8 leading-relaxed">
            Discover premium tech, accessories, and lifestyle products curated
            for those who demand excellence.
          </p>
          <div className="flex flex-wrap items-center gap-3 mb-14">
            <Link to="/products" className="btn-primary">
              Shop Now <ArrowRight size={16} />
            </Link>
            <Link
              to="/products?sort=featured"
              className="btn-outline bg-white/5"
            >
              <Zap size={15} className="text-gold-400" /> Featured Deals
            </Link>
          </div>
          <div className="flex flex-wrap gap-10">
            {[
              ["10K+", "Products"],
              ["50K+", "Customers"],
              ["4.9★", "Rating"],
            ].map(([value, label]) => (
              <div key={label}>
                <p className="text-2xl font-bold text-white">{value}</p>
                <p className="text-xs text-slate-400">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature strip */}
      <section className="border-y border-white/10 bg-ink-900 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-accent-600/15 flex items-center justify-center shrink-0">
                <Icon size={18} className="text-accent-400" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">{title}</p>
                <p className="text-xs text-slate-400">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-8">
          Explore the{" "}
          <span className="font-script text-gold-400 text-3xl sm:text-4xl">
            Catagories
          </span>
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {categories.map(({ name, icon: Icon }) => (
            <Link
              key={name}
              to={`/products?category=${name}`}
              className="group flex flex-col items-center justify-center gap-3 card-surface rounded-2xl py-8 hover:border-accent-500/60 transition"
            >
              <div className="w-12 h-12 rounded-xl bg-accent-600/15 flex items-center justify-center group-hover:bg-accent-600/30 transition">
                <Icon size={22} className="text-accent-400" />
              </div>
              <span className="text-sm font-medium text-slate-200">
                {name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Featured Products
          </h2>
          <Link
            to="/products"
            className="text-sm font-medium text-accent-400 hover:text-accent-300 flex items-center gap-1"
          >
            View all <ArrowRight size={14} />
          </Link>
        </div>
        {loading ? (
          <Loader />
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {featured.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="relative overflow-hidden rounded-3xl card-surface px-8 py-14 text-center">
          <div className="absolute inset-0 bg-nex-radial" />
          <div className="relative">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
              Join thousands of happy shoppers
            </h3>
            <p className="text-slate-400 mb-7 max-w-lg mx-auto">
              Create a free account to track orders, save favorites, and get
              early access to deals.
            </p>
            <Link to="/signup" className="btn-primary">
              Create Free Account <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;



