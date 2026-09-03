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

import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ShoppingCartIcon, 
  UserIcon, 
  Bars3Icon, 
  XMarkIcon,
  MusicalNoteIcon 
} from '@heroicons/react/24/outline';
import { useCart } from '../../context/CartContext';
import ThemeToggle from './ThemeToggle';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { itemCount } = useCart();

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/products', label: 'Instruments' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
  ];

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
                    isActive ? 'text-primary dark:text-primary' : ''
                  }`
                }
              >
                {link.label}
                {({ isActive }) => isActive && (
                  <motion.span
                    layoutId="underline"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary"
                  />
                )}
              </NavLink>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <ThemeToggle />
            <button className="p-2 rounded-full hover:bg-gray-100 transition-colors dark:hover:bg-dark-hover">
              <UserIcon className="h-6 w-6 text-gray-700 dark:text-gray-300" />
            </button>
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
          animate={{ opacity: 1, height: 'auto' }}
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
                      ? 'bg-primary/10 text-primary dark:bg-primary/20'
                      : 'hover:bg-gray-100 text-gray-700 dark:hover:bg-dark-hover dark:text-gray-300'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <div className="flex items-center space-x-4 pt-2 border-t dark:border-gray-700">
              <ThemeToggle />
              <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-dark-hover">
                <UserIcon className="h-6 w-6 text-gray-700 dark:text-gray-300" />
              </button>
              <Link to="/cart" className="relative" onClick={() => setIsOpen(false)}>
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