import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Search,
  ShoppingCart,
  Menu,
  X,
  Zap,
} from "lucide-react";

import { useAuth } from "../context/AuthContext.jsx";
import { useCart } from "../context/CartContext.jsx";

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [expanded, setExpanded] = useState(false);

  const navLinkClass = ({ isActive }) =>
    `relative text-[13px] font-medium transition-all duration-300 ${
      isActive
        ? "text-black font-semibold"
        : "text-slate-700 hover:text-black"
    }`;

  const handleSearch = (e) => {
    e.preventDefault();

    if (!searchTerm.trim()) return;

    navigate(`/products?search=${encodeURIComponent(searchTerm)}`);

    setSearchOpen(false);
    setSearchTerm("");
    setExpanded(false);
    setMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    setProfileOpen(false);
    setExpanded(false);
    navigate("/");
  };

  const handleNavigation = () => {
    setMenuOpen(false);
    setExpanded(false);
    setSearchOpen(false);
    setProfileOpen(false);
  };

  const handleMobileExpand = () => {
    setExpanded((previous) => !previous);
    setMenuOpen((previous) => !previous);
  };

  return (
    <header className="fixed top-3 sm:top-9 left-0 right-0 z-50 px-3 sm:px-5 pointer-events-none">

      {/* CENTERED FLOATING NAVBAR */}
      <div className="max-w-7xl mx-auto flex justify-center pointer-events-none">

        <div
          onMouseEnter={() => setExpanded(true)}
          onMouseLeave={() => {
            setExpanded(false);
            setMenuOpen(false);
            setSearchOpen(false);
            setProfileOpen(false);
          }}
          onFocusCapture={() => setExpanded(true)}
          className={`
            pointer-events-auto
            relative
            overflow-visible
            rounded-xl sm:rounded-full
            border border-black/10
            bg-white/75
            backdrop-blur-2xl
            shadow-[0_8px_35px_rgba(0,0,0,0.12)]
            transition-all duration-500
            ease-[cubic-bezier(0.22,1,0.36,1)]
            hover:border-black/15
            hover:bg-white/90
            ${
              expanded
                ? "w-full max-w-7xl"
                : "w-[190px] sm:w-[220px]"
            }
          `}
        >

          {/* MAIN NAVBAR ROW */}
          <div className="flex items-center justify-between h-[54px] sm:h-[50px] px-4 sm:px-6">

            {/* LOGO */}
            <Link
              to="/"
              onClick={handleNavigation}
              className="flex items-center gap-2.5 shrink-0 group"
            >
              <span
                className="
                  flex items-center justify-center
                  w-8 h-8
                  rounded-xl
                  bg-black
                  shadow-[0_0_18px_rgba(0,0,0,0.12)]
                  transition-transform duration-300
                  group-hover:rotate-12
                "
              >
                <Zap
                  size={17}
                  className="fill-white text-white"
                />
              </span>

              <span className="font-script text-xl sm:text-2xl text-black tracking-wide whitespace-nowrap">
                Nex·Shopy
              </span>
            </Link>

            {/* DESKTOP NAVIGATION */}
            <nav
              className={`
                hidden md:flex items-center gap-7 lg:gap-9
                transition-all duration-300
                ${
                  expanded
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-2 pointer-events-none"
                }
              `}
            >
              <NavLink
                to="/"
                className={navLinkClass}
                end
                onClick={handleNavigation}
              >
                Home
              </NavLink>

              <NavLink
                to="/products"
                className={navLinkClass}
                onClick={handleNavigation}
              >
                Products
              </NavLink>

              {isAdmin && (
                <NavLink
                  to="/admin"
                  onClick={handleNavigation}
                  className={({ isActive }) =>
                    `text-xs font-semibold px-4 py-2 rounded-full transition-all ${
                      isActive
                        ? "bg-black text-white"
                        : "text-slate-700 bg-black/5 hover:bg-black/10 hover:text-black"
                    }`
                  }
                >
                  Admin
                </NavLink>
              )}
            </nav>

            {/* RIGHT ACTIONS */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">

              {/* EXPANDED ACTIONS */}
              <div
                className={`
                  flex items-center gap-1.5 sm:gap-2
                  transition-all duration-300
                  ${
                    expanded
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-2 pointer-events-none w-0 overflow-hidden"
                  }
                `}
              >

                {/* SEARCH */}
                <button
                  onClick={() => setSearchOpen((previous) => !previous)}
                  className="
                    p-2.5 rounded-full
                    text-slate-700
                    hover:text-black
                    hover:bg-black/5
                    transition-all duration-300
                  "
                  aria-label="Search"
                >
                  <Search size={18} />
                </button>

                {/* CART */}
                <Link
                  to="/cart"
                  onClick={handleNavigation}
                  className="
                    relative p-2.5 rounded-full
                    text-slate-700
                    hover:text-black
                    hover:bg-black/5
                    transition-all duration-300
                  "
                  aria-label="Cart"
                >
                  <ShoppingCart size={18} />

                  {itemCount > 0 && (
                    <span
                      className="
                        absolute top-0 right-0
                        min-w-[17px] h-[17px]
                        px-1
                        rounded-full
                        bg-accent-600
                        text-white
                        text-[9px] font-bold
                        flex items-center justify-center
                        ring-2 ring-white
                      "
                    >
                      {itemCount}
                    </span>
                  )}
                </Link>

                {/* USER PROFILE */}
                {user ? (
                  <div className="relative">

                    <button
                      onClick={() => setProfileOpen((previous) => !previous)}
                      className="
                        w-8 h-8 rounded-full
                        bg-gradient-to-br from-accent-500 to-rose-500
                        flex items-center justify-center
                        text-white text-xs font-bold
                        overflow-hidden
                        ring-2 ring-black/10
                        hover:ring-black/25
                        transition-all duration-300
                      "
                      aria-label="User profile"
                    >
                      {user.avatar ? (
                        <img
                          src={user.avatar}
                          alt={user.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        user.name?.charAt(0).toUpperCase()
                      )}
                    </button>

                    {profileOpen && (
                      <>
                        <div
                          className="fixed inset-0 z-40"
                          onClick={() => setProfileOpen(false)}
                        />

                        <div
                          className="
                            absolute right-0 mt-4 w-56
                            rounded-2xl
                            border border-black/10
                            bg-white/95
                            backdrop-blur-2xl
                            shadow-[0_15px_45px_rgba(0,0,0,0.15)]
                            z-50 overflow-hidden
                            animate-in fade-in slide-in-from-top-2 duration-200
                          "
                        >
                          <div className="px-4 py-4 border-b border-black/10">
                            <p className="text-sm font-semibold text-black truncate">
                              {user.name}
                            </p>

                            <p className="text-xs text-slate-500 truncate mt-1">
                              {user.email}
                            </p>
                          </div>

                          <Link
                            to="/profile"
                            onClick={handleNavigation}
                            className="block px-4 py-3 text-sm text-slate-700 hover:text-black hover:bg-black/5 transition"
                          >
                            Profile
                          </Link>

                          <Link
                            to="/orders"
                            onClick={handleNavigation}
                            className="block px-4 py-3 text-sm text-slate-700 hover:text-black hover:bg-black/5 transition"
                          >
                            My Orders
                          </Link>

                          {isAdmin && (
                            <Link
                              to="/admin"
                              onClick={handleNavigation}
                              className="block px-4 py-3 text-sm text-slate-700 hover:text-black hover:bg-black/5 transition"
                            >
                              Admin Panel
                            </Link>
                          )}

                          <button
                            onClick={handleLogout}
                            className="
                              w-full text-left
                              px-4 py-3
                              text-sm text-rose-600
                              border-t border-black/10
                              hover:bg-rose-50
                              transition
                            "
                          >
                            Sign Out
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                ) : (
                  <div className="hidden sm:flex items-center gap-2 ml-1">

                    <Link
                      to="/login"
                      onClick={handleNavigation}
                      className="
                        px-4 py-2
                        rounded-full
                        text-xs font-medium
                        text-slate-700
                        hover:bg-black/5
                        hover:text-black
                        transition
                      "
                    >
                      Login
                    </Link>

                    <Link
                      to="/signup"
                      onClick={handleNavigation}
                      className="
                        px-4 py-2
                        rounded-full
                        bg-black
                        text-white
                        text-xs font-semibold
                        hover:bg-slate-800
                        hover:scale-[1.03]
                        transition
                      "
                    >
                      Sign Up
                    </Link>

                  </div>
                )}
              </div>

              {/* MOBILE EXPAND / COLLAPSE */}
              <button
                className="
                  md:hidden
                  p-2 rounded-full
                  text-slate-700
                  hover:text-black
                  hover:bg-black/5
                  transition
                "
                onClick={handleMobileExpand}
                aria-label={expanded ? "Collapse menu" : "Expand menu"}
              >
                {expanded ? <X size={19} /> : <Menu size={19} />}
              </button>

              {/* DESKTOP COLLAPSED INDICATOR */}
              <button
                className={`
                  hidden md:flex
                  items-center justify-center
                  w-7 h-7 rounded-full
                  text-slate-500
                  hover:bg-black/5
                  transition-all duration-300
                  ${
                    expanded
                      ? "opacity-0 w-0 overflow-hidden"
                      : "opacity-100"
                  }
                `}
                onClick={() => setExpanded(true)}
                aria-label="Expand navigation"
              >
                <Menu size={17} />
              </button>

            </div>
          </div>

          {/* SEARCH BAR */}
          <div
            className={`
              overflow-hidden
              transition-all duration-300
              ${
                expanded && searchOpen
                  ? "max-h-20 opacity-100"
                  : "max-h-0 opacity-0"
              }
            `}
          >
            <form
              onSubmit={handleSearch}
              className="px-4 sm:px-7 pb-4 pt-1 flex items-center gap-2"
            >
              <div className="relative flex-1">
                <Search
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                />

                <input
                  autoFocus={searchOpen}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search products, brands..."
                  className="
                    w-full h-10 pl-9 pr-3
                    rounded-xl
                    bg-white/70
                    border border-black/10
                    text-sm text-black
                    placeholder:text-slate-500
                    outline-none
                    focus:border-black/30
                    transition
                  "
                />
              </div>

              <button
                type="submit"
                className="
                  h-10 px-5 rounded-xl
                  bg-black text-white
                  text-xs font-semibold
                  hover:bg-slate-800 transition
                "
              >
                Search
              </button>
            </form>
          </div>

          {/* MOBILE NAVIGATION */}
          <div
            className={`
              md:hidden overflow-hidden
              transition-all duration-300
              ${
                expanded && menuOpen
                  ? "max-h-[350px] opacity-100"
                  : "max-h-0 opacity-0"
              }
            `}
          >
            <div className="px-5 pb-5 pt-2 border-t border-black/10">

              <nav className="flex flex-col gap-1">

                <NavLink
                  to="/"
                  end
                  onClick={handleNavigation}
                  className={({ isActive }) =>
                    `px-3 py-3 rounded-xl text-sm transition ${
                      isActive
                        ? "bg-black/5 text-black font-semibold"
                        : "text-slate-700 hover:bg-black/5 hover:text-black"
                    }`
                  }
                >
                  Home
                </NavLink>

                <NavLink
                  to="/products"
                  onClick={handleNavigation}
                  className={({ isActive }) =>
                    `px-3 py-3 rounded-xl text-sm transition ${
                      isActive
                        ? "bg-black/5 text-black font-semibold"
                        : "text-slate-700 hover:bg-black/5 hover:text-black"
                    }`
                  }
                >
                  Products
                </NavLink>

                {isAdmin && (
                  <NavLink
                    to="/admin"
                    onClick={handleNavigation}
                    className="
                      px-3 py-3 rounded-xl text-sm
                      text-slate-700
                      hover:bg-black/5 hover:text-black
                    "
                  >
                    Admin
                  </NavLink>
                )}

              </nav>

              {!user && (
                <div className="flex gap-2 pt-4 mt-2 border-t border-black/10">

                  <Link
                    to="/login"
                    onClick={handleNavigation}
                    className="
                      flex-1 text-center py-2.5
                      rounded-xl border border-black/15
                      text-black text-sm
                      hover:bg-black/5 transition
                    "
                  >
                    Login
                  </Link>

                  <Link
                    to="/signup"
                    onClick={handleNavigation}
                    className="
                      flex-1 text-center py-2.5
                      rounded-xl bg-black
                      text-white text-sm font-semibold
                      hover:bg-slate-800 transition
                    "
                  >
                    Sign Up
                  </Link>

                </div>
              )}

            </div>
          </div>

        </div>
      </div>
    </header>
  );
};

export default Navbar;