
import React from "react";
import { NavLink, Outlet } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  ClipboardList,
  Users,
} from "lucide-react";

const tabs = [
  {
    to: "/admin",
    label: "Dashboard",
    icon: LayoutDashboard,
    end: true,
  },
  {
    to: "/admin/products",
    label: "Products",
    icon: Package,
  },
  {
    to: "/admin/orders",
    label: "Orders",
    icon: ClipboardList,
  },
  {
    to: "/admin/users",
    label: "Users",
    icon: Users,
  },
];

const AdminLayout = () => {
  return (
    <div className="min-h-screen bg-[#101010]">

      {/* Admin Navigation */}
      <div className="sticky top-8 z-30 bg-[#101010]/95 backdrop-blur-md border-b border-[#30302d]">

        <div className="max-w-7xl mx-auto px-4 py-2 sm:px-6 lg:px-8">

          <nav className="flex items-center gap-1 overflow-x-auto scrollbar-hide">

            {tabs.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `relative flex items-center gap-2 px-4 py-4 text-xs sm:text-sm font-medium whitespace-nowrap transition-all duration-200 border-b-2 ${
                    isActive
                      ? "border-[#e9e6dd] text-[#f3f1eb]"
                      : "border-transparent text-[#85857e] hover:text-[#e9e6dd] hover:border-[#55554e]"
                  }`
                }
              >
                <Icon size={16} strokeWidth={1.8} />
                {label}
              </NavLink>
            ))}

          </nav>

        </div>

      </div>

      {/* Admin Page Content */}
      <main className="max-w-7xl mx-auto px-4 mt-10 sm:px-6 lg:px-8 py-6 sm:py-8">

        <Outlet />

      </main>

    </div>
  );
};

export default AdminLayout;