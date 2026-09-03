// import { useParams, Link } from 'react-router-dom';
// import { useContext } from 'react';
// import { motion } from 'framer-motion';
// import { CartContext } from '../context/CartContext';
// import { ArrowLeftIcon, ShoppingCartIcon } from '@heroicons/react/24/outline';
// import ProductDetails from '../components/products/ProductDetails';

// // Mock data - in real app, fetch from API based on id
// const productData = {
//   1: {
//     id: 1,
//     name: 'Yamaha C3X Grand Piano',
//     category: 'Pianos',
//     price: 24999,
//     rating: 4.9,
//     reviews: 127,
//     image: 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=600&h=600&fit=crop&crop=center',
//     description: 'The Yamaha C3X is a masterpiece of acoustic engineering, delivering rich, resonant tones that inspire musicians of all levels. Featuring premium materials and meticulous craftsmanship, this grand piano offers exceptional playability and a warm, expressive sound.',
//     features: ['Premium spruce soundboard', 'Renner action mechanism', 'Solid brass hardware', 'Hand-rubbed polyester finish', 'Music rack with score holder'],
//     inStock: true,
//     badge: 'Premium'
//   },
//   2: {
//     id: 2,
//     name: 'Gibson Les Paul Standard',
//     category: 'Guitars',
//     price: 2499,
//     rating: 4.8,
//     reviews: 89,
//     image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=600&h=600&fit=crop&crop=center',
//     description: 'The Gibson Les Paul Standard is an iconic electric guitar that has shaped the sound of rock and roll. With its mahogany body, maple top, and powerful humbucker pickups, this guitar delivers the legendary tone that musicians have loved for decades.',
//     features: ['Mahogany body with maple top', 'Burstbucker pickups', 'Tune-o-matic bridge', 'Grover tuners', 'Hardshell case included'],
//     inStock: true,
//     badge: 'Best Seller'
//   },
//   3: {
//     id: 3,
//     name: 'Stradivarius Violin',
//     category: 'Strings',
//     price: 15999,
//     rating: 5.0,
//     reviews: 45,
//     image: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=600&h=600&fit=crop&crop=center',
//     description: 'A masterpiece of craftsmanship, this Stradivarius violin produces a sound of unparalleled beauty and projection. Handcrafted with the finest tonewoods and finished with a proprietary varnish, this instrument is a dream for professional musicians.',
//     features: ['Hand-carved spruce top', 'Flamed maple back and sides', 'Ebony fingerboard', 'Premium fittings', 'Custom case included'],
//     inStock: false,
//     badge: 'Luxury'
//   },
//   4: {
//     id: 4,
//     name: 'DW Design Series Drum Kit',
//     category: 'Drums',
//     price: 3299,
//     rating: 4.7,
//     reviews: 63,
//     image: 'https://images.unsplash.com/photo-1525201548942-d8732f6617a0?w=600&h=600&fit=crop&crop=center',
//     description: 'The DW Design Series drum kit combines professional quality with an accessible price point. Featuring premium maple shells and innovative hardware, this kit delivers the iconic DW sound that has made them a favorite among top drummers.',
//     features: ['North American maple shells', 'True-Pitch tuning system', 'Suspension tom mounts', 'Magnetic memory locks', 'Hardware pack included'],
//     inStock: true,
//     badge: 'Pro'
//   }
// };

// const ProductDetail = () => {
//   const { id } = useParams();
//   const { addToCart } = useContext(CartContext);
//   const product = productData[id] || productData[1];

//   if (!product) {
//     return (
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
//         <h2 className="text-3xl font-display font-bold">Product Not Found</h2>
//         <Link to="/products" className="btn-primary inline-block mt-4">
//           Back to Products
//         </Link>
//       </div>
//     );
//   }

