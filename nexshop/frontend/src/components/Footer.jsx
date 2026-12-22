import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full mt-auto bg-[#171717] text-white border-t border-white/[0.06]">

      <div className="max-w-[1500px] mx-auto px-6 sm:px-10 py-14">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* BRAND */}
          <div>

            <h2 className="font-serif text-3xl tracking-widest mb-4 text-white">
              NEXSHOP
            </h2>

            <p className="text-xs text-[#85857e] leading-7 max-w-xs">
              Discover a better way to shop.
              Quality products, everyday essentials
              and everything you need in one place.
            </p>

          </div>

          {/* EXPLORE */}
          <div>

            <h3 className="text-xs tracking-widest mb-5 text-[#e5e5df]">
              EXPLORE
            </h3>

            <div className="flex flex-col gap-3 text-xs text-[#85857e]">

              <Link
                to="/products"
                className="hover:text-white transition"
              >
                All Products
              </Link>

              <Link
                to="/products?sort=featured"
                className="hover:text-white transition"
              >
                Featured Products
              </Link>

              <Link
                to="/products?category=Electronics"
                className="hover:text-white transition"
              >
                Electronics
              </Link>

              <Link
                to="/products?category=Clothing"
                className="hover:text-white transition"
              >
                Fashion
              </Link>

            </div>

          </div>

          {/* CUSTOMER SERVICE */}
          <div>

            <h3 className="text-xs tracking-widest mb-5 text-[#e5e5df]">
              CUSTOMER SERVICE
            </h3>

            <div className="flex flex-col gap-3 text-xs text-[#85857e]">

              <Link
                to="/orders"
                className="hover:text-white transition"
              >
                My Orders
              </Link>

              <Link
                to="/cart"
                className="hover:text-white transition"
              >
                Shopping Cart
              </Link>

              <Link
                to="/login"
                className="hover:text-white transition"
              >
                My Account
              </Link>

            </div>

          </div>

          {/* STAY CONNECTED */}
          <div>

            <h3 className="text-xs tracking-widest mb-5 text-[#e5e5df]">
              STAY CONNECTED
            </h3>

            <p className="text-xs text-[#85857e] leading-6 mb-4">
              Discover new collections and exclusive offers.
            </p>

            <Link
              to="/signup"
              className="inline-flex items-center gap-2 border-b border-white/30 pb-2 text-xs text-[#e5e5df] hover:border-white hover:text-white transition"
            >
              JOIN NEXSHOP

              <ArrowRight size={14} />
            </Link>

          </div>

        </div>

        {/* COPYRIGHT */}
        <div className="border-t border-white/[0.08] mt-12 pt-6 flex flex-col sm:flex-row justify-between gap-3 text-[10px] text-[#686860]">

          <p>
            © {year} NEXSHOP. ALL RIGHTS RESERVED.
          </p>

          <p>
            DESIGNED FOR EVERYDAY DISCOVERY.
          </p>

        </div>

      </div>

    </footer>
  );
};

export default Footer;