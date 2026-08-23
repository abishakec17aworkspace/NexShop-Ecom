import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  DollarSign,
  ClipboardList,
  Package,
  Users,
  BarChart3,
  Activity,
  AlertTriangle,
  ArrowRight,
} from "lucide-react";
import api from "../../api/axios.js";
import Loader from "../../components/Loader.jsx";

const statusColors = {
  Pending: "bg-amber-500",
  Processing: "bg-blue-500",
  Shipped: "bg-indigo-500",
  Delivered: "bg-emerald-500",
  Cancelled: "bg-rose-500",
};

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [statsRes, productsRes] = await Promise.all([
          api.get("/users/stats/dashboard"),
          api.get("/products"),
        ]);
        setStats(statsRes.data);
        setProducts(productsRes.data);
      } catch (err) {
        // ignore
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading || !stats) return <Loader full />;

  const lowStock = products
    .filter((p) => p.stock > 0 && p.stock <= 10)
    .slice(0, 3);

  const maxMonthly = Math.max(...stats.monthlyRevenue.map((m) => m.total), 1);
  const totalStatus = Object.values(stats.statusCounts).reduce(
    (a, b) => a + b,
    0
  );

  const cards = [
    {
      icon: DollarSign,
      label: "Total Revenue",
      value: `$${stats.totalRevenue.toFixed(2)}`,
      tone: "from-emerald-600/20 to-emerald-600/5 text-emerald-400",
    },
    {
      icon: ClipboardList,
      label: "Total Orders",
      value: stats.totalOrders,
      tone: "from-accent-600/20 to-accent-600/5 text-accent-400",
    },
    {
      icon: Package,
      label: "Total Products",
      value: products.length,
      tone: "from-violet-600/20 to-violet-600/5 text-violet-400",
    },
    {
      icon: Users,
      label: "Total Customers",
      value: stats.totalCustomers,
      tone: "from-rose-600/20 to-rose-600/5 text-rose-400",
    },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">
            Admin{" "}
            <span className="font-script text-gold-400 text-3xl sm:text-4xl">
              Dashboard
            </span>
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Welcome back — here's what's happening today
          </p>
        </div>
        <span className="hidden sm:flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full bg-emerald-500/15 text-emerald-400">
          <Activity size={12} /> Live
        </span>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {cards.map(({ icon: Icon, label, value, tone }) => (
          <div
            key={label}
            className={`rounded-2xl p-5 bg-gradient-to-br border border-white/10 ${tone}`}
          >
            <Icon size={20} className="mb-6" />
            <p className="text-2xl font-bold text-white">{value}</p>
            <p className="text-xs text-slate-400 mt-1">{label}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        {/* Monthly revenue chart */}
        <div className="card-surface rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-semibold text-white flex items-center gap-2">
              <BarChart3 size={16} className="text-accent-400" /> Monthly
              Revenue
            </h2>
            <span className="text-xs text-slate-500">Last 6 months</span>
          </div>
          <div className="flex items-end gap-3 h-40">
            {stats.monthlyRevenue.map((m) => (
              <div
                key={m.month}
                className="flex-1 flex flex-col items-center gap-2"
              >
                <div className="w-full flex items-end h-32">
                  <div
                    className="w-full rounded-t-md bg-gradient-to-t from-accent-600 to-accent-400 transition-all"
                    style={{
                      height: `${Math.max((m.total / maxMonthly) * 100, 3)}%`,
                    }}
                    title={`$${m.total.toFixed(2)}`}
                  />
                </div>
                <span className="text-[11px] text-slate-500">{m.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Order status breakdown */}
        <div className="card-surface rounded-2xl p-6">
          <h2 className="font-semibold text-white mb-6">Order Status</h2>
          {totalStatus === 0 ? (
            <p className="text-sm text-slate-500">No orders yet</p>
          ) : (
            <div className="space-y-4">
              {Object.entries(stats.statusCounts).map(([status, count]) => (
                <div key={status}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-slate-300">{status}</span>
                    <span className="text-slate-400">
                      {count} ({Math.round((count / totalStatus) * 100)}%)
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${statusColors[status] || "bg-accent-500"}`}
                      style={{ width: `${(count / totalStatus) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        {/* Recent orders */}
        <div className="card-surface rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-semibold text-white">Recent Orders</h2>
            <Link
              to="/admin/orders"
              className="text-xs font-medium text-accent-400 hover:text-accent-300 flex items-center gap-1"
            >
              View all <ArrowRight size={12} />
            </Link>
          </div>
          {stats.recentOrders.length === 0 ? (
            <p className="text-sm text-slate-500">No orders yet</p>
          ) : (
            <div className="space-y-3">
              {stats.recentOrders.map((order) => (
                <div
                  key={order._id}
                  className="flex items-center gap-3 bg-ink-900/50 rounded-lg p-3"
                >
                  <div className="w-9 h-9 rounded-lg bg-accent-600/20 flex items-center justify-center shrink-0">
                    <ClipboardList size={14} className="text-accent-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white truncate">
                      {order.user?.name || "Guest"}
                    </p>
                    <p className="text-xs text-slate-500 font-mono">
                      #{order._id.slice(-8)}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-bold text-white">
                      ${order.totalPrice.toFixed(2)}
                    </p>
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400">
                      {order.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Low stock alert */}
        <div className="card-surface rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-semibold text-white flex items-center gap-2">
              <AlertTriangle size={16} className="text-amber-400" /> Low
              Stock Alert
            </h2>
            <Link
              to="/admin/products"
              className="text-xs font-medium text-accent-400 hover:text-accent-300 flex items-center gap-1"
            >
              Manage <ArrowRight size={12} />
            </Link>
          </div>
          {lowStock.length === 0 ? (
            <p className="text-sm text-slate-500">All products well stocked</p>
          ) : (
            <div className="space-y-3">
              {lowStock.map((p) => (
                <div
                  key={p._id}
                  className="flex items-center gap-3 bg-ink-900/50 rounded-lg p-3"
                >
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-9 h-9 rounded-lg object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white truncate">
                      {p.name}
                    </p>
                    <p className="text-xs text-slate-500">{p.category}</p>
                  </div>
                  <span className="text-[11px] font-semibold px-2 py-1 rounded-full bg-amber-500/20 text-amber-400 shrink-0">
                    {p.stock} left
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Quick actions */}
      <div className="grid sm:grid-cols-3 gap-4">
        {[
          {
            to: "/admin/products",
            icon: Package,
            title: "Manage Products",
            desc: "Add, edit or remove products",
          },
          {
            to: "/admin/orders",
            icon: ClipboardList,
            title: "Manage Orders",
            desc: "Update order statuses",
          },
          {
            to: "/admin/users",
            icon: Users,
            title: "Manage Users",
            desc: "View and control accounts",
          },
        ].map(({ to, icon: Icon, title, desc }) => (
          <Link
            key={to}
            to={to}
            className="card-surface rounded-xl p-5 flex items-center gap-4 hover:border-accent-500/60 transition"
          >
            <div className="w-10 h-10 rounded-lg bg-accent-600/15 flex items-center justify-center shrink-0">
              <Icon size={18} className="text-accent-400" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-white">{title}</p>
              <p className="text-xs text-slate-500">{desc}</p>
            </div>
            <ArrowRight size={15} className="text-slate-500" />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
