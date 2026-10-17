import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { HiOutlineDownload, HiOutlineRefresh } from "react-icons/hi";
import toast from "react-hot-toast";
import { orderAPI } from "../../services/api";

const money = (value) =>
  `$${Number(value || 0).toLocaleString(undefined, { maximumFractionDigits: 2 })}`;

const Reports = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [period, setPeriod] = useState("all");

  const loadOrders = async () => {
    setLoading(true);
    try {
      const response = await orderAPI.getReport();
      setOrders(
        response.data?.data?.orders || response.data?.data?.recentOrders || [],
      );
    } catch (error) {
      console.error("Error fetching report data:", error);
      toast.error("Failed to load report data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const filteredOrders = useMemo(() => {
    const now = new Date();
    const cutoff = period === "all" ? null : new Date(now);
    if (cutoff) cutoff.setDate(now.getDate() - Number(period));

    return orders.filter((order) => {
      const customer = order.customer?.name || "";
      const matchesSearch = `${order.orderNumber} ${customer}`
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesStatus = status === "All" || order.status === status;
      const matchesPeriod = !cutoff || new Date(order.createdAt) >= cutoff;
      return matchesSearch && matchesStatus && matchesPeriod;
    });
  }, [orders, period, search, status]);

  const summary = useMemo(() => {
    const totalRevenue = filteredOrders.reduce(
      (sum, order) => sum + Number(order.total || 0),
      0,
    );
    return {
      orders: filteredOrders.length,
      revenue: totalRevenue,
      average: filteredOrders.length ? totalRevenue / filteredOrders.length : 0,
      delivered: filteredOrders.filter((order) => order.status === "Delivered")
        .length,
      completed: filteredOrders.filter((order) => order.status === "Completed")
        .length,
    };
  }, [filteredOrders]);

  const exportReport = (format) => {
    const rows = filteredOrders.map((order) => ({
      orderNumber: order.orderNumber,
      customer: order.customer?.name || "Unknown",
      email: order.customer?.email || "",
      total: Number(order.total || 0),
      status: order.status,
      paymentStatus: order.paymentStatus,
      createdAt: new Date(order.createdAt).toISOString(),
    }));
    const headers = Object.keys(
      rows[0] || {
        orderNumber: "",
        customer: "",
        email: "",
        total: "",
        status: "",
        paymentStatus: "",
        createdAt: "",
      },
    );
    const csv = [
      headers.join(","),
      ...rows.map((row) =>
        headers
          .map((key) => `"${String(row[key] ?? "").replace(/"/g, '""')}"`)
          .join(","),
      ),
    ].join("\n");
    const payload = format === "csv" ? csv : JSON.stringify(rows, null, 2);
    const blob = new Blob([payload], {
      type: format === "csv" ? "text/csv;charset=utf-8" : "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `sales-report-${new Date().toISOString().slice(0, 10)}.${format}`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success(`Report exported as ${format.toUpperCase()}`);
  };

  if (loading)
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-primary" />
      </div>
    );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-primary">
            Administration
          </p>
          <h1 className="mt-2 text-3xl font-display font-bold text-slate-800 dark:text-slate-100">
            Sales Reports
          </h1>
          <p className="mt-1 text-slate-500 dark:text-slate-400">
            Review order performance and export the current view.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={loadOrders}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium dark:border-slate-600 dark:bg-dark-card"
          >
            <HiOutlineRefresh /> Refresh
          </button>
          <button
            onClick={() => exportReport("csv")}
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-medium text-white"
          >
            <HiOutlineDownload /> CSV
          </button>
          <button
            onClick={() => exportReport("json")}
            className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium dark:border-slate-600 dark:bg-dark-card"
          >
            JSON
          </button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Orders", value: summary.orders },
          { label: "Revenue", value: money(summary.revenue) },
          { label: "Average order", value: money(summary.average) },
          { label: "Completed", value: summary.completed },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-2xl bg-white p-5 shadow-sm dark:bg-dark-card"
          >
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {item.label}
            </p>
            <p className="mt-2 text-2xl font-bold text-slate-800 dark:text-slate-100">
              {item.value}
            </p>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-3 rounded-2xl bg-white p-4 shadow-sm dark:bg-dark-card md:flex-row">
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search order or customer"
          className="flex-1 rounded-xl border border-slate-200 px-4 py-2 dark:border-slate-700 dark:bg-slate-900"
        />
        <select
          value={period}
          onChange={(event) => setPeriod(event.target.value)}
          className="rounded-xl border border-slate-200 px-4 py-2 dark:border-slate-700 dark:bg-slate-900"
        >
          <option value="all">All time</option>
          <option value="7">Last 7 days</option>
          <option value="30">Last 30 days</option>
          <option value="90">Last 90 days</option>
        </select>
        <select
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          className="rounded-xl border border-slate-200 px-4 py-2 dark:border-slate-700 dark:bg-slate-900"
        >
          <option>All</option>
          <option>Pending</option>
          <option>Processing</option>
          <option>Shipped</option>
          <option>Delivered</option>
          <option>Completed</option>
          <option>Cancelled</option>
          <option>Refunded</option>
        </select>
      </div>

      <div className="overflow-hidden rounded-2xl bg-white shadow-sm dark:bg-dark-card">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-800 dark:text-slate-400">
              <tr>
                <th className="px-5 py-3">Order</th>
                <th className="px-5 py-3">Customer</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Payment</th>
                <th className="px-5 py-3">Total</th>
                <th className="px-5 py-3">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {filteredOrders.map((order) => (
                <tr key={order.id}>
                  <td className="px-5 py-4 font-semibold">
                    {order.orderNumber}
                  </td>
                  <td className="px-5 py-4">
                    <p>{order.customer?.name || "Unknown"}</p>
                    <p className="text-xs text-slate-500">
                      {order.customer?.email}
                    </p>
                  </td>
                  <td className="px-5 py-4">{order.status}</td>
                  <td className="px-5 py-4">{order.paymentStatus}</td>
                  <td className="px-5 py-4 font-semibold">
                    {money(order.total)}
                  </td>
                  <td className="px-5 py-4 text-sm text-slate-500">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
              {!filteredOrders.length && (
                <tr>
                  <td
                    colSpan="6"
                    className="px-5 py-10 text-center text-slate-500"
                  >
                    No orders match these filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
};

export default Reports;
