// import { useState, useContext } from 'react';
// import { Link, NavLink } from 'react-router-dom';
// import { motion } from 'framer-motion';
// import {
//   ShoppingCartIcon,
//   UserIcon,
//   Bars3Icon,
//   XMarkIcon,
//   MusicalNoteIcon
// } from '@heroicons/react/24/outline';
// import { CartContext } from '../../context/CartContext';
// import ThemeToggle from '../common/ThemeToggle';

// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const { itemCount } = useContext(CartContext);

//   const navLinks = [
//     { to: '/', label: 'Home' },
//     { to: '/products', label: 'Instruments' },
//     { to: '/about', label: 'About' },
//     { to: '/contact', label: 'Contact' },
//   ];

//   return (
//     <nav className="bg-white dark:bg-gray-900 shadow-md sticky top-0 z-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center h-20">
//           {/* Logo */}
//           <Link to="/" className="flex items-center space-x-2 group">
//             <MusicalNoteIcon className="h-10 w-10 text-primary group-hover:scale-110 transition-transform" />
//             <span className="text-2xl font-display font-bold gradient-text">
//               MelodyStore
//             </span>
//           </Link>

//           {/* Desktop Navigation */}
//           <div className="hidden md:flex items-center space-x-8">
//             {navLinks.map((link) => (
//               <NavLink
//                 key={link.to}
//                 to={link.to}
//                 className={({ isActive }) =>
//                   `text-gray-700 hover:text-primary transition-colors duration-200 font-medium relative ${
//                     isActive ? 'text-primary' : ''
//                   }`
//                 }
//               >
//                 {link.label}
//                 {({ isActive }) => isActive && (
//                   <motion.span
//                     layoutId="underline"
//                     className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary"
//                   />
//                 )}
//               </NavLink>
//             ))}
//           </div>

//           {/* Action Buttons */}
//           <div className="hidden md:flex items-center space-x-4">
//              <ThemeToggle />
//             <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
//               <UserIcon className="h-6 w-6 text-gray-700" />
//             </button>
//             <Link to="/cart" className="relative">
//               <div className="p-2 rounded-full hover:bg-gray-100 transition-colors">
//                 <ShoppingCartIcon className="h-6 w-6 text-gray-700" />
//                 {itemCount > 0 && (
//                   <motion.span
//                     initial={{ scale: 0 }}
//                     animate={{ scale: 1 }}
//                     className="absolute -top-1 -right-1 bg-secondary text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center"
//                   >
//                     {itemCount}
//                   </motion.span>
//                 )}
//               </div>
//             </Link>
//           </div>

//           {/* Mobile Menu Button */}
//           <button
//             onClick={() => setIsOpen(!isOpen)}
//             className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
//             aria-label="Toggle menu"
//           >
//             {isOpen ? (
//               <XMarkIcon className="h-6 w-6" />
//             ) : (
//               <Bars3Icon className="h-6 w-6" />
//             )}
//           </button>
//         </div>
//       </div>

//       {/* Mobile Navigation */}
//       {isOpen && (
//         <motion.div
//           initial={{ opacity: 0, height: 0 }}
//           animate={{ opacity: 1, height: 'auto' }}
//           exit={{ opacity: 0, height: 0 }}
//           className="md:hidden bg-white dark:bg-gray-900 border-t"
//         >
//           <div className="px-4 py-4 space-y-3">
//             {navLinks.map((link) => (
//               <NavLink
//                 key={link.to}
//                 to={link.to}
//                 onClick={() => setIsOpen(false)}
//                 className={({ isActive }) =>
//                   `block px-4 py-2 rounded-lg transition-colors ${
//                     isActive
//                       ? 'bg-primary/10 text-primary'
//                       : 'hover:bg-gray-100 text-gray-700'
//                   }`
//                 }
//               >
//                 {link.label}
//               </NavLink>
//             ))}
//             <div className="flex items-center space-x-4 pt-2 border-t">
//               <ThemeToggle />
//               <button className="p-2 rounded-full hover:bg-gray-100">
//                 <UserIcon className="h-6 w-6" />
//               </button>
//               <Link to="/cart" className="relative" onClick={() => setIsOpen(false)}>
//                 <ShoppingCartIcon className="h-6 w-6" />
//                 {itemCount > 0 && (
//                   <span className="absolute -top-1 -right-1 bg-secondary text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
//                     {itemCount}
//                   </span>
//                 )}
//               </Link>
//             </div>
//           </div>
//         </motion.div>
//       )}
//     </nav>
//   );
// };

