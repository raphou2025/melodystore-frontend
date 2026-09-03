// import { motion } from "framer-motion";
// import ProductCard from "../products/ProductCard";

// const featuredProducts = [
//   {
//     id: 1,
//     name: "Yamaha C3X Grand Piano",
//     category: "Pianos",
//     price: 24999,
//     rating: 4.9,
//     reviews: 127,
//     image:
//       "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=400&h=400&fit=crop&crop=center",
//     badge: "Premium",
//   },
//   {
//     id: 2,
//     name: "Gibson Les Paul Standard",
//     category: "Guitars",
//     price: 2499,
//     rating: 4.8,
//     reviews: 89,
//     image:
//       "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400&h=400&fit=crop&crop=center",
//     badge: "Best Seller",
//   },
//   {
//     id: 3,
//     name: "Stradivarius Violin",
//     category: "Strings",
//     price: 15999,
//     rating: 5.0,
//     reviews: 45,
//     image:
//       "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400&h=400&fit=crop&crop=center",
//     badge: "Luxury",
//   },
//   {
//     id: 4,
//     name: "DW Design Series Drum Kit",
//     category: "Drums",
//     price: 3299,
//     rating: 4.7,
//     reviews: 63,
//     image:
//       "https://images.unsplash.com/photo-1525201548942-d8732f6617a0?w=400&h=400&fit=crop&crop=center",
//     badge: "Pro",
//   },
// ];

// const FeaturedProducts = () => {
//   return (
//     <section className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           className="text-center mb-12"
//         >
//           <h2 className="text-4xl md:text-5xl font-display font-bold">
//             Featured <span className="gradient-text">Instruments</span>
//           </h2>
//           <p className="mt-4 text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
//             Handpicked selection of the finest instruments for discerning
//             musicians
//           </p>
//         </motion.div>

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
//           {featuredProducts.map((product, index) => (
//             <motion.div
//               key={product.id}
//               initial={{ opacity: 0, y: 30 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5, delay: index * 0.1 }}
//             >
//               <ProductCard product={product} />
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default FeaturedProducts;

import { motion } from 'framer-motion';
import ProductCard from '../products/ProductCard';

const featuredProducts = [
  {
    id: 1,
    name: 'Yamaha C3X Grand Piano',
    category: 'Pianos',
    price: 24999,
    rating: 4.9,
    reviews: 127,
    image: 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=400&h=400&fit=crop&crop=center',
    badge: 'Premium'
  },
  {
    id: 2,
    name: 'Gibson Les Paul Standard',
    category: 'Guitars',
    price: 2499,
    rating: 4.8,
    reviews: 89,
    image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400&h=400&fit=crop&crop=center',
    badge: 'Best Seller'
  },
  {
    id: 3,
    name: 'Stradivarius Violin',
    category: 'Strings',
    price: 15999,
    rating: 5.0,
    reviews: 45,
    image: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400&h=400&fit=crop&crop=center',
    badge: 'Luxury'
  },
  {
    id: 4,
    name: 'DW Design Series Drum Kit',
    category: 'Drums',
    price: 3299,
    rating: 4.7,
    reviews: 63,
    image: 'https://images.unsplash.com/photo-1525201548942-d8732f6617a0?w=400&h=400&fit=crop&crop=center',
    badge: 'Pro'
  }
];

const FeaturedProducts = () => {
  return (
    <section className="py-20 bg-white dark:bg-dark-card transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-800 dark:text-gray-200 transition-colors duration-300">
            Featured <span className="gradient-text">Instruments</span>
          </h2>
          <p className="mt-4 text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto transition-colors duration-300">
            Handpicked selection of the finest instruments for discerning musicians
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
