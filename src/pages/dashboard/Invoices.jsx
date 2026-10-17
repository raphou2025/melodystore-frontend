import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { HiOutlinePrinter, HiOutlineSearch } from "react-icons/hi";
import toast from "react-hot-toast";
import { orderAPI } from "../../services/api";

const money = (value) =>
  `$${Number(value || 0).toLocaleString(undefined, { maximumFractionDigits: 2 })}`;

const Invoices = () => {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadOrders = async () => {
      try {
        const response = await orderAPI.getAll();
        const nextOrders = response.data?.data || [];
        setOrders(nextOrders);
        setSelectedOrder(nextOrders[0] || null);
      } catch (error) {
        console.error("Error fetching invoices:", error);
        toast.error("Failed to load invoices");
      } finally {
        setLoading(false);
      }
    };
    loadOrders();
  }, []);

  const filteredOrders = orders.filter((order) =>
    `${order.orderNumber} ${order.customer?.name || ""}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );
  const printInvoice = () => {
    if (!selectedOrder) return;
    window.print();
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
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between print:hidden">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-primary">
            Administration
          </p>
          <h1 className="mt-2 text-3xl font-display font-bold text-slate-800 dark:text-slate-100">
            Invoices
          </h1>
          <p className="mt-1 text-slate-500 dark:text-slate-400">
            Select an order to review, print, or save as a PDF.
          </p>
        </div>
        <button
          onClick={printInvoice}
          disabled={!selectedOrder}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2 font-medium text-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          <HiOutlinePrinter /> Print invoice
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <section className="rounded-2xl bg-white p-4 shadow-sm dark:bg-dark-card print:hidden">
          <div className="relative">
            <HiOutlineSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search invoices"
              className="w-full rounded-xl border border-slate-200 py-2 pl-10 pr-3 dark:border-slate-700 dark:bg-slate-900"
            />
          </div>
          <div className="mt-4 max-h-[600px] space-y-2 overflow-y-auto">
            {filteredOrders.map((order) => (
              <button
                key={order.id}
                onClick={() => setSelectedOrder(order)}
                className={`w-full rounded-xl border p-3 text-left transition ${selectedOrder?.id === order.id ? "border-primary bg-primary/5" : "border-slate-200 hover:border-primary/40 dark:border-slate-700"}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold">{order.orderNumber}</span>
                  <span className="text-sm font-semibold">
                    {money(order.total)}
                  </span>
                </div>
                <p className="mt-1 text-sm text-slate-500">
                  {order.customer?.name || "Unknown customer"}
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  {new Date(order.createdAt).toLocaleDateString()}
                </p>
              </button>
            ))}
            {!filteredOrders.length && (
              <p className="py-8 text-center text-sm text-slate-500">
                No invoices found.
              </p>
            )}
          </div>
        </section>

        {selectedOrder ? (
          <article className="invoice-sheet rounded-2xl bg-white p-6 shadow-sm dark:bg-dark-card md:p-10">
            <div className="flex flex-col gap-5 border-b border-slate-200 pb-6 sm:flex-row sm:items-start sm:justify-between dark:border-slate-700">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                  MelodyStore
                </p>
                <h2 className="mt-2 text-3xl font-display font-bold">
                  Invoice
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  #{selectedOrder.orderNumber}
                </p>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-sm text-slate-500">Issued</p>
                <p className="font-semibold">
                  {new Date(selectedOrder.createdAt).toLocaleDateString()}
                </p>
                <p className="mt-2 text-sm text-slate-500">Payment</p>
                <p className="font-semibold">{selectedOrder.paymentStatus}</p>
              </div>
            </div>
            <div className="grid gap-5 border-b border-slate-200 py-6 sm:grid-cols-2 dark:border-slate-700">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Bill to
                </p>
                <p className="mt-2 font-semibold">
                  {selectedOrder.customer?.name || "Unknown customer"}
                </p>
                <p className="text-sm text-slate-500">
                  {selectedOrder.customer?.email}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Ship to
                </p>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  {selectedOrder.shippingAddress?.street ||
                    "Address unavailable"}
                </p>
                <p className="text-sm text-slate-500">
                  {[
                    selectedOrder.shippingAddress?.city,
                    selectedOrder.shippingAddress?.state,
                    selectedOrder.shippingAddress?.zip,
                  ]
                    .filter(Boolean)
                    .join(", ")}
                </p>
              </div>
            </div>
            <div className="py-6">
              <table className="w-full text-left">
                <thead className="border-b border-slate-200 text-xs uppercase text-slate-500 dark:border-slate-700">
                  <tr>
                    <th className="pb-3">Item</th>
                    <th className="pb-3 text-center">Qty</th>
                    <th className="pb-3 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                  {(selectedOrder.items || []).map((item, index) => (
                    <tr key={`${item.name}-${index}`}>
                      <td className="py-3 font-medium">{item.name}</td>
                      <td className="py-3 text-center">{item.quantity}</td>
                      <td className="py-3 text-right">
                        {money(item.total || item.price * item.quantity)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="ml-auto max-w-xs space-y-2 border-t border-slate-200 pt-4 text-sm dark:border-slate-700">
              <div className="flex justify-between">
                <span className="text-slate-500">Subtotal</span>
                <span>{money(selectedOrder.subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Tax</span>
                <span>{money(selectedOrder.tax)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Shipping</span>
                <span>{money(selectedOrder.shipping)}</span>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-3 text-lg font-bold dark:border-slate-700">
                <span>Total</span>
                <span className="text-primary">
                  {money(selectedOrder.total)}
                </span>
              </div>
            </div>
          </article>
        ) : (
          <div className="flex min-h-64 items-center justify-center rounded-2xl bg-white text-slate-500 shadow-sm dark:bg-dark-card">
            No invoice selected.
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default Invoices;
