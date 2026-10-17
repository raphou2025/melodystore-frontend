import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import ThemeToggle from '../common/ThemeToggle';
import {
  HiOutlineHome,
  HiOutlineUsers,
  HiOutlineShoppingBag,
  HiOutlineTag,
  HiOutlineClipboardList,
  HiOutlineCog,
  HiOutlineLogout,
  HiOutlineChartBar,
  HiOutlineMenu,
  HiOutlineX,
} from 'react-icons/hi';

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const menuItems = [
    { icon: HiOutlineHome, label: 'Dashboard', path: '/dashboard' },
    { icon: HiOutlineChartBar, label: 'Analytics', path: '/dashboard/analytics' },
    { icon: HiOutlineUsers, label: 'Users', path: '/dashboard/users', roles: ['SUPER_ADMIN', 'ADMIN'] },
    { icon: HiOutlineShoppingBag, label: 'Products', path: '/dashboard/products', roles: ['SUPER_ADMIN', 'ADMIN', 'STAFF'] },
    { icon: HiOutlineTag, label: 'Categories', path: '/dashboard/categories', roles: ['SUPER_ADMIN', 'ADMIN', 'STAFF'] },
    { icon: HiOutlineClipboardList, label: 'Orders', path: '/dashboard/orders', roles: ['SUPER_ADMIN', 'ADMIN', 'STAFF'] },
    { icon: HiOutlineCog, label: 'Settings', path: '/dashboard/settings' },
  ];

  const filteredMenuItems = menuItems.filter(item => {
    if (!item.roles) return true;
    return item.roles.includes(user?.role);
  });

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 p-2 rounded-lg bg-white dark:bg-dark-card shadow-lg hover:bg-gray-100 dark:hover:bg-dark-hover transition-colors lg:hidden"
      >
        {isOpen ? <HiOutlineX className="w-6 h-6" /> : <HiOutlineMenu className="w-6 h-6" />}
      </button>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: isOpen ? 280 : 0 }}
        className={`fixed left-0 top-0 h-full bg-white dark:bg-dark-card shadow-2xl z-40 overflow-hidden transition-all duration-300 ${
          isOpen ? 'w-[280px]' : 'w-0'
        } lg:w-[280px]`}
      >
        <div className="h-full flex flex-col">
          {/* Logo */}
          <div className="flex items-center h-20 px-6 border-b dark:border-gray-700">
            <span className="text-2xl mr-2">🎵</span>
            <span className="text-xl font-display font-bold gradient-text">
              MelodyStore
            </span>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
            {filteredMenuItems.map((item) => (
              <NavLink
                key={item.label}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center px-4 py-3 rounded-xl transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-primary/10 to-secondary/10 text-primary dark:from-primary/20 dark:to-secondary/20'
                      : 'hover:bg-gray-100 dark:hover:bg-dark-hover text-gray-600 dark:text-gray-400'
                  }`
                }
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                <span className="ml-3 font-medium">{item.label}</span>
              </NavLink>
            ))}
          </nav>

          {/* Bottom */}
          <div className="p-4 border-t dark:border-gray-700 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center text-white font-bold">
                  {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-800 dark:text-gray-200">
                    {user?.firstName} {user?.lastName}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">
                    {user?.role?.toLowerCase().replace('_', ' ')}
                  </p>
                </div>
              </div>
              <ThemeToggle />
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center w-full px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
            >
              <HiOutlineLogout className="w-5 h-5" />
              <span className="ml-3 font-medium">Logout</span>
            </button>
          </div>
        </div>
      </motion.aside>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default Sidebar;