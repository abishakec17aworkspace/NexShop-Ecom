import React from "react";
import { Link } from "react-router-dom";
import { Zap, Heart, Github, Instagram, Mail } from "lucide-react";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-white/10 bg-nex-radial bg-ink-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-white">
                <Zap size={16} className="fill-ink-950 text-ink-950" />
              </span>
              <span className="font-script text-2xl text-gold-400">
                Nex·Shopy
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              Premium e-commerce platform built for the future. Discover
              cutting-edge products at competitive prices.
            </p>
            <div className="flex gap-3 mt-5">
              {[Heart, Github, Instagram, Mail].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg border border-white/15 flex items-center justify-center text-slate-300 hover:border-accent-400 hover:text-accent-300 transition"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white tracking-wide mb-4">
              SHOP
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link to="/products" className="hover:text-accent-300">
                  Products
                </Link>
              </li>
              <li>
                <Link
                  to="/products?category=Electronics"
                  className="hover:text-accent-300"
                >
                  Electronics
                </Link>
              </li>
              <li>
                <Link
                  to="/products?category=Accessories"
                  className="hover:text-accent-300"
                >
                  Accessories
                </Link>
              </li>
              <li>
                <Link
                  to="/products?category=Wearables"
                  className="hover:text-accent-300"
                >
                  Wearables
                </Link>
              </li>
              <li>
                <Link
                  to="/products?category=Furniture"
                  className="hover:text-accent-300"
                >
                  Furniture
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white tracking-wide mb-4">
              ACCOUNT
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link to="/profile" className="hover:text-accent-300">
                  Profile
                </Link>
              </li>
              <li>
                <Link to="/orders" className="hover:text-accent-300">
                  Orders
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-accent-300">
                  Cart
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-accent-300">
                  Login
                </Link>
              </li>
              <li>
                <Link to="/signup" className="hover:text-accent-300">
                  Sign Up
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {year} NexShop. All rights reserved.</p>
          <p>Built with ♥ using MERN Stack</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
