import { useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  HiOutlineMenu,
  HiOutlineX,
  HiOutlineHome,
  HiOutlineUsers,
  HiOutlineShoppingBag,
  HiOutlineTag,
  HiOutlineClipboardList,
  HiOutlineCog,
  HiOutlineLogout,
  HiOutlineChartBar,
  HiOutlineDocumentReport,
  HiOutlineDocumentText,
  HiOutlineCube,
  HiOutlineTruck,
  HiOutlineCreditCard,
  HiOutlineRefresh,
  HiOutlineLockClosed,
  HiOutlineMail,
  HiOutlinePhotograph,
  HiOutlineDocument,
  HiOutlineBell,
  HiOutlineDatabase,
  HiOutlineShieldCheck,
  HiOutlineCollection,
  HiOutlinePencilAlt,
  HiOutlineChatAlt2,
} from "react-icons/hi";
import { useAuth } from "../../context/AuthContext";
import ThemeToggle from "../../components/common/ThemeToggle";

const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const menuSections = [
    {
      label: "Dashboard",
      items: [
        { icon: HiOutlineHome, label: "Overview", path: "/dashboard" },
        {
          icon: HiOutlineChartBar,
          label: "Analytics",
          path: "/dashboard/analytics",
        },
        {
          icon: HiOutlineDocumentReport,
          label: "Reports",
          path: "/dashboard/reports",
        },
        {
          icon: HiOutlineClipboardList,
          label: "Audit Log",
          path: "/dashboard/activity",
        },
      ],
    },
    {
      label: "E-Commerce",
      items: [
        {
          icon: HiOutlineShoppingBag,
          label: "Products",
          path: "/dashboard/products",
          roles: ["SUPER_ADMIN", "ADMIN", "STAFF"],
        },
        {
          icon: HiOutlineTag,
          label: "Categories",
          path: "/dashboard/categories",
          roles: ["SUPER_ADMIN", "ADMIN", "STAFF"],
        },
        {
          icon: HiOutlineCube,
          label: "Inventory",
          path: "/dashboard/inventory",
        },
        {
          icon: HiOutlineClipboardList,
          label: "Orders",
          path: "/dashboard/orders",
          roles: ["SUPER_ADMIN", "ADMIN", "STAFF"],
        },
        {
          icon: HiOutlineUsers,
          label: "Customers",
          path: "/dashboard/customers",
        },
        {
          icon: HiOutlineChatAlt2,
          label: "Reviews",
          path: "/dashboard/reviews",
        },
        {
          icon: HiOutlineTruck,
          label: "Shipping",
          path: "/dashboard/shipping",
        },
      ],
    },
    {
      label: "Finance",
      items: [
        {
          icon: HiOutlineCreditCard,
          label: "Payments",
          path: "/dashboard/payments",
        },
        {
          icon: HiOutlineDocumentText,
          label: "Invoices",
          path: "/dashboard/invoices",
          roles: ["SUPER_ADMIN", "ADMIN", "STAFF"],
        },
        {
          icon: HiOutlineRefresh,
          label: "Refunds",
          path: "/dashboard/refunds",
        },
        {
          icon: HiOutlineDocumentReport,
          label: "Reports",
          path: "/dashboard/finance-reports",
        },
      ],
    },
    {
      label: "Users",
      items: [
        {
          icon: HiOutlineUsers,
          label: "Users (Staff)",
          path: "/dashboard/users",
          roles: ["SUPER_ADMIN", "ADMIN"],
        },
        {
          icon: HiOutlineUsers,
          label: "Customers",
          path: "/dashboard/customers",
        },
        {
          icon: HiOutlineShieldCheck,
          label: "Roles & Permissions",
          path: "/dashboard/roles",
        },
        {
          icon: HiOutlineClipboardList,
          label: "Audit Log",
          path: "/dashboard/activity",
        },
      ],
    },
    {
      label: "Marketing",
      items: [
        { icon: HiOutlineTag, label: "Coupons", path: "/dashboard/coupons" },
        {
          icon: HiOutlineTag,
          label: "Discounts",
          path: "/dashboard/discounts",
        },
        {
          icon: HiOutlineMail,
          label: "Email Campaigns",
          path: "/dashboard/email-campaigns",
        },
        {
          icon: HiOutlinePhotograph,
          label: "Banners",
          path: "/dashboard/banners",
        },
      ],
    },
    {
      label: "Content",
      items: [
        { icon: HiOutlineDocument, label: "Pages", path: "/dashboard/pages" },
        {
          icon: HiOutlinePencilAlt,
          label: "Blog Posts",
          path: "/dashboard/blog-posts",
        },
        {
          icon: HiOutlinePhotograph,
          label: "Media Library",
          path: "/dashboard/media",
        },
        {
          icon: HiOutlineChatAlt2,
          label: "Testimonials",
          path: "/dashboard/testimonials",
        },
      ],
    },
    {
      label: "System",
      items: [
        { icon: HiOutlineCog, label: "Settings", path: "/dashboard/settings" },
        {
          icon: HiOutlineBell,
          label: "Notifications",
          path: "/dashboard/notifications",
        },
        { icon: HiOutlineDatabase, label: "Backup", path: "/dashboard/backup" },
        {
          icon: HiOutlineLockClosed,
          label: "Security",
          path: "/dashboard/security",
        },
      ],
    },
  ];

  const filteredMenuSections = menuSections
    .map((section) => ({
      ...section,
      items: section.items.filter(
        (item) => !item.roles || item.roles.includes(user?.role || "CUSTOMER"),
      ),
    }))
    .filter((section) => section.items.length > 0);

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  const userName =
    `${user?.firstName || "Admin"} ${user?.lastName || "User"}`.trim();
  const userRole = (user?.role || "ADMIN").toLowerCase().replace("_", " ");

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-dark-bg transition-colors duration-300">
      <motion.aside
        initial={false}
        animate={{ width: sidebarOpen ? 280 : 88 }}
        className="fixed left-0 top-0 z-40 flex h-screen flex-col overflow-hidden bg-white/90 shadow-2xl backdrop-blur-md dark:bg-dark-card/95 border-r border-slate-200 dark:border-slate-700"
      >
        <div className="flex items-center justify-between h-20 px-4 border-b border-slate-200 dark:border-slate-700">
          <div className="flex items-center space-x-3 overflow-hidden">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-xl shadow-lg">
              🎵
            </div>
            {sidebarOpen && (
              <span className="text-xl font-display font-bold gradient-text whitespace-nowrap">
                MelodyStore
              </span>
            )}
          </div>

          <button
            onClick={() => setSidebarOpen((prev) => !prev)}
            className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700"
            aria-label="Toggle sidebar"
          >
            {sidebarOpen ? (
              <HiOutlineX className="h-5 w-5" />
            ) : (
              <HiOutlineMenu className="h-5 w-5" />
            )}
          </button>
        </div>

        <nav className="min-h-0 flex-1 space-y-5 overflow-y-auto p-4 pb-6">
          {filteredMenuSections.map((section) => (
            <div key={section.label}>
              {sidebarOpen && (
                <p className="mb-2 px-3 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500">
                  {section.label}
                </p>
              )}
              <div className="space-y-1">
                {section.items.map((item) => {
                  const active = location.pathname === item.path;
                  const Icon = item.icon;

                  return (
                    <button
                      key={`${section.label}-${item.label}`}
                      onClick={() => navigate(item.path)}
                      title={!sidebarOpen ? item.label : undefined}
                      className={`flex w-full items-center rounded-xl px-3 py-2.5 text-left transition-all duration-200 ${
                        active
                          ? "bg-gradient-to-r from-primary/10 to-secondary/10 text-primary shadow-inner dark:from-primary/20 dark:to-secondary/20"
                          : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700"
                      }`}
                    >
                      <Icon className="h-5 w-5 flex-shrink-0" />
                      {sidebarOpen && (
                        <span className="ml-3 truncate text-sm font-medium">
                          {item.label}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          <button
            onClick={handleLogout}
            className="mt-6 flex w-full items-center rounded-2xl px-3 py-3 text-left text-red-500 transition hover:bg-red-50 dark:hover:bg-red-900/20"
          >
            <HiOutlineLogout className="h-5 w-5 flex-shrink-0" />
            {sidebarOpen && <span className="ml-3 font-medium">Logout</span>}
          </button>
        </nav>

        <div className="flex-shrink-0 border-t border-slate-200 p-4 dark:border-slate-700">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-primary to-secondary text-sm font-bold text-white shadow-md">
              {user?.avatar ? (
                <img
                  src={user.avatar}
                  alt="User avatar"
                  className="h-full w-full object-cover"
                />
              ) : (
                <>
                  {user?.firstName?.charAt(0) || "A"}
                  {user?.lastName?.charAt(0) || "U"}
                </>
              )}
            </div>
            {sidebarOpen && (
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-slate-800 dark:text-slate-200">
                  {userName}
                </p>
                <p className="truncate text-xs text-slate-500 dark:text-slate-400 capitalize">
                  {userRole}
                </p>
              </div>
            )}
            <ThemeToggle />
          </div>
        </div>
      </motion.aside>

      <div
        className={`transition-all duration-300 ${sidebarOpen ? "ml-[280px]" : "ml-[88px]"}`}
      >
        <div className="p-6 md:p-8">
          <Outlet />

          <footer className="mt-8 flex justify-center">
            <div className="w-full max-w-4xl rounded-2xl border border-slate-200 bg-white/80 px-6 py-4 text-center shadow-sm backdrop-blur-sm dark:border-slate-700 dark:bg-dark-card/80">
              <p className="text-sm text-slate-600 dark:text-slate-300">
                MelodyStore dashboard • {new Date().getFullYear()}
              </p>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