// export default Navbar;

// import { useState } from 'react';
// import { Link, NavLink } from 'react-router-dom';
// import { motion } from 'framer-motion';
// import {
//   ShoppingCartIcon,
//   UserIcon,
//   Bars3Icon,
//   XMarkIcon,
//   MusicalNoteIcon
// } from '@heroicons/react/24/outline';
// import { useCart } from '../../context/CartContext';
// import ThemeToggle from './ThemeToggle';

// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const { itemCount } = useCart();

//   const navLinks = [
//     { to: '/', label: 'Home' },
//     { to: '/products', label: 'Instruments' },
//     { to: '/about', label: 'About' },
//     { to: '/contact', label: 'Contact' },
//   ];

//   return (
//     <nav className="bg-white dark:bg-dark-card shadow-md dark:shadow-2xl sticky top-0 z-50 transition-colors duration-300">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center h-20">
//           {/* Logo */}
//           <Link to="/" className="flex items-center space-x-2 group">
//             <MusicalNoteIcon className="h-10 w-10 text-primary group-hover:scale-110 transition-transform" />
//             <span className="text-2xl font-display font-bold gradient-text">
//               MelodyStore
//             </span>
//           </Link>

//           {/* Desktop Navigation */}
//           <div className="hidden md:flex items-center space-x-8">
//             {navLinks.map((link) => (
//               <NavLink
//                 key={link.to}
//                 to={link.to}
//                 className={({ isActive }) =>
//                   `text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors duration-200 font-medium relative ${
//                     isActive ? 'text-primary dark:text-primary' : ''
//                   }`
//                 }
//               >
//                 {link.label}
//                 {({ isActive }) => isActive && (
//                   <motion.span
//                     layoutId="underline"
//                     className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary"
//                   />
//                 )}
//               </NavLink>
//             ))}
//           </div>

//           {/* Action Buttons */}
//           <div className="hidden md:flex items-center space-x-4">
//             <ThemeToggle />
//             <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-dark-hover transition-colors">
//               <UserIcon className="h-6 w-6 text-gray-700 dark:text-gray-300" />
//             </button>
//             <Link to="/cart" className="relative">
//               <div className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-dark-hover transition-colors">
//                 <ShoppingCartIcon className="h-6 w-6 text-gray-700 dark:text-gray-300" />
//                 {itemCount > 0 && (
//                   <motion.span
//                     initial={{ scale: 0 }}
//                     animate={{ scale: 1 }}
//                     className="absolute -top-1 -right-1 bg-secondary text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center shadow-lg shadow-secondary/30"
//                   >
//                     {itemCount}
//                   </motion.span>
//                 )}
//               </div>
//             </Link>
//           </div>

//           {/* Mobile Menu Button */}
//           <button
//             onClick={() => setIsOpen(!isOpen)}
//             className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-hover transition-colors"
//             aria-label="Toggle menu"
//           >
//             {isOpen ? (
//               <XMarkIcon className="h-6 w-6 text-gray-700 dark:text-gray-300" />
//             ) : (
//               <Bars3Icon className="h-6 w-6 text-gray-700 dark:text-gray-300" />
//             )}
//           </button>
//         </div>
//       </div>

