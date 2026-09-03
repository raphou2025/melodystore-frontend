// import { useState } from "react";
// import { motion } from "framer-motion";
// import ProductGrid from "../components/products/ProductGrid";
// import ProductFilters from "../components/products/ProductFilters";

// const Products = () => {
//   const [filters, setFilters] = useState({
//     category: "All",
//     priceRange: [0, 30000],
//     rating: 0,
//   });

//   return (
//     <motion.div
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1 }}
//       transition={{ duration: 0.5 }}
//       className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
//     >
//       <div className="mb-8">
//         <h1 className="text-4xl md:text-5xl font-display font-bold">
//           Our <span className="gradient-text">Instruments</span>
//         </h1>
//         <p className="text-gray-600 dark:text-gray-300 mt-2">
//           Explore our collection of premium musical instruments
//         </p>
//       </div>

//       <div className="flex flex-col md:flex-row gap-8">
//         <aside className="md:w-64 flex-shrink-0">
//           <ProductFilters filters={filters} setFilters={setFilters} />
//         </aside>
//         <main className="flex-1">
//           <ProductGrid filters={filters} />
//         </main>
//       </div>
//     </motion.div>
//   );
// };

// export default Products;


import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { productAPI, categoryAPI } from '../services/api';
import ProductCard from '../components/products/ProductCard';
import ProductFilters from '../components/products/ProductFilters';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    category: 'All',
    priceRange: [0, 30000],
    rating: 0
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Fetch categories
        const categoriesRes = await categoryAPI.getAll();
        setCategories(categoriesRes.data.data || []);
        
        // Fetch products
        const productsRes = await productAPI.getAll();
        setProducts(productsRes.data.data || []);
        
      } catch (err) {
        console.error('Error fetching data:', err);
        setError('Failed to load products. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Filter products based on selected filters
  const filteredProducts = products.filter(product => {
    // Category filter
    if (filters.category !== 'All' && product.category?.name !== filters.category) {
      return false;
    }
    // Price filter
    if (product.price > filters.priceRange[1]) {
      return false;
    }
    // Rating filter
    if (filters.rating > 0 && (product.rating || 0) < filters.rating) {
      return false;
    }
    return true;
  });

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        <p className="mt-4 text-gray-600 dark:text-gray-400">Loading instruments...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <p className="text-red-500 text-lg">{error}</p>
        <button 
          onClick={() => window.location.reload()}
          className="mt-4 btn-primary"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
    >
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-display font-bold">
          Our <span className="gradient-text">Instruments</span>
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          {filteredProducts.length} instruments available
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        <aside className="md:w-64 flex-shrink-0">
          <ProductFilters 
            filters={filters} 
            setFilters={setFilters}
            categories={categories}
          />
        </aside>
        
        <main className="flex-1">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 dark:text-gray-400 text-lg">
                No instruments found matching your criteria.
              </p>
              <button
                onClick={() => setFilters({ category: 'All', priceRange: [0, 30000], rating: 0 })}
                className="mt-4 text-primary hover:underline"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </main>
      </div>
    </motion.div>
  );
};

export default Products;