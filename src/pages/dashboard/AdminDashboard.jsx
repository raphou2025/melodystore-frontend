import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  HiOutlineUsers,
  HiOutlineShoppingBag,
  HiOutlineClipboardList,
  HiOutlineCurrencyDollar,
  HiOutlineTrendingUp,
  HiOutlineTrendingDown,
  HiOutlineShieldCheck,
} from "react-icons/hi";
import { useAuth } from "../../context/AuthContext";
import StatCard from "../../components/dashboard/StatCard";
import RecentOrders from "../../components/dashboard/RecentOrders";
import Chart from "../../components/dashboard/Chart";
import { productAPI, categoryAPI, orderAPI, authAPI } from "../../services/api";

const AdminDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalCategories: 0,
    totalOrders: 0,
    totalRevenue: 0,
    totalUsers: 0,
    monthlyGrowth: 12.5,
  });
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productsRes, categoriesRes, reportRes, usersRes] =
          await Promise.all([
            productAPI.getAll(),
            categoryAPI.getAll(),
            orderAPI.getReport(),
            authAPI.getUsers(),
          ]);

        const report = reportRes.data?.data || {};
        const users = usersRes.data?.data || [];

        setRecentOrders(report.recentOrders || []);
        setStats({
          totalProducts: productsRes.data?.data?.length || 0,
          totalCategories: categoriesRes.data?.data?.length || 0,
          totalOrders: Number(report.totalOrders || 0),
          totalRevenue: Number(report.totalRevenue || 0),
          totalUsers: users.length,
          monthlyGrowth: 12.5,
        });
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
        setRecentOrders([]);
        setStats({
          totalProducts: 0,
          totalCategories: 0,
          totalOrders: 0,
          totalRevenue: 0,
          totalUsers: 0,
          monthlyGrowth: 0,
        });
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const statCards = [
    {
      title: "Total Products",
      value: stats.totalProducts,
      icon: HiOutlineShoppingBag,
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-500/10",
    },
    {
      title: "Total Categories",
      value: stats.totalCategories,
      icon: HiOutlineClipboardList,
      color: "from-purple-500 to-pink-500",
      bgColor: "bg-purple-500/10",
    },
    {
      title: "Total Orders",
      value: stats.totalOrders,
      icon: HiOutlineClipboardList,
      color: "from-orange-500 to-red-500",
      bgColor: "bg-orange-500/10",
    },
    {
      title: "Total Revenue",
      value: `$${stats.totalRevenue.toLocaleString()}`,
      icon: HiOutlineCurrencyDollar,
      color: "from-green-500 to-emerald-500",
      bgColor: "bg-green-500/10",
    },
    {
      title: "Total Users",
      value: stats.totalUsers,
      icon: HiOutlineUsers,
      color: "from-indigo-500 to-purple-500",
      bgColor: "bg-indigo-500/10",
    },
    {
      title: "Monthly Growth",
      value: `${stats.monthlyGrowth}%`,
      icon:
        stats.monthlyGrowth > 0 ? HiOutlineTrendingUp : HiOutlineTrendingDown,
      color:
        stats.monthlyGrowth > 0
          ? "from-green-500 to-emerald-500"
          : "from-red-500 to-orange-500",
      bgColor: stats.monthlyGrowth > 0 ? "bg-green-500/10" : "bg-red-500/10",
    },
  ];

  const chartData = [
    { label: "Jan", value: 31 },
    { label: "Feb", value: 44 },
    { label: "Mar", value: 56 },
    { label: "Apr", value: 71 },
    { label: "May", value: 82 },
    { label: "Jun", value: 95 },
  ];

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-primary" />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-primary to-secondary p-6 text-white shadow-2xl dark:from-slate-900 dark:via-primary dark:to-secondary">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-white/70">
              Administration
            </p>
            <h1 className="mt-2 text-3xl font-display font-bold">
              Admin Dashboard
            </h1>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white/90 backdrop-blur-sm">
            <HiOutlineShieldCheck className="h-4 w-4" />
            {user?.role || "ADMIN"} access
          </div>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {statCards.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
          >
            <StatCard {...stat} />
          </motion.div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.5fr_0.9fr]">
        <Chart data={chartData} />

        <div className="rounded-2xl bg-white p-6 shadow-lg dark:bg-dark-card">
          <h3 className="mb-4 text-lg font-semibold text-slate-800 dark:text-slate-200">
            Quick Actions
          </h3>
          <div className="space-y-3">
            {[
              {
                title: "Add Product",
                sub: "Create a new instrument listing",
                tone: "bg-primary/5 text-primary",
              },
              {
                title: "Review Orders",
                sub: "Check latest customer purchases",
                tone: "bg-secondary/5 text-secondary",
              },
              {
                title: "Manage Users",
                sub: "Add and supervise staff accounts",
                tone: "bg-indigo-500/5 text-indigo-600",
              },
              {
                title: "Analytics",
                sub: "View growth and performance reports",
                tone: "bg-green-500/5 text-green-600",
              },
            ].map((item) => (
              <button
                key={item.title}
                className="w-full rounded-2xl border border-slate-200 p-4 text-left transition hover:border-primary/30 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
              >
                <span
                  className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ${item.tone}`}
                >
                  {item.title}
                </span>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                  {item.sub}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>

      <RecentOrders orders={recentOrders} />
    </motion.div>
  );
};

export default AdminDashboard;