//       {/* Mobile Navigation */}
//       {isOpen && (
//         <motion.div
//           initial={{ opacity: 0, height: 0 }}
//           animate={{ opacity: 1, height: 'auto' }}
//           exit={{ opacity: 0, height: 0 }}
//           className="md:hidden bg-white dark:bg-dark-card border-t dark:border-gray-700 transition-colors duration-300"
//         >
//           <div className="px-4 py-4 space-y-3">
//             {navLinks.map((link) => (
//               <NavLink
//                 key={link.to}
//                 to={link.to}
//                 onClick={() => setIsOpen(false)}
//                 className={({ isActive }) =>
//                   `block px-4 py-2 rounded-lg transition-colors ${
//                     isActive
//                       ? 'bg-primary/10 dark:bg-primary/20 text-primary'
//                       : 'hover:bg-gray-100 dark:hover:bg-dark-hover text-gray-700 dark:text-gray-300'
//                   }`
//                 }
//               >
//                 {link.label}
//               </NavLink>
//             ))}
//             <div className="flex items-center justify-between pt-2 border-t dark:border-gray-700">
//               <div className="flex items-center space-x-4">
//                 <ThemeToggle />
//                 <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-dark-hover transition-colors">
//                   <UserIcon className="h-6 w-6 text-gray-700 dark:text-gray-300" />
//                 </button>
//                 <Link to="/cart" className="relative" onClick={() => setIsOpen(false)}>
//                   <div className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-dark-hover transition-colors">
//                     <ShoppingCartIcon className="h-6 w-6 text-gray-700 dark:text-gray-300" />
//                     {itemCount > 0 && (
//                       <span className="absolute -top-1 -right-1 bg-secondary text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center shadow-lg shadow-secondary/30">
//                         {itemCount}
//                       </span>
//                     )}
//                   </div>
//                 </Link>
//               </div>
//             </div>
//           </div>
//         </motion.div>
//       )}
//     </nav>
//   );
// };

// export default Navbar;

import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ShoppingCartIcon,
  UserIcon,
  Bars3Icon,
  XMarkIcon,
  MusicalNoteIcon,
  BellIcon,
} from "@heroicons/react/24/outline";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import ThemeToggle from "./ThemeToggle";
import { notificationAPI } from "../../services/api";

