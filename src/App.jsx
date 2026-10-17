// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import { CartProvider } from "./context/CartContext";
// import Navbar from "./components/common/Navbar";
// import Footer from "./components/common/Footer";
// import Home from "./pages/Home";
// import Products from "./pages/Products";
// import ProductDetail from "./pages/ProductDetail";
// import Cart from "./pages/Cart";
// import About from "./pages/About";
// import Contact from "./pages/Contact";

// function App() {
//   return (
//     <CartProvider>
//       <Router>
//         <div className="min-h-screen flex flex-col bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-300">
//           <Navbar />
//           <main className="flex-grow">
//             <Routes>
//               <Route path="/" element={<Home />} />
//               <Route path="/products" element={<Products />} />
//               <Route path="/product/:id" element={<ProductDetail />} />
//               <Route path="/cart" element={<Cart />} />
//               <Route path="/about" element={<About />} />
//               <Route path="/contact" element={<Contact />} />
//             </Routes>
//           </main>
//           <Footer />
//         </div>
//       </Router>
//     </CartProvider>
//   );
// }

// export default App;

// With new design with dashboard and admin control dashboard, the App.jsx file will be updated to include authentication, role-based access control, and a more complex routing structure. The new design will incorporate protected routes for authenticated users and role-based routes for admin and staff users. The following is a proposed structure for the updated App.jsx file:

import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { CartProvider } from "./context/CartContext";
import { ThemeProvider } from "./context/ThemeContext";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/common/Navbar";
import Footer from "./components/common/Footer";
import ProtectedRoute from "./components/common/ProtectedRoute";
import RoleBasedRoute from "./components/common/RoleBasedRoute";

// Public Pages
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

// Dashboard Pages
import DashboardLayout from "./pages/dashboard/DashboardLayout";
import MainDashboard from "./pages/dashboard/MainDashboard";
import AnalyticsDashboard from "./pages/dashboard/AnalyticsDashboard";
import AdminDashboard from "./pages/dashboard/AdminDashboard";
import ProductsManagement from "./pages/dashboard/ProductsManagement";
import CategoriesManagement from "./pages/dashboard/CategoriesManagement";
import OrdersManagement from "./pages/dashboard/OrdersManagement";
import Reports from "./pages/dashboard/Reports";
import Invoices from "./pages/dashboard/Invoices";
import UsersManagement from "./pages/dashboard/UsersManagement";
import Settings from "./pages/dashboard/Settings";
import DashboardModule from "./pages/dashboard/DashboardModule";

