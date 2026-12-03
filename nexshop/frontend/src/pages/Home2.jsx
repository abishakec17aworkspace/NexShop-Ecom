
import React from "react";
import { Link } from "react-router-dom";
import {
  Search,
  UserRound,
  ShoppingBag,
  Heart,
  ArrowRight,
  Truck,
  RotateCcw,
  ShieldCheck,
  Headphones,
  ChevronDown,
  Menu,
  X,
  Cpu,
  Watch,
  Wallet,
  Sofa,
  Shirt,
  Dumbbell,
  BookOpen,
  Package,
} from "lucide-react";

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

const products = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    category: "Electronics",
    price: 2499,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700&q=85",
  },
  {
    id: 2,
    name: "Classic Everyday Watch",
    category: "Wearables",
    price: 3299,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700&q=85",
  },
  {
    id: 3,
    name: "Minimal Leather Backpack",
    category: "Accessories",
    price: 1899,
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700&q=85",
  },
  {
    id: 4,
    name: "Modern Casual Sneakers",
    category: "Fashion",
    price: 2799,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700&q=85",
  },
];

const services = [
  {
    icon: Truck,
    title: "Complimentary Shipping",
    desc: "On orders over ₹2,000",
  },
  {
    icon: RotateCcw,
    title: "Easy Returns",
    desc: "7-day return policy",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payments",
    desc: "Encrypted and protected",
  },
  {
    icon: Headphones,
    title: "Customer Support",
    desc: "We're here to help",
  },
];

