// import { useContext } from "react";
// import { Link } from "react-router-dom";
// import { motion } from "framer-motion";
// import { ShoppingCartIcon, StarIcon } from "@heroicons/react/24/solid";
// import { CartContext } from "../../context/CartContext";

// const ProductCard = ({ product }) => {
//   const { addToCart } = useContext(CartContext);

//   return (
//     <motion.div
//       whileHover={{ y: -8 }}
//       className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg dark:shadow-gray-900/30 overflow-hidden card-hover transition-colors duration-300"
//     >
//       <Link to={`/product/${product.id}`} className="block relative">
//         <div className="relative overflow-hidden aspect-square">
//           <img
//             src={product.image}
//             alt={product.name}
//             className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
//             loading="lazy"
//           />
//           {product.badge && (
//             <span className="absolute top-4 left-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
//               {product.badge}
//             </span>
//           )}
//           <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
//         </div>
//       </Link>

//       <div className="p-5">
//         <div className="flex items-center justify-between mb-2">
//           <span className="text-sm text-primary font-semibold">
//             {product.category}
//           </span>
//           <div className="flex items-center gap-1">
//             <StarIcon className="h-4 w-4 text-yellow-400" />
//             <span className="text-sm font-medium">{product.rating}</span>
//             {product.reviews && (
//               <span className="text-xs text-gray-400">({product.reviews})</span>
//             )}
//           </div>
//         </div>

//         <Link to={`/product/${product.id}`}>
//           <h3 className="text-lg font-semibold hover:text-primary transition-colors line-clamp-1">
//             {product.name}
//           </h3>
//         </Link>

//         <div className="flex items-center justify-between mt-4">
//           <span className="text-2xl font-bold gradient-text">
//             ${product.price.toLocaleString()}
//           </span>
//           <motion.button
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//             onClick={() => addToCart(product)}
//             className="bg-primary text-white p-3 rounded-full hover:bg-opacity-90 transition-colors shadow-lg shadow-primary/30"
//             aria-label="Add to cart"
//           >
//             <ShoppingCartIcon className="h-5 w-5" />
//           </motion.button>
//         </div>
//       </div>
//     </motion.div>
//   );
// };

// export default ProductCard;

import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlineShoppingCart, HiStar } from 'react-icons/hi';
import { useCart } from '../../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart, isInCart } = useCart();

  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="group bg-white dark:bg-dark-card rounded-2xl shadow-lg dark:shadow-2xl overflow-hidden transition-colors duration-300"
    >
      <Link to={`/product/${product.id}`} className="block relative">
        <div className="relative overflow-hidden aspect-square">
          <img
            src={product.images?.[0] || 'https://via.placeholder.com/400'}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          {product.badge && (
            <span className="absolute top-4 left-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
              {product.badge}
            </span>
          )}
        </div>
      </Link>

      <div className="p-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-primary font-semibold">
            {product.category?.name || product.category}
          </span>
          <div className="flex items-center gap-1">
            <HiStar className="h-4 w-4 text-yellow-400" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {product.rating || 0}
            </span>
          </div>
        </div>

        <Link to={`/product/${product.id}`}>
          <h3 className="text-lg font-semibold hover:text-primary transition-colors line-clamp-1 text-gray-800 dark:text-gray-200">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center justify-between mt-4">
          <span className="text-2xl font-bold gradient-text">
            ${product.price?.toLocaleString()}
          </span>
          
          <button
            onClick={() => addToCart(product)}
            className={`p-3 rounded-full transition-all duration-300 ${
              isInCart(product.id)
                ? 'bg-green-500 hover:bg-green-600 text-white'
                : 'bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/30'
            }`}
          >
            <HiOutlineShoppingCart className="h-5 w-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
