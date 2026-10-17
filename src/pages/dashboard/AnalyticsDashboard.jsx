import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  HiOutlineChartBar,
  HiOutlineClipboardList,
  HiOutlineCurrencyDollar,
  HiOutlineShoppingBag,
  HiOutlineTrendingUp,
  HiOutlineTruck,
  HiOutlineUsers,
} from "react-icons/hi";
import Chart from "../../components/dashboard/Chart";
import RecentOrders from "../../components/dashboard/RecentOrders";
import { authAPI, categoryAPI, orderAPI, productAPI } from "../../services/api";

const AnalyticsDashboard = () => {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalCategories: 0,
    totalOrders: 0,
    totalRevenue: 0,
    averageOrderValue: 0,
    pendingOrders: 0,
    shippedOrders: 0,
    deliveredOrders: 0,
    totalUsers: 0,
  });
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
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
          averageOrderValue: Number(report.averageOrderValue || 0),
          pendingOrders: Number(report.pendingOrders || 0),
          shippedOrders: Number(report.shippedOrders || 0),
          deliveredOrders: Number(report.deliveredOrders || 0),
          totalUsers: users.length,
        });
      } catch (error) {
        console.error("Error fetching analytics data:", error);
        setRecentOrders([]);
        setStats({
          totalProducts: 0,
          totalCategories: 0,
          totalOrders: 0,
          totalRevenue: 0,
          averageOrderValue: 0,
          pendingOrders: 0,
          shippedOrders: 0,
          deliveredOrders: 0,
          totalUsers: 0,
        });
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  const chartData = useMemo(
    () => [
      { label: "Pending", value: stats.pendingOrders },
      { label: "Shipped", value: stats.shippedOrders },
      { label: "Delivered", value: stats.deliveredOrders },
      {
        label: "Revenue",
        value: Math.max(1, Math.round(stats.totalRevenue / 100)),
      },
    ],
    [stats],
  );

  const summaryCards = [
    {
      title: "Gross Revenue",
      value: `$${stats.totalRevenue.toLocaleString()}`,
      change: "+14.8%",
      icon: HiOutlineCurrencyDollar,
      tone: "from-emerald-500 to-green-500",
    },
    {
      title: "Orders",
      value: stats.totalOrders,
      change: "+8.2%",
      icon: HiOutlineClipboardList,
      tone: "from-orange-500 to-amber-500",
    },
    {
      title: "Delivered",
      value: stats.deliveredOrders,
      change: "+12.4%",
      icon: HiOutlineTruck,
      tone: "from-sky-500 to-cyan-500",
    },
    {
      title: "Avg Order",
      value: `$${stats.averageOrderValue.toLocaleString(undefined, {
        maximumFractionDigits: 2,
      })}`,
      change: "+4.1%",
      icon: HiOutlineTrendingUp,
      tone: "from-violet-500 to-purple-500",
    },
  ];

  const funnelItems = [
    {
      label: "Products",
      value: stats.totalProducts,
      icon: HiOutlineShoppingBag,
      color: "bg-blue-500/10 text-blue-600",
    },
    {
      label: "Categories",
      value: stats.totalCategories,
      icon: HiOutlineChartBar,
      color: "bg-violet-500/10 text-violet-600",
    },
    {
      label: "Customers",
      value: stats.totalUsers,
      icon: HiOutlineUsers,
      color: "bg-pink-500/10 text-pink-600",
    },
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
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="space-y-8"
    >
      <div className="overflow-hidden rounded-[28px] bg-gradient-to-br from-slate-900 via-primary to-secondary p-6 text-white shadow-2xl dark:from-slate-950 dark:via-primary dark:to-secondary">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/70">
              Analytics
            </p>
            <h1 className="mt-3 text-3xl font-display font-bold">
              Store performance dashboard
            </h1>
            <p className="mt-2 max-w-xl text-sm text-white/75">
              Track revenue, order health, and inventory momentum across the
              full music retail operation.
            </p>
          </div>

          <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-sm">
            <p className="text-xs uppercase tracking-[0.2em] text-white/60">
              This month
            </p>
            <p className="mt-2 text-2xl font-bold">+14.8%</p>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((card, index) => {
          const Icon = card.icon;

          return (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06 }}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-dark-card"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {card.title}
                  </p>
                  <p className="mt-3 text-2xl font-bold text-slate-800 dark:text-slate-100">
                    {card.value}
                  </p>
                </div>
                <div
                  className={`rounded-xl bg-gradient-to-r ${card.tone} p-3 text-white`}
                >
                  <Icon className="h-5 w-5" />
                </div>
              </div>
              <p className="mt-4 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                {card.change}
              </p>
            </motion.div>
          );
        })}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.7fr_0.9fr]">
        <Chart data={chartData} />

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg dark:border-slate-700 dark:bg-dark-card">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200">
              Performance mix
            </h3>
            <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              Live
            </span>
          </div>

          <div className="space-y-4">
            {funnelItems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-center justify-between rounded-2xl bg-slate-50 p-3 dark:bg-slate-800/50"
                >
                  <div className="flex items-center gap-3">
                    <div className={`rounded-xl p-2 ${item.color}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        {item.label}
                      </p>
                      <p className="text-lg font-bold text-slate-800 dark:text-slate-100">
                        {item.value}
                      </p>
                    </div>
                  </div>
                  <div className="h-2.5 w-20 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-primary to-secondary"
                      style={{
                        width: `${Math.min((item.value / Math.max(stats.totalProducts, 1)) * 100, 100)}%`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <RecentOrders orders={recentOrders} />
    </motion.div>
  );
};

export default AnalyticsDashboard;