const NotificationBell = () => {
  const [notifications, setNotifications] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  const loadNotifications = async () => {
    try {
      const response = await notificationAPI.getAll();
      setNotifications(response.data?.data || []);
    } catch (error) {
      console.error("Failed to load notifications:", error);
    }
  };

  useEffect(() => {
    loadNotifications();
    const interval = window.setInterval(loadNotifications, 30000);
    return () => window.clearInterval(interval);
  }, []);

  const toggleNotifications = async () => {
    const opening = !isOpen;
    setIsOpen(opening);

    if (opening) {
      setNotifications((current) =>
        current.map((notification) => ({ ...notification, isRead: true })),
      );
      try {
        await notificationAPI.markAllRead();
      } catch (error) {
        console.error("Failed to mark notifications as read:", error);
      }
    }
  };

  const unreadCount = notifications.filter(
    (notification) => !notification.isRead,
  ).length;

  return (
    <div className="relative">
      <button
        type="button"
        onClick={toggleNotifications}
        className="relative rounded-full p-2 text-gray-700 transition-colors hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-dark-hover"
        aria-label="Open notifications"
      >
        <BellIcon className="h-6 w-6" />
        {unreadCount > 0 && (
          <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-secondary px-1 text-xs font-bold text-white">
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>
        )}
      </button>
      {isOpen && (
        <div className="absolute right-0 top-12 z-50 w-80 rounded-2xl border border-gray-200 bg-white p-3 shadow-xl dark:border-gray-700 dark:bg-dark-card">
          <div className="flex items-center justify-between border-b border-gray-200 pb-2 dark:border-gray-700">
            <h3 className="font-semibold text-gray-900 dark:text-gray-100">
              Notifications
            </h3>
            <span className="text-xs text-gray-500">
              {notifications.length} total
            </span>
          </div>
          <div className="max-h-80 overflow-y-auto">
            {notifications.slice(0, 8).map((notification) => (
              <div
                key={notification.id}
                className={`border-b border-gray-100 py-3 last:border-0 dark:border-gray-700 ${notification.isRead ? "opacity-70" : ""}`}
              >
                <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                  {notification.title}
                </p>
                <p className="mt-1 text-xs text-gray-600 dark:text-gray-400">
                  {notification.message}
                </p>
                <p className="mt-1 text-[11px] text-gray-400">
                  {new Date(notification.createdAt).toLocaleString()}
                </p>
              </div>
            ))}
            {!notifications.length && (
              <p className="py-6 text-center text-sm text-gray-500">
                No notifications yet.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { itemCount } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/products", label: "Instruments" },
    { to: "/about", label: "About" },
    { to: "/contact", label: "Contact" },
    ...(user ? [{ to: "/dashboard", label: "Dashboard" }] : []),
  ];

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const avatarUrl = user?.avatar;

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50 transition-colors duration-300 dark:bg-dark-card dark:shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <MusicalNoteIcon className="h-10 w-10 text-primary group-hover:scale-110 transition-transform" />
            <span className="text-2xl font-display font-bold gradient-text">
              MelodyStore
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `text-gray-700 hover:text-primary transition-colors duration-200 font-medium relative dark:text-gray-300 dark:hover:text-primary ${
                    isActive ? "text-primary dark:text-primary" : ""
                  }`
                }
              >
                {link.label}
                {({ isActive }) =>
                  isActive && (
                    <motion.span
                      layoutId="underline"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary"
                    />
                  )
                }
              </NavLink>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            {user && <NotificationBell />}
            <ThemeToggle />

            {user ? (
              <>
                <Link
                  to="/dashboard"
                  className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary/10 dark:border-primary/30 dark:bg-primary/10"
                >
                  {avatarUrl ? (
                    <img
                      src={avatarUrl}
                      alt="User avatar"
                      className="h-6 w-6 rounded-full object-cover"
                    />
                  ) : (
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                      {(user?.firstName || "A").charAt(0)}
                      {(user?.lastName || "U").charAt(0)}
                    </span>
                  )}
                  Dashboard
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-2 rounded-full bg-gray-900 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-gray-700 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-primary/90"
              >
                <UserIcon className="h-4 w-4" />
                Login
              </Link>
            )}

            <Link to="/cart" className="relative">
              <div className="p-2 rounded-full hover:bg-gray-100 transition-colors dark:hover:bg-dark-hover">
                <ShoppingCartIcon className="h-6 w-6 text-gray-700 dark:text-gray-300" />
                {itemCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 bg-secondary text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center"
                  >
                    {itemCount}
                  </motion.span>
                )}
              </div>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors dark:hover:bg-dark-hover"
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <XMarkIcon className="h-6 w-6 text-gray-700 dark:text-gray-300" />
            ) : (
              <Bars3Icon className="h-6 w-6 text-gray-700 dark:text-gray-300" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-white border-t dark:bg-dark-card dark:border-gray-700"
        >
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `block px-4 py-2 rounded-lg transition-colors ${
                    isActive
                      ? "bg-primary/10 text-primary dark:bg-primary/20"
                      : "hover:bg-gray-100 text-gray-700 dark:hover:bg-dark-hover dark:text-gray-300"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <div className="flex items-center justify-between gap-3 pt-2 border-t dark:border-gray-700">
              <div className="flex items-center gap-3">
                {user && <NotificationBell />}
                <ThemeToggle />
                {user ? (
                  <>
                    <Link
                      to="/dashboard"
                      onClick={() => setIsOpen(false)}
                      className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-2 text-sm font-medium text-primary dark:border-primary/30 dark:bg-primary/10"
                    >
                      <UserIcon className="h-4 w-4" />
                      Dashboard
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setIsOpen(false);
                        handleLogout();
                      }}
                      className="rounded-full bg-gray-900 px-3 py-2 text-sm font-medium text-white dark:bg-white dark:text-gray-900"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <Link
                    to="/login"
                    onClick={() => setIsOpen(false)}
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-3 py-2 text-sm font-medium text-white"
                  >
                    <UserIcon className="h-4 w-4" />
                    Login
                  </Link>
                )}
              </div>

              <Link
                to="/cart"
                className="relative"
                onClick={() => setIsOpen(false)}
              >
                <ShoppingCartIcon className="h-6 w-6 text-gray-700 dark:text-gray-300" />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-secondary text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </nav>
  );
};

export default Navbar;