//   return (
//     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//       <motion.div
//         initial={{ opacity: 0, x: -20 }}
//         animate={{ opacity: 1, x: 0 }}
//         transition={{ duration: 0.5 }}
//       >
//         <Link to="/products" className="inline-flex items-center gap-2 text-gray-600 hover:text-primary transition-colors mb-6 group">
//           <ArrowLeftIcon className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
//           Back to Products
//         </Link>
//       </motion.div>

//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.5, delay: 0.1 }}
//       >
//         <ProductDetails product={product} />
//       </motion.div>

//       {/* Related Products */}
//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.5, delay: 0.2 }}
//         className="mt-16 pt-8 border-t"
//       >
//         <h3 className="text-2xl font-display font-bold mb-6 text-center">
//           You Might Also <span className="gradient-text">Like</span>
//         </h3>
//         <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
//           {[1, 2, 3, 4].map((i) => (
//             <div key={i} className="bg-white rounded-xl shadow-md p-4 hover:shadow-xl transition-shadow">
//               <div className="w-full h-32 bg-gray-200 rounded-lg mb-3 animate-pulse"></div>
//               <div className="h-4 bg-gray-200 rounded mb-2 animate-pulse"></div>
//               <div className="h-4 bg-gray-200 rounded w-2/3 animate-pulse"></div>
//             </div>
//           ))}
//         </div>
//       </motion.div>
//     </div>
//   );
// };

// export default ProductDetail;

import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';  // ✅ Correct path
import { productAPI } from '../services/api';
import { ArrowLeftIcon, ShoppingCartIcon } from '@heroicons/react/24/outline';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await productAPI.getById(id);
        setProduct(response.data.data);
        setError(null);
      } catch (err) {
        console.error('Error fetching product:', err);
        setError('Product not found');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProduct();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        <p className="mt-4 text-gray-600 dark:text-gray-400">Loading product...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-3xl font-display font-bold">Product Not Found</h2>
        <Link to="/products" className="btn-primary inline-block mt-4">
          Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Link to="/products" className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-primary transition-colors mb-6 group">
          <ArrowLeftIcon className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
          Back to Products
        </Link>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="grid md:grid-cols-2 gap-12"
      >
        {/* Product Image */}
        <div className="relative">
          <img
            src={product.images?.[0] || 'https://via.placeholder.com/600'}
            alt={product.name}
            className="w-full rounded-2xl shadow-2xl"
          />
          {product.badge && (
            <span className="absolute top-4 left-4 bg-primary text-white text-sm font-bold px-4 py-1.5 rounded-full shadow-lg">
              {product.badge}
            </span>
          )}
          {product.stock > 0 ? (
            <span className="absolute top-4 right-4 bg-green-500 text-white text-sm font-bold px-4 py-1.5 rounded-full shadow-lg">
              In Stock
            </span>
          ) : (
            <span className="absolute top-4 right-4 bg-red-500 text-white text-sm font-bold px-4 py-1.5 rounded-full shadow-lg">
              Out of Stock
            </span>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <p className="text-primary font-semibold">{product.category?.name || 'Uncategorized'}</p>
            <h1 className="text-4xl font-display font-bold">{product.name}</h1>
            <div className="flex items-center gap-4 mt-2">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">
                    {i < Math.floor(product.rating || 0) ? '★' : '☆'}
                  </span>
                ))}
                <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">
                  ({product.rating || 0} • {product.reviewsCount || 0} reviews)
                </span>
              </div>
            </div>
          </div>

          <div className="text-4xl font-bold gradient-text">
            ${product.price?.toLocaleString()}
          </div>

          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            {product.description}
          </p>

          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => addToCart(product)}
              className="btn-primary flex-1 flex items-center justify-center gap-2 py-4"
            >
              <ShoppingCartIcon className="h-5 w-5" />
              Add to Cart
            </button>
            <button className="btn-secondary flex-1 py-4">
              Buy Now
            </button>
          </div>

          <div className="border-t dark:border-gray-700 pt-6">
            <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
              <span>✅ Free Shipping</span>
              <span>🔄 30-Day Returns</span>
              <span>🔒 Secure Checkout</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ProductDetail;