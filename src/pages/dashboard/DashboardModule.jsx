import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  HiOutlineArrowRight,
  HiOutlineCheckCircle,
  HiOutlineRefresh,
  HiOutlineShieldCheck,
} from "react-icons/hi";
import toast from "react-hot-toast";
import { useAuth } from "../../context/AuthContext";
import {
  adminAPI,
  authAPI,
  categoryAPI,
  orderAPI,
  productAPI,
  reviewAPI,
  notificationAPI,
} from "../../services/api";

const dataSources = {
  inventory: ["products"],
  customers: ["orders"],
  reviews: ["reviews"],
  payments: ["orders"],
  refunds: ["orders"],
  "finance-reports": ["orders"],
  "audit-logs": ["activity"],
  security: ["security"],
  coupons: ["coupons"],
  discounts: ["discounts"],
  "email-campaigns": ["campaigns"],
  banners: ["banners"],
  pages: ["pages"],
  "blog-posts": ["posts"],
  media: ["media"],
  testimonials: ["testimonials"],
  notifications: ["notifications"],
  backup: ["backups"],
};

const moduleKey = (title) =>
  title.toLowerCase().replace(/ & /g, "-").replace(/ /g, "-");

const getRecordSummary = (record) => {
  if (record.status) return record.status;
  if (record.role) return record.role;
  if (record.action) return `${record.action} ${record.entity || ""}`.trim();
  if (record.rating !== undefined) {
    return `${record.rating}/5 - ${record.comment || "No comment"}`;
  }
  if (record.product?.name) return record.product.name;
  if (record.stock !== undefined) return `${record.stock} in stock`;
  return "Active";
};

const formatAuditTime = (value) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "N/A";
  return date.toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const getAuditDetails = (metadata) => {
  if (!metadata) return "—";
  if (typeof metadata !== "object") return String(metadata);
  return Object.entries(metadata)
    .map(
      ([key, value]) =>
        `${key}: ${typeof value === "string" ? value : JSON.stringify(value)}`,
    )
    .join(" · ");
};