const Home2 = () => {
  return (
    <main className="min-h-screen bg-[#f7f6f2] text-[#242421]">

      {/* ANNOUNCEMENT BAR */}
      <div className="bg-[#252521] text-white py-2 text-center text-[10px] sm:text-xs tracking-[0.15em]">
        COMPLIMENTARY SHIPPING ON ORDERS OVER ₹2,000
      </div>

      {/* NAVBAR */}
      <header className="sticky top-0 z-50 bg-[#f7f6f2]/95 backdrop-blur-md border-b border-[#e7e5df]">
        <div className="max-w-[1500px] mx-auto px-5 md:px-10 h-[76px] flex items-center justify-between">

          {/* LOGO */}
          <Link
            to="/"
            className="text-2xl md:text-3xl font-serif tracking-[0.12em]"
          >
            NEXSHOP
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden lg:flex items-center gap-9 text-[11px] font-medium tracking-[0.12em] text-[#44443f]">
            <Link to="/products" className="hover:text-black transition">
              NEW ARRIVALS
            </Link>
            <Link to="/products?category=Electronics" className="hover:text-black transition">
              ELECTRONICS
            </Link>
            <Link to="/products?category=Clothing" className="hover:text-black transition">
              FASHION
            </Link>
            <Link to="/products?category=Accessories" className="hover:text-black transition">
              ACCESSORIES
            </Link>
            <Link to="/products" className="hover:text-black transition">
              COLLECTIONS
            </Link>
          </nav>

          {/* NAV ACTIONS */}
          <div className="flex items-center gap-5">
            <button className="hidden sm:block hover:opacity-60">
              <Search size={19} strokeWidth={1.5} />
            </button>

            <Link to="/login" className="hover:opacity-60">
              <UserRound size={19} strokeWidth={1.5} />
            </Link>

            <Link to="/cart" className="relative hover:opacity-60">
              <ShoppingBag size={20} strokeWidth={1.5} />
            </Link>

            <button className="lg:hidden">
              <Menu size={22} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="px-4 sm:px-6 lg:px-10 pt-4">
        <div className="relative max-w-[1500px] mx-auto h-[430px] sm:h-[500px] lg:h-[570px] overflow-hidden bg-[#d6d2c9]">

          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1800&q=90"
            alt="Premium NexShop collection"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/30 to-transparent" />

          <div className="relative z-10 h-full flex items-center px-7 sm:px-12 lg:px-20">
            <div className="max-w-xl text-white">

              <p className="text-[10px] sm:text-xs tracking-[0.3em] mb-5 uppercase">
                Discover the NexShop Collection
              </p>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-7xl leading-[1.1] mb-6">
                Everything You
                <br />
                Love. In One Place.
              </h1>

              <p className="text-sm sm:text-base text-white/80 max-w-md leading-7 mb-8">
                Discover thoughtfully selected products,
                modern essentials and everyday favorites
                designed to make life better.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  to="/products"
                  className="bg-white text-[#252521] px-7 py-3.5 text-[10px] tracking-[0.15em] font-semibold hover:bg-[#e8e5dc] transition flex items-center gap-3"
                >
                  SHOP COLLECTION
                  <ArrowRight size={15} />
                </Link>

                <Link
                  to="/products?sort=featured"
                  className="border border-white/70 text-white px-7 py-3.5 text-[10px] tracking-[0.15em] hover:bg-white hover:text-black transition"
                >
                  EXPLORE PRODUCTS
                </Link>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* CATEGORY + FEATURED PRODUCTS */}
      <section className="max-w-[1500px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-20">

        <div className="grid grid-cols-1 lg:grid-cols-[190px_1fr] gap-10 lg:gap-12">

          {/* CATEGORY SIDEBAR */}
          <aside>
            <h2 className="font-serif text-xl mb-7">
              Shop by Category
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-1 gap-4 lg:gap-5">
              {categories.map(({ name, icon: Icon }) => (
                <Link
                  key={name}
                  to={`/products?category=${name}`}
                  className="group flex items-center gap-3 text-xs text-[#77766f] hover:text-black transition"
                >
                  <Icon
                    size={15}
                    strokeWidth={1.5}
                    className="lg:hidden"
                  />
                  <span>{name}</span>
                </Link>
              ))}
            </div>

            <Link
              to="/products"
              className="hidden lg:inline-flex items-center gap-2 mt-10 text-[10px] font-semibold tracking-widest border-b border-black pb-1"
            >
              VIEW ALL
              <ArrowRight size={12} />
            </Link>
          </aside>

          {/* PRODUCT GRID */}
          <div>

            <div className="flex items-center justify-between mb-7">
              <div>
                <p className="text-[10px] tracking-[0.2em] text-[#8c8a82] mb-2">
                  CURATED FOR YOU
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl">
                  Featured Collection
                </h2>
              </div>

              <Link
                to="/products"
                className="flex items-center gap-2 text-[10px] tracking-widest font-semibold hover:opacity-50 transition"
              >
                VIEW ALL
                <ArrowRight size={14} />
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">

              {products.map((product) => (
                <div key={product.id} className="group min-w-0">

                  {/* PRODUCT IMAGE */}
                  <div className="relative overflow-hidden bg-[#ebe9e2] aspect-[4/5]">

                    <Link to="/products">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </Link>

                    <button
                      className="absolute top-3 right-3 bg-white/90 rounded-full p-2 hover:bg-black hover:text-white transition"
                      aria-label="Add to wishlist"
                    >
                      <Heart size={15} strokeWidth={1.5} />
                    </button>

                    <span className="absolute bottom-3 left-3 bg-white px-2 py-1 text-[9px] tracking-wider">
                      FEATURED
                    </span>

                  </div>

                  {/* PRODUCT DETAILS */}
                  <div className="pt-3">
                    <p className="text-[9px] uppercase tracking-widest text-[#96948b] mb-1">
                      {product.category}
                    </p>

                    <Link
                      to="/products"
                      className="block text-xs sm:text-sm font-medium text-[#292923] truncate hover:underline"
                    >
                      {product.name}
                    </Link>

                    <p className="text-xs mt-2 font-medium">
                      ₹{product.price.toLocaleString("en-IN")}
                    </p>
                  </div>

                </div>
              ))}

            </div>
          </div>
        </div>
      </section>

      {/* SERVICE STRIP */}
      <section className="border-y border-[#e4e2da] bg-[#efeee8]">
        <div className="max-w-[1500px] mx-auto px-5 sm:px-8 lg:px-12 py-8 grid grid-cols-2 lg:grid-cols-4 gap-7">

          {services.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex items-center gap-3 sm:gap-4">

              <Icon
                size={21}
                strokeWidth={1.3}
                className="text-[#65645d] shrink-0"
              />

              <div>
                <h3 className="text-[10px] sm:text-xs font-semibold mb-1">
                  {title}
                </h3>
                <p className="text-[9px] sm:text-[10px] text-[#85837b]">
                  {desc}
                </p>
              </div>

            </div>
          ))}

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#252521] text-white">

        <div className="max-w-[1500px] mx-auto px-6 sm:px-10 py-14">

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

            <div>
              <h2 className="font-serif text-3xl tracking-widest mb-4">
                NEXSHOP
              </h2>
              <p className="text-xs text-white/50 leading-7 max-w-xs">
                Discover a better way to shop.
                Quality products, everyday essentials
                and everything you need in one place.
              </p>
            </div>

            <div>
              <h3 className="text-xs tracking-widest mb-5">
                EXPLORE
              </h3>
              <div className="flex flex-col gap-3 text-xs text-white/50">
                <Link to="/products">All Products</Link>
                <Link to="/products?sort=featured">Featured Products</Link>
                <Link to="/products?category=Electronics">Electronics</Link>
                <Link to="/products?category=Clothing">Fashion</Link>
              </div>
            </div>

            <div>
              <h3 className="text-xs tracking-widest mb-5">
                CUSTOMER SERVICE
              </h3>
              <div className="flex flex-col gap-3 text-xs text-white/50">
                <Link to="/orders">My Orders</Link>
                <Link to="/cart">Shopping Cart</Link>
                <Link to="/login">My Account</Link>
              </div>
            </div>

            <div>
              <h3 className="text-xs tracking-widest mb-5">
                STAY CONNECTED
              </h3>
              <p className="text-xs text-white/50 leading-6 mb-4">
                Discover new collections and exclusive offers.
              </p>
              <Link
                to="/signup"
                className="inline-flex items-center gap-2 border-b border-white/60 pb-2 text-xs"
              >
                JOIN NEXSHOP
                <ArrowRight size={14} />
              </Link>
            </div>

          </div>

          <div className="border-t border-white/10 mt-12 pt-6 flex flex-col sm:flex-row justify-between gap-3 text-[10px] text-white/40">
            <p>© 2026 NEXSHOP. ALL RIGHTS RESERVED.</p>
            <p>DESIGNED FOR EVERYDAY DISCOVERY.</p>
          </div>

        </div>
      </footer>

    </main>
  );
};

export default Home2;
