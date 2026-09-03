// import { motion } from 'framer-motion';
// import { HiOutlineSun, HiOutlineMoon } from 'react-icons/hi';
// import { useTheme } from '../../context/ThemeContext';

// const ThemeToggle = () => {
//   const { darkMode, toggleTheme } = useTheme();

//   return (
//     <motion.button
//       whileHover={{ scale: 1.05 }}
//       whileTap={{ scale: 0.95 }}
//       onClick={toggleTheme}
//       className="relative p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
//       aria-label="Toggle theme"
//     >
//       <div className="relative w-6 h-6">
//         <motion.div
//           initial={false}
//           animate={{
//             rotate: darkMode ? 0 : 180,
//             scale: darkMode ? 1 : 0,
//           }}
//           transition={{ duration: 0.3 }}
//           className="absolute inset-0"
//         >
//           <HiOutlineMoon className="w-6 h-6 text-gray-700 dark:text-gray-300" />
//         </motion.div>
//         <motion.div
//           initial={false}
//           animate={{
//             rotate: darkMode ? -180 : 0,
//             scale: darkMode ? 0 : 1,
//           }}
//           transition={{ duration: 0.3 }}
//           className="absolute inset-0"
//         >
//           <HiOutlineSun className="w-6 h-6 text-yellow-500" />
//         </motion.div>
//       </div>
//     </motion.button>
//   );
// };

// export default ThemeToggle;

import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';
import { HiOutlineSun, HiOutlineMoon } from 'react-icons/hi';

const ThemeToggle = () => {
  const { darkMode, toggleTheme } = useTheme();

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={toggleTheme}
      className="relative w-14 h-8 rounded-full bg-gray-200 transition-colors duration-300 shadow-inner dark:bg-gray-700"
      aria-label="Toggle theme"
    >
      <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary/20 to-secondary/20 opacity-50 dark:from-primary/40 dark:to-secondary/40" />
      
      <motion.div
        className="absolute top-1 left-1 w-6 h-6 rounded-full bg-white shadow-lg flex items-center justify-center transition-colors duration-300 dark:bg-gray-800"
        animate={{
          x: darkMode ? 24 : 0,
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 30
        }}
      >
        {darkMode ? (
          <HiOutlineMoon className="w-3.5 h-3.5 text-primary" />
        ) : (
          <HiOutlineSun className="w-3.5 h-3.5 text-yellow-500" />
        )}
      </motion.div>
    </motion.button>
  );
};

export default ThemeToggle;