const DashboardModule = ({ title, section, description }) => {
  const { user } = useAuth();
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(true);
  const [actionFilter, setActionFilter] = useState("All actions");
  const key = moduleKey(title);
  const isAuditLog = key === "audit-logs";
  const configuredSources = dataSources[key] || [];
  const sources = configuredSources.filter(
    (source) =>
      source !== "users" || ["SUPER_ADMIN", "ADMIN"].includes(user?.role),
  );

  const loadData = async () => {
    setLoading(true);
    try {
      const requests = {
        products: () => productAPI.getAll(),
        categories: () => categoryAPI.getAll(),
        orders: () => orderAPI.getAll(),
        users: () => authAPI.getUsers(),
        reviews: () => reviewAPI.getAll(),
        activity: () => adminAPI.getAll("activity"),
        security: () => adminAPI.getAll("security"),
        coupons: () => adminAPI.getAll("coupons"),
        discounts: () => adminAPI.getAll("discounts"),
        campaigns: () => adminAPI.getAll("campaigns"),
        banners: () => adminAPI.getAll("banners"),
        pages: () => adminAPI.getAll("pages"),
        posts: () => adminAPI.getAll("posts"),
        media: () => adminAPI.getAll("media"),
        testimonials: () => adminAPI.getAll("testimonials"),
        notifications: () => notificationAPI.getAll(),
        backups: () => adminAPI.getAll("backups"),
      };
      const entries = await Promise.all(
        sources.map(async (source) => [
          source,
          (await requests[source]()).data?.data || [],
        ]),
      );
      setData(Object.fromEntries(entries));
    } catch (error) {
      console.error(`Failed to load ${title} data:`, error);
      toast.error(`Failed to load ${title.toLowerCase()} data`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [key]);

  const products = data.products || [];
  const categories = data.categories || [];
  const orders = data.orders || [];
  const users = data.users || [];
  const reviews = data.reviews || [];
  const sourceRecords = sources.flatMap((source) => data[source] || []);
  const customers = users.length
    ? users.filter((user) => user.role === "CUSTOMER")
    : Array.from(
        new Map(
          orders
            .filter((order) => order.customer?.email)
            .map((order) => [order.customer.email, order.customer]),
        ).values(),
      );
  const staff = users.filter((user) => user.role !== "CUSTOMER");
  const revenue = orders.reduce(
    (total, order) => total + Number(order.total || 0),
    0,
  );
  const lowStock = products.filter(
    (product) => Number(product.stock || 0) <= 5,
  ).length;
  const pendingOrders = orders.filter(
    (order) => order.status === "Pending",
  ).length;
  const records =
    key === "inventory"
      ? products
      : key === "customers"
        ? customers
        : key === "reviews"
          ? reviews
          : key === "security"
            ? data.security || []
            : sourceRecords.length
              ? sourceRecords
              : orders;
  const hasData =
    records.length > 0 ||
    categories.length > 0 ||
    users.length > 0 ||
    reviews.length > 0 ||
    sourceRecords.length > 0;
  const actionTypes = [
    ...new Set(records.map((record) => record.action).filter(Boolean)),
  ];
  const filteredActivityRecords = records.filter(
    (record) =>
      actionFilter === "All actions" || record.action === actionFilter,
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {isAuditLog ? (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="flex items-center gap-3 text-3xl font-display font-bold text-slate-900 dark:text-slate-100">
            <HiOutlineShieldCheck className="h-7 w-7" />
            Audit Logs
          </h1>
          <select
            value={actionFilter}
            onChange={(event) => setActionFilter(event.target.value)}
            aria-label="Filter audit logs by action"
            className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 shadow-sm outline-none focus:border-primary dark:border-slate-700 dark:bg-dark-card dark:text-slate-200"
          >
            <option>All actions</option>
            {actionTypes.map((action) => (
              <option key={action}>{action}</option>
            ))}
          </select>
        </div>
      ) : (
        <div className="rounded-3xl bg-gradient-to-r from-primary/10 via-secondary/10 to-cyan-500/10 p-6 dark:from-primary/20 dark:via-secondary/20 dark:to-cyan-500/20">
          <p className="text-sm uppercase tracking-[0.2em] text-primary">
            {section}
          </p>
          <h1 className="mt-2 text-3xl font-display font-bold text-slate-800 dark:text-slate-100">
            {title}
          </h1>
          <p className="mt-2 max-w-2xl text-slate-600 dark:text-slate-300">
            {description}
          </p>
        </div>
      )}

      {loading ? (
        <div className="flex h-48 items-center justify-center rounded-2xl bg-white dark:bg-dark-card">
          <div className="h-10 w-10 animate-spin rounded-full border-b-2 border-primary" />
        </div>
      ) : isAuditLog ? (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-dark-card">
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-700">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Showing {filteredActivityRecords.length} of {records.length}{" "}
              events
            </p>
            <button
              onClick={loadData}
              className="inline-flex items-center gap-2 text-sm font-medium text-primary"
            >
              <HiOutlineRefresh /> Refresh
            </button>
          </div>
          {filteredActivityRecords.length === 0 ? (
            <div className="p-10 text-center text-sm text-slate-500 dark:text-slate-400">
              {records.length
                ? "No events match this action."
                : "No audit events recorded yet."}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-left text-sm">
                <thead className="text-slate-700 dark:text-slate-300">
                  <tr className="border-b border-slate-200 dark:border-slate-700">
                    <th className="px-5 py-4 font-medium">Time</th>
                    <th className="px-5 py-4 font-medium">User ID</th>
                    <th className="px-5 py-4 font-medium">Action</th>
                    <th className="px-5 py-4 font-medium">Model</th>
                    <th className="px-5 py-4 font-medium">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                  {filteredActivityRecords.map((record) => {
                    const actionTone =
                      {
                        created:
                          "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300",
                        updated:
                          "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
                        deleted:
                          "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300",
                      }[String(record.action || "").toLowerCase()] ||
                      "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300";
                    const entity = String(record.entity || "Record")
                      .replace(/([A-Z])/g, " $1")
                      .replace(/[-_]/g, " ");
                    const details = getAuditDetails(record.metadata);

                    return (
                      <tr
                        key={record.id}
                        className="text-slate-800 dark:text-slate-200"
                      >
                        <td className="whitespace-nowrap px-5 py-3.5 text-slate-600 dark:text-slate-400">
                          {formatAuditTime(record.createdAt)}
                        </td>
                        <td
                          className="max-w-56 truncate px-5 py-3.5 font-mono text-xs"
                          title={record.userId || "System"}
                        >
                          {record.userId || "System"}
                        </td>
                        <td className="px-5 py-3.5">
                          <span
                            className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${actionTone}`}
                          >
                            {record.action || "Unknown"}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-5 py-3.5">
                          {entity}
                          {record.entityId ? ` #${record.entityId}` : ""}
                        </td>
                        <td
                          className="max-w-sm truncate px-5 py-3.5 font-mono text-xs text-slate-500 dark:text-slate-400"
                          title={details}
                        >
                          {details}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ) : sources.length ? (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              { label: "Products", value: products.length },
              { label: "Categories", value: categories.length },
              { label: "Orders", value: orders.length },
              { label: "Revenue", value: `$${revenue.toLocaleString()}` },
              { label: "Low stock", value: lowStock },
              { label: "Pending orders", value: pendingOrders },
              { label: "Customers", value: customers.length },
              { label: "Staff users", value: staff.length },
              { label: "Records", value: sourceRecords.length },
            ]
              .filter((card) => {
                if (key === "inventory")
                  return ["Products", "Categories", "Low stock"].includes(
                    card.label,
                  );
                if (key === "customers")
                  return ["Customers", "Orders", "Revenue"].includes(
                    card.label,
                  );
                if (key === "reviews") return ["Products"].includes(card.label);
                if (key === "security") return ["Records"].includes(card.label);
                if (sources.length === 1)
                  return ["Records"].includes(card.label);
                return [
                  "Orders",
                  "Revenue",
                  "Pending orders",
                  "Customers",
                ].includes(card.label);
              })
              .map((card) => (
                <div
                  key={card.label}
                  className="rounded-2xl bg-white p-5 shadow-sm dark:bg-dark-card"
                >
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {card.label}
                  </p>
                  <p className="mt-2 text-2xl font-bold text-slate-800 dark:text-slate-100">
                    {card.value}
                  </p>
                </div>
              ))}
          </div>

          {!hasData ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center dark:border-slate-700 dark:bg-dark-card">
              No records have been created yet.
            </div>
          ) : (
            <div className="overflow-hidden rounded-2xl bg-white shadow-sm dark:bg-dark-card">
              <div className="flex items-center justify-between border-b border-slate-200 p-5 dark:border-slate-700">
                <h2 className="font-semibold text-slate-800 dark:text-slate-100">
                  Recent records
                </h2>
                <button
                  onClick={loadData}
                  className="inline-flex items-center gap-2 text-sm font-medium text-primary"
                >
                  <HiOutlineRefresh /> Refresh
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                    {records.slice(0, 8).map((record) => (
                      <tr key={record.id}>
                        <td className="px-5 py-4 font-medium">
                          {record.name ||
                            record.orderNumber ||
                            `${record.firstName || "User"} ${record.lastName || ""}`}
                        </td>
                        <td className="px-5 py-4 text-slate-500">
                          {getRecordSummary(record)}
                        </td>
                        <td className="px-5 py-4 text-right font-semibold">
                          {record.total !== undefined
                            ? `$${Number(record.total).toLocaleString()}`
                            : ""}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center dark:border-slate-700 dark:bg-dark-card">
          <HiOutlineCheckCircle className="mx-auto h-8 w-8 text-slate-400" />
          <p className="mt-3 font-semibold text-slate-800 dark:text-slate-100">
            No data source configured yet
          </p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            This section needs its own backend model and API before records can
            be displayed.
          </p>
        </div>
      )}

      <div className="rounded-2xl border border-slate-200 bg-white/70 p-5 dark:border-slate-700 dark:bg-dark-card/70">
        <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
          Data source status <HiOutlineArrowRight />
        </span>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          {sources.length
            ? "Connected to the existing store API."
            : "This module is ready for a future API integration."}
        </p>
      </div>
    </motion.div>
  );
};

export default DashboardModule;
