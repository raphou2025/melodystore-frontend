// import { motion } from "framer-motion";
// import { Link } from "react-router-dom";

// const categories = [
//   {
//     name: "Pianos",
//     image:
//       "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=600&h=400&fit=crop&crop=center",
//     count: 45,
//     icon: "🎹",
//   },
//   {
//     name: "Guitars",
//     image:
//       "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=600&h=400&fit=crop&crop=center",
//     count: 78,
//     icon: "🎸",
//   },
//   {
//     name: "Strings",
//     image:
//       "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=600&h=400&fit=crop&crop=center",
//     count: 32,
//     icon: "🎻",
//   },
//   {
//     name: "Drums",
//     image:
//       "https://images.unsplash.com/photo-1525201548942-d8732f6617a0?w=600&h=400&fit=crop&crop=center",
//     count: 24,
//     icon: "🥁",
//   },
// ];

// const Categories = () => {
//   return (
//     <section className="py-20 bg-gradient-to-br from-primary/5 to-secondary/5 dark:from-gray-800/5 dark:to-gray-700/5 transition-colors duration-300">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           className="text-center mb-12"
//         >
//           <h2 className="text-4xl md:text-5xl font-display font-bold">
//             Browse <span className="gradient-text">Categories</span>
//           </h2>
//           <p className="mt-4 text-xl text-gray-600 dark:text-gray-300">
//             Find your perfect instrument
//           </p>
//         </motion.div>

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//           {categories.map((category, index) => (
//             <motion.div
//               key={category.name}
//               initial={{ opacity: 0, scale: 0.9 }}
//               whileInView={{ opacity: 1, scale: 1 }}
//               transition={{ duration: 0.5, delay: index * 0.1 }}
//               whileHover={{ y: -8 }}
//               className="group relative overflow-hidden rounded-2xl shadow-xl cursor-pointer"
//             >
//               <img
//                 src={category.image}
//                 alt={category.name}
//                 className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
//               <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
//                 <div className="text-4xl mb-2">{category.icon}</div>
//                 <h3 className="text-2xl font-display font-bold">
//                   {category.name}
//                 </h3>
//                 <p className="text-sm opacity-80">
//                   {category.count} instruments
//                 </p>
//                 <Link
//                   to="/products"
//                   className="inline-block mt-2 text-sm font-semibold hover:underline"
//                 >
//                   Explore →
//                 </Link>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Categories;

import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const categories = [
  {
    name: 'Pianos',
    image: 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=600&h=400&fit=crop&crop=center',
    count: 45,
    icon: '🎹'
  },
  {
    name: 'Guitars',
    image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=600&h=400&fit=crop&crop=center',
    count: 78,
    icon: '🎸'
  },
  {
    name: 'Strings',
    image: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=600&h=400&fit=crop&crop=center',
    count: 32,
    icon: '🎻'
  },
  {
    name: 'Drums',
    image: 'https://images.unsplash.com/photo-1525201548942-d8732f6617a0?w=600&h=400&fit=crop&crop=center',
    count: 24,
    icon: '🥁'
  }
];

const Categories = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-primary/5 to-secondary/5 dark:from-primary/10 dark:to-secondary/10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-800 dark:text-gray-200 transition-colors duration-300">
            Browse <span className="gradient-text">Categories</span>
          </h2>
          <p className="mt-4 text-xl text-gray-600 dark:text-gray-400 transition-colors duration-300">
            Find your perfect instrument
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-2xl shadow-xl cursor-pointer"
            >
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <div className="text-4xl mb-2">{category.icon}</div>
                <h3 className="text-2xl font-display font-bold">{category.name}</h3>
                <p className="text-sm opacity-80">{category.count} instruments</p>
                <Link
                  to="/products"
                  className="inline-block mt-2 text-sm font-semibold hover:underline"
                >
                  Explore →
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