function AppShell() {
  const location = useLocation();
  const showFooter = !location.pathname.startsWith("/dashboard");

  return (
    <div className="min-h-screen flex flex-col bg-light dark:bg-dark-bg text-gray-900 dark:text-gray-100 transition-colors duration-300">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Dashboard Routes - Protected */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<MainDashboard />} />
            <Route path="analytics" element={<AnalyticsDashboard />} />

            <Route
              path="admin"
              element={
                <RoleBasedRoute allowedRoles={["SUPER_ADMIN", "ADMIN"]}>
                  <AdminDashboard />
                </RoleBasedRoute>
              }
            />

            <Route
              path="products"
              element={
                <RoleBasedRoute
                  allowedRoles={["SUPER_ADMIN", "ADMIN", "STAFF"]}
                >
                  <ProductsManagement />
                </RoleBasedRoute>
              }
            />

            <Route
              path="categories"
              element={
                <RoleBasedRoute
                  allowedRoles={["SUPER_ADMIN", "ADMIN", "STAFF"]}
                >
                  <CategoriesManagement />
                </RoleBasedRoute>
              }
            />

            <Route
              path="orders"
              element={
                <RoleBasedRoute
                  allowedRoles={["SUPER_ADMIN", "ADMIN", "STAFF"]}
                >
                  <OrdersManagement />
                </RoleBasedRoute>
              }
            />

            <Route
              path="reports"
              element={
                <RoleBasedRoute
                  allowedRoles={["SUPER_ADMIN", "ADMIN", "STAFF"]}
                >
                  <Reports />
                </RoleBasedRoute>
              }
            />

            <Route
              path="invoices"
              element={
                <RoleBasedRoute
                  allowedRoles={["SUPER_ADMIN", "ADMIN", "STAFF"]}
                >
                  <Invoices />
                </RoleBasedRoute>
              }
            />

            <Route
              path="users"
              element={
                <RoleBasedRoute allowedRoles={["SUPER_ADMIN", "ADMIN"]}>
                  <UsersManagement />
                </RoleBasedRoute>
              }
            />

            <Route path="settings" element={<Settings />} />
            <Route
              path="activity"
              element={
                <DashboardModule
                  section="Dashboard"
                  title="Audit Logs"
                  description="Review the latest administrative actions across your store."
                />
              }
            />
            <Route
              path="inventory"
              element={
                <DashboardModule
                  section="E-Commerce"
                  title="Inventory"
                  description="Monitor stock levels and keep instrument availability accurate."
                />
              }
            />
            <Route
              path="customers"
              element={
                <DashboardModule
                  section="E-Commerce"
                  title="Customers"
                  description="Manage customer profiles, history, and account activity."
                />
              }
            />
            <Route
              path="reviews"
              element={
                <DashboardModule
                  section="E-Commerce"
                  title="Reviews"
                  description="Review customer feedback and keep your store reputation healthy."
                />
              }
            />
            <Route
              path="shipping"
              element={
                <DashboardModule
                  section="E-Commerce"
                  title="Shipping"
                  description="Track fulfillment workflows and delivery operations."
                />
              }
            />
            <Route
              path="payments"
              element={
                <DashboardModule
                  section="Finance"
                  title="Payments"
                  description="Monitor payment activity and transaction status."
                />
              }
            />
            <Route
              path="refunds"
              element={
                <DashboardModule
                  section="Finance"
                  title="Refunds"
                  description="Review and manage customer refund requests."
                />
              }
            />
            <Route
              path="finance-reports"
              element={
                <DashboardModule
                  section="Finance"
                  title="Finance Reports"
                  description="View financial summaries for your store operations."
                />
              }
            />
            <Route
              path="roles"
              element={
                <DashboardModule
                  section="Users"
                  title="Roles & Permissions"
                  description="Define access levels for staff and administrators."
                />
              }
            />
            <Route
              path="coupons"
              element={
                <DashboardModule
                  section="Marketing"
                  title="Coupons"
                  description="Create and monitor promotional coupon codes."
                />
              }
            />
            <Route
              path="discounts"
              element={
                <DashboardModule
                  section="Marketing"
                  title="Discounts"
                  description="Manage product and order discount rules."
                />
              }
            />
            <Route
              path="email-campaigns"
              element={
                <DashboardModule
                  section="Marketing"
                  title="Email Campaigns"
                  description="Plan customer communications and promotional campaigns."
                />
              }
            />
            <Route
              path="banners"
              element={
                <DashboardModule
                  section="Marketing"
                  title="Banners"
                  description="Manage promotional banners shown across the storefront."
                />
              }
            />
            <Route
              path="pages"
              element={
                <DashboardModule
                  section="Content"
                  title="Pages"
                  description="Manage the informational pages that support your storefront."
                />
              }
            />
            <Route
              path="blog-posts"
              element={
                <DashboardModule
                  section="Content"
                  title="Blog Posts"
                  description="Draft and organize editorial content for your customers."
                />
              }
            />
            <Route
              path="media"
              element={
                <DashboardModule
                  section="Content"
                  title="Media Library"
                  description="Organize images and other storefront media assets."
                />
              }
            />
            <Route
              path="testimonials"
              element={
                <DashboardModule
                  section="Content"
                  title="Testimonials"
                  description="Manage customer stories and featured testimonials."
                />
              }
            />
            <Route
              path="notifications"
              element={
                <DashboardModule
                  section="System"
                  title="Notifications"
                  description="Configure operational alerts for your admin team."
                />
              }
            />
            <Route
              path="backup"
              element={
                <DashboardModule
                  section="System"
                  title="Backup"
                  description="Review data backup status and recovery options."
                />
              }
            />
            <Route
              path="security"
              element={
                <DashboardModule
                  section="System"
                  title="Security"
                  description="Review security controls and account protection settings."
                />
              }
            />
          </Route>
        </Routes>
      </main>
      {showFooter && <Footer />}

      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: "#363636",
            color: "#fff",
            borderRadius: "12px",
            padding: "12px 20px",
            fontSize: "14px",
          },
          success: {
            style: {
              background: "#22c55e",
            },
            icon: "✅",
          },
          error: {
            style: {
              background: "#ef4444",
            },
            icon: "❌",
          },
        }}
      />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <CartProvider>
          <Router>
            <AppShell />
          </Router>
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
