import { useState, useEffect } from "react";
import { HiOutlineEye } from "react-icons/hi";

const RecentOrders = ({ orders: propOrders }) => {
  const [orders, setOrders] = useState([]);

  const getCustomerName = (order) => {
    if (!order) return "Customer";
    if (typeof order.customer === "string") return order.customer;
    if (order.customer && typeof order.customer === "object") {
      return order.customer.name || order.customer.email || "Customer";
    }
    if (order.user && typeof order.user === "object") {
      return (
        [order.user.firstName, order.user.lastName].filter(Boolean).join(" ") ||
        order.user.email ||
        "Customer"
      );
    }
    return "Customer";
  };

  const getItemCount = (order) => {
    if (Array.isArray(order?.items))
      return order.items.reduce(
        (sum, item) => sum + Number(item.quantity || 0),
        0,
      );
    if (typeof order?.items === "number") return order.items;
    return 0;
  };

  const getOrderDate = (order) => {
    if (order?.createdAt) return new Date(order.createdAt).toLocaleDateString();
    return order?.date || "N/A";
  };

  useEffect(() => {
    if (Array.isArray(propOrders) && propOrders.length > 0) {
      setOrders(propOrders);
      return;
    }

    const mockOrders = [
      {
        id: "ORD-001",
        customer: "John Doe",
        total: 2499,
        status: "Delivered",
        date: "2024-01-15",
        items: 2,
      },
      {
        id: "ORD-002",
        customer: "Jane Smith",
        total: 15999,
        status: "Processing",
        date: "2024-01-14",
        items: 1,
      },
      {
        id: "ORD-003",
        customer: "Mike Johnson",
        total: 3299,
        status: "Shipped",
        date: "2024-01-13",
        items: 3,
      },
      {
        id: "ORD-004",
        customer: "Sarah Wilson",
        total: 24999,
        status: "Pending",
        date: "2024-01-12",
        items: 1,
      },
      {
        id: "ORD-005",
        customer: "David Brown",
        total: 799,
        status: "Delivered",
        date: "2024-01-11",
        items: 2,
      },
    ];
    setOrders(mockOrders);
  }, [propOrders]);

  const getStatusColor = (status) => {
    const colors = {
      Delivered:
        "bg-green-100 text-green-600 dark:bg-green-900/20 dark:text-green-400",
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

  return (
    <div className="bg-white dark:bg-dark-card rounded-2xl shadow-lg p-6 transition-colors duration-300">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
          Recent Orders
        </h3>
        <button className="text-sm text-primary hover:underline">
          View All
        </button>
      </div>

      <div className="space-y-3">
        {orders.length === 0 ? (
          <div className="text-center py-8 text-gray-500 dark:text-gray-400">
            No recent orders
          </div>
        ) : (
          orders.map((order) => (
            <div
              key={order.id}
              className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-dark-hover transition-colors"
            >
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <p className="font-medium text-gray-800 dark:text-gray-200">
                    {getCustomerName(order)}
                  </p>
                  <span className="text-xs text-gray-400">•</span>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {getItemCount(order)} items
                  </span>
                </div>
                <p className="text-xs text-gray-400 dark:text-gray-500">
                  {order.orderNumber || order.id} • {getOrderDate(order)}
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <span className="font-semibold text-gray-800 dark:text-gray-200">
                  ${Number(order.total || 0).toLocaleString()}
                </span>
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status || "Pending")}`}
                >
                  {order.status || "Pending"}
                </span>
                <button
                  className="p-2 text-gray-400 hover:text-primary transition-colors"
                  title="View details"
                >
                  <HiOutlineEye className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default RecentOrders;
