import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { HiOutlineSearch, HiOutlineEye } from "react-icons/hi";
import toast from "react-hot-toast";
import { orderAPI } from "../../services/api";

const OrdersManagement = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [reportSummary, setReportSummary] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    pendingOrders: 0,
    deliveredOrders: 0,
    completedOrders: 0,
    averageOrderValue: 0,
  });

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await orderAPI.getAll();
      const nextOrders = response.data?.data || [];
      setOrders(nextOrders);
      setReportSummary({
        totalOrders: nextOrders.length,
        totalRevenue: nextOrders.reduce(
          (sum, order) => sum + Number(order.total || 0),
          0,
        ),
        pendingOrders: nextOrders.filter((order) => order.status === "Pending")
          .length,
        deliveredOrders: nextOrders.filter(
          (order) => order.status === "Delivered",
        ).length,
        completedOrders: nextOrders.filter(
          (order) => order.status === "Completed",
        ).length,
        averageOrderValue: nextOrders.length
          ? nextOrders.reduce(
              (sum, order) => sum + Number(order.total || 0),
              0,
            ) / nextOrders.length
          : 0,
      });
    } catch (error) {
      console.error("Error fetching orders:", error);
      toast.error("Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  const exportRows = (format) => {
    const rows = filteredOrders.map((order) => ({
      orderNumber: order.orderNumber,
      customer: order.customer?.name || "Unknown",
      email: order.customer?.email || "",
      total: Number(order.total || 0),
      paymentStatus: order.paymentStatus,
      status: order.status,
      createdAt: new Date(order.createdAt).toISOString(),
    }));

    const header = [
      "orderNumber",
      "customer",
      "email",
      "total",
      "paymentStatus",
      "status",
      "createdAt",
    ];
    const csv = [
      header.join(","),
      ...rows.map((row) =>
        header
          .map((key) => {
            const value = row[key];
            const escaped = String(value ?? "").replace(/"/g, '""');
            return `"${escaped}"`;
          })
          .join(","),
      ),
    ].join("\n");

    const payload = format === "csv" ? csv : JSON.stringify(rows, null, 2);
    const blob = new Blob([payload], {
      type:
        format === "csv"
          ? "text/csv;charset=utf-8;"
          : "application/json;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `orders-report-${new Date().toISOString().slice(0, 10)}.${format}`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      const response = await orderAPI.updateStatus(
        orderId,
        newStatus.toUpperCase(),
      );
      const updatedStatus = response.data?.data?.status || newStatus;
      setOrders((prev) =>
        prev.map((order) =>
          order.id === orderId ? { ...order, status: updatedStatus } : order,
        ),
      );
      toast.success(`Order status updated to ${updatedStatus}`);
    } catch (error) {
      console.error("Error updating order status:", error);
      toast.error(
        error.response?.data?.message || "Failed to update order status",
      );
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      Delivered:
        "bg-green-100 text-green-600 dark:bg-green-900/20 dark:text-green-400",
      Completed:
        "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400",
      Processing:
        "bg-yellow-100 text-yellow-600 dark:bg-yellow-900/20 dark:text-yellow-400",
      Shipped:
        "bg-blue-100 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400",
      Pending:
        "bg-orange-100 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400",
      Cancelled: "bg-red-100 text-red-600 dark:bg-red-900/20 dark:text-red-400",
      Refunded:
        "bg-purple-100 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400",
    };
    return colors[status] || colors.Pending;
  };

  const getPaymentStatusColor = (status) => {
    const colors = {
      Paid: "bg-green-100 text-green-600 dark:bg-green-900/20 dark:text-green-400",
      Pending:
        "bg-yellow-100 text-yellow-600 dark:bg-yellow-900/20 dark:text-yellow-400",
      Failed: "bg-red-100 text-red-600 dark:bg-red-900/20 dark:text-red-400",
      Refunded:
        "bg-purple-100 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400",
    };
    return colors[status] || colors.Pending;
  };

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.customer.name.toLowerCase().includes(search.toLowerCase()) ||
      order.orderNumber.toLowerCase().includes(search.toLowerCase());
    const matchesStatus =
      filterStatus === "All" || order.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const statusOptions = [
    "All",
    "Pending",
    "Processing",
    "Shipped",
    "Delivered",
    "Completed",
    "Cancelled",
    "Refunded",
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-3xl font-display font-bold text-gray-800 dark:text-gray-200">
            Orders Management
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Manage and track customer orders
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => exportRows("csv")}
            className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-primary hover:text-primary dark:border-slate-600 dark:bg-dark-card dark:text-slate-200"
          >
            Export CSV
          </button>
          <button
            type="button"
            onClick={() => exportRows("json")}
            className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-primary hover:text-primary dark:border-slate-600 dark:bg-dark-card dark:text-slate-200"
          >
            Export JSON
          </button>
        </div>
      </div>

      <div className="mb-6 grid gap-4 md:grid-cols-4">
        {[
          { label: "Total Orders", value: reportSummary.totalOrders },
          {
            label: "Revenue",
            value: `$${reportSummary.totalRevenue.toLocaleString()}`,
          },
          { label: "Pending", value: reportSummary.pendingOrders },
          {
            label: "Avg Order",
            value: `$${reportSummary.averageOrderValue.toLocaleString(undefined, { maximumFractionDigits: 2 })}`,
          },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200 dark:bg-dark-card dark:ring-slate-700"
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

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <HiOutlineSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search orders..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-dark-card focus:outline-none focus:ring-2 focus:ring-primary transition-all"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2">
          {statusOptions.map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-4 py-2 rounded-xl whitespace-nowrap transition-all ${
                filterStatus === status
                  ? "bg-primary text-white"
                  : "bg-gray-100 dark:bg-dark-hover text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white dark:bg-dark-card rounded-2xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-dark-hover">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Order
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Total
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Payment
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {filteredOrders.map((order) => (
                <tr
                  key={order.id}
                  className="hover:bg-gray-50 dark:hover:bg-dark-hover transition-colors"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="font-medium text-gray-800 dark:text-gray-200">
                      {order.orderNumber}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <p className="font-medium text-gray-800 dark:text-gray-200">
                        {order.customer.name}
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {order.customer.email}
                      </p>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap font-semibold text-gray-800 dark:text-gray-200">
                    ${order.total.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${getPaymentStatusColor(order.paymentStatus)}`}
                    >
                      {order.paymentStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <select
                      value={order.status}
                      onChange={(e) =>
                        handleStatusChange(order.id, e.target.value)
                      }
                      className={`px-2 py-1 rounded-full text-xs font-medium border-0 focus:ring-2 focus:ring-primary ${getStatusColor(order.status)}`}
                    >
                      {statusOptions
                        .filter((s) => s !== "All")
                        .map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                    </select>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-500 dark:text-gray-400">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button
                      onClick={() => {
                        setSelectedOrder(order);
                        setShowDetailModal(true);
                      }}
                      className="p-2 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                      title="View details"
                    >
                      <HiOutlineEye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Detail Modal */}
      {showDetailModal && selectedOrder && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white dark:bg-dark-card rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="text-2xl font-display font-bold text-gray-800 dark:text-gray-200">
                  Order Details
                </h2>
                <p className="text-gray-500 dark:text-gray-400">
                  {selectedOrder.orderNumber}
                </p>
              </div>
              <button
                onClick={() => setShowDetailModal(false)}
                className="p-2 hover:bg-gray-100 dark:hover:bg-dark-hover rounded-lg transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="space-y-6">
              {/* Customer Info */}
              <div className="bg-gray-50 dark:bg-dark-hover rounded-xl p-4">
                <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">
                  Customer Information
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Name: {selectedOrder.customer.name}
                </p>
                <p className="text-gray-600 dark:text-gray-400">
                  Email: {selectedOrder.customer.email}
                </p>
              </div>

              {/* Order Items */}
              <div>
                <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">
                  Order Items
                </h3>
                <div className="space-y-2">
                  {selectedOrder.items.map((item, index) => (
                    <div
                      key={index}
                      className="flex justify-between py-2 border-b dark:border-gray-700"
                    >
                      <span className="text-gray-600 dark:text-gray-400">
                        {item.name} × {item.quantity}
                      </span>
                      <span className="font-medium text-gray-800 dark:text-gray-200">
                        ${(item.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order Summary */}
              <div className="bg-gray-50 dark:bg-dark-hover rounded-xl p-4">
                <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">
                  Order Summary
                </h3>
                <div className="space-y-1">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">
                      Subtotal
                    </span>
                    <span className="text-gray-800 dark:text-gray-200">
                      ${selectedOrder.subtotal.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">
                      Tax
                    </span>
                    <span className="text-gray-800 dark:text-gray-200">
                      ${selectedOrder.tax.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">
                      Shipping
                    </span>
                    <span className="text-gray-800 dark:text-gray-200">
                      ${selectedOrder.shipping.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between font-bold text-lg border-t dark:border-gray-700 pt-2">
                    <span className="text-gray-800 dark:text-gray-200">
                      Total
                    </span>
                    <span className="gradient-text">
                      ${selectedOrder.total.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

              {/* Shipping Address */}
              <div className="bg-gray-50 dark:bg-dark-hover rounded-xl p-4">
                <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">
                  Shipping Address
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {selectedOrder.shippingAddress.street}
                </p>
                <p className="text-gray-600 dark:text-gray-400">
                  {selectedOrder.shippingAddress.city},{" "}
                  {selectedOrder.shippingAddress.state}{" "}
                  {selectedOrder.shippingAddress.zip}
                </p>
                <p className="text-gray-600 dark:text-gray-400">
                  {selectedOrder.shippingAddress.country}
                </p>
              </div>

              <button
                onClick={() => setShowDetailModal(false)}
                className="w-full btn-primary"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
};

export default OrdersManagement;
