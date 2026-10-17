import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  LinearScale,
  Tooltip,
} from "chart.js";
import { Bar, Doughnut } from "react-chartjs-2";
import {
  HiOutlineShoppingBag,
  HiOutlineClipboardList,
  HiOutlineCurrencyDollar,
  HiOutlineTrendingUp,
  HiOutlineCalendar,
} from "react-icons/hi";
import RecentOrders from "../../components/dashboard/RecentOrders.jsx";
import { productAPI, categoryAPI, orderAPI } from "../../services/api.js";

ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip);

const MainDashboard = () => {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalCategories: 0,
    totalOrders: 0,
    totalRevenue: 0,
    monthlyGrowth: 12.5,
    pendingOrders: 0,
    shippedOrders: 0,
    deliveredOrders: 0,
    statusBreakdown: {},
  });
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [productsRes, categoriesRes, reportRes] = await Promise.all([
          productAPI.getAll(),
          categoryAPI.getAll(),
          orderAPI.getReport(),
        ]);

        const report = reportRes.data?.data || {};
        const orders = report.recentOrders || [];
        const totalRevenue = Number(report.totalRevenue || 0);
        const statusBreakdown = Object.keys(report.statusBreakdown || {}).length
          ? report.statusBreakdown
          : {
              Pending: Number(report.pendingOrders || 0),
              Shipped: Number(report.shippedOrders || 0),
              Delivered: Number(report.deliveredOrders || 0),
              Completed: Number(report.completedOrders || 0),
            };

        setRecentOrders(orders);
        setStats({
          totalProducts: productsRes.data?.data?.length || 0,
          totalCategories: categoriesRes.data?.data?.length || 0,
          totalOrders: Number(report.totalOrders || 0),
          totalRevenue,
          monthlyGrowth: 12.5,
          pendingOrders: Number(report.pendingOrders || 0),
          shippedOrders: Number(report.shippedOrders || 0),
          deliveredOrders: Number(report.deliveredOrders || 0),
          statusBreakdown,
        });
      } catch (error) {
        console.error("Error fetching stats:", error);
        setRecentOrders([]);
        setStats({
          totalProducts: 0,
          totalCategories: 0,
          totalOrders: 0,
          totalRevenue: 0,
          monthlyGrowth: 0,
          pendingOrders: 0,
          shippedOrders: 0,
          deliveredOrders: 0,
          statusBreakdown: {},
        });
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const statCards = [
    {
      title: "Total Products",
      value: stats.totalProducts,
      icon: HiOutlineShoppingBag,
      tint: "border-sky-200 bg-sky-50/70 dark:border-sky-900 dark:bg-sky-950/30",
      iconTone: "bg-sky-100 text-sky-700 dark:bg-sky-900/60 dark:text-sky-300",
      badge: "In catalog",
    },
    {
      title: "Categories",
      value: stats.totalCategories,
      icon: HiOutlineClipboardList,
      tint: "border-emerald-200 bg-emerald-50/70 dark:border-emerald-900 dark:bg-emerald-950/30",
      iconTone:
        "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-300",
      badge: "Product range",
    },
    {
      title: "Total Orders",
      value: stats.totalOrders,
      icon: HiOutlineClipboardList,
      tint: "border-violet-200 bg-violet-50/70 dark:border-violet-900 dark:bg-violet-950/30",
      iconTone:
        "bg-violet-100 text-violet-700 dark:bg-violet-900/60 dark:text-violet-300",
      badge: "All time",
    },
    {
      title: "Revenue",
      value: `$${stats.totalRevenue.toLocaleString()}`,
      icon: HiOutlineCurrencyDollar,
      tint: "border-amber-200 bg-amber-50/70 dark:border-amber-900 dark:bg-amber-950/30",
      iconTone:
        "bg-amber-100 text-amber-700 dark:bg-amber-900/60 dark:text-amber-300",
      badge: "Lifetime",
    },
  ];

  const statusColorMap = {
    pending: "#e9a523",
    processing: "#8b7fe0",
    shipped: "#4b91cf",
    delivered: "#41a879",
    completed: "#218b67",
    cancelled: "#df6262",
    refunded: "#b45c9a",
  };
  const fallbackColors = ["#e9a523", "#4b91cf", "#41a879", "#8b7fe0"];
  const orderStatusEntries = Object.entries(stats.statusBreakdown)
    .map(([label, value]) => [label, Number(value) || 0])
    .filter(([, value]) => value > 0)
    .sort(([first], [second]) => first.localeCompare(second));
  const orderStatusLabels = orderStatusEntries.map(([label]) => label);
  const orderStatusValues = orderStatusEntries.map(([, value]) => value);
  const orderStatusColors = orderStatusEntries.map(
    ([label], index) =>
      statusColorMap[label.toLowerCase()] ||
      fallbackColors[index % fallbackColors.length],
  );
  const hasOrderStatuses = orderStatusValues.length > 0;
  const orderStatusChartData = {
    labels: orderStatusLabels,
    datasets: [
      {
        label: "Orders",
        data: orderStatusValues,
        backgroundColor: orderStatusColors,
        borderRadius: 5,
        borderSkipped: false,
        maxBarThickness: 52,
      },
    ],
  };
  const orderStatusChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (context) => `${context.label}: ${context.raw} orders`,
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: "#64748b" },
        border: { display: false },
      },
      y: {
        beginAtZero: true,
        ticks: { precision: 0, color: "#64748b" },
        grid: { color: "rgba(148, 163, 184, 0.18)" },
        border: { display: false },
      },
    },
  };
  const orderStatusDonutData = {
    ...orderStatusChartData,
    datasets: [
      {
        ...orderStatusChartData.datasets[0],
        borderWidth: 0,
        hoverOffset: 5,
      },
    ],
  };
  const orderStatusDonutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "72%",
    plugins: {
      legend: { display: false },
      tooltip: orderStatusChartOptions.plugins.tooltip,
    },
  };
  const today = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date());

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
      className="space-y-6"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-primary">MelodyStore</p>
          <h1 className="mt-1 text-3xl font-display font-bold text-slate-900 dark:text-slate-100">
            Store Overview
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            A clear view of your catalog, orders, and revenue
          </p>
        </div>
        <div className="flex items-center gap-2 self-start rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 shadow-sm dark:border-slate-700 dark:bg-dark-card dark:text-slate-200 sm:self-auto">
          <HiOutlineCalendar className="h-4 w-4 text-slate-500" />
          {today}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06 }}
              className={`rounded-xl border p-5 shadow-sm ${stat.tint}`}
            >
              <div className="flex items-center justify-between gap-3">
                <div className={`rounded-lg p-2.5 ${stat.iconTone}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <span className="rounded-full border border-slate-200 bg-white/60 px-2.5 py-1 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-900/30 dark:text-slate-300">
                  {stat.badge}
                </span>
              </div>
              <p className="mt-5 text-sm text-slate-600 dark:text-slate-400">
                {stat.title}
              </p>
              <p className="mt-1 text-3xl font-bold tracking-normal text-slate-900 dark:text-slate-100">
                {stat.value}
              </p>
            </motion.div>
          );
        })}
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.55fr_1fr]">
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-dark-card sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Orders by Status
              </h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Fulfillment breakdown across your store
              </p>
            </div>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              {stats.totalOrders} total orders
            </span>
          </div>

          <div className="mt-6 h-64">
            {hasOrderStatuses ? (
              <Bar
                data={orderStatusChartData}
                options={orderStatusChartOptions}
                aria-label="Bar chart of orders by status"
              />
            ) : (
              <div className="flex h-full items-center justify-center rounded-lg bg-slate-50 text-sm text-slate-500 dark:bg-slate-800/50 dark:text-slate-400">
                No order status data yet
              </div>
            )}
          </div>
          <p className="mt-5 border-t border-slate-100 pt-4 text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400">
            Status counts reflect the latest order report.
          </p>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-dark-card sm:p-6">
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Order Distribution
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Share of orders by current status
          </p>

          <div className="relative mx-auto mt-5 h-48 w-full max-w-56">
            {hasOrderStatuses ? (
              <>
                <Doughnut
                  data={orderStatusDonutData}
                  options={orderStatusDonutOptions}
                  aria-label="Doughnut chart of order status distribution"
                />
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-100">
                    {stats.totalOrders}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    total orders
                  </span>
                </div>
              </>
            ) : (
              <div className="flex h-full items-center justify-center rounded-full border-[18px] border-slate-100 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                No data
              </div>
            )}
          </div>
          <div className="mt-5 space-y-2">
            {orderStatusEntries.map(([label, value], index) => (
              <div
                key={label}
                className="flex items-center justify-between gap-3 text-sm"
              >
                <span className="flex min-w-0 items-center gap-2 text-slate-600 dark:text-slate-400">
                  <span
                    className="h-2.5 w-2.5 flex-shrink-0 rounded-full"
                    style={{ backgroundColor: orderStatusColors[index] }}
                  />
                  <span className="truncate">{label}</span>
                </span>
                <span className="font-medium tabular-nums text-slate-800 dark:text-slate-200">
                  {value}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <RecentOrders orders={recentOrders} />
    </motion.div>
  );
};

export default MainDashboard;
