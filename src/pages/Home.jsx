// import Hero from '../components/home/Hero';
// import FeaturedProducts from '../components/home/FeaturedProducts';
// import Categories from '../components/home/Categories';
// import Testimonials from '../components/home/Testimonials';


// const Home = () => {
//   return (
//     <div>
//       <Hero />
//       <FeaturedProducts />
//       <Categories />
//       <Testimonials />
//     </div>
//   );
// };

// export default Home;

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productAPI } from '../services/api';
import Hero from '../components/home/Hero';
import ProductCard from '../components/products/ProductCard';
import Categories from '../components/home/Categories';
import InstrumentPromotion from '../components/home/InstrumentPromotion';
import InstrumentGuide from '../components/home/InstrumentGuide';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await productAPI.getAll();
        setFeaturedProducts(response.data.data || []);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div>
      <Hero />
      
      <section className="py-20 bg-white dark:bg-dark-card transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-display font-bold text-center mb-12">
            Featured <span className="gradient-text">Instruments</span>
          </h2>
          
          {loading ? (
            <div className="text-center">Loading...</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.slice(0, 4).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
          {!loading && featuredProducts.length > 4 && (
            <div className="mt-10 text-center">
              <Link to="/products" className="btn-primary inline-block">
                View More
              </Link>
            </div>
          )}
        </div>
      </section>
      
      <Categories />
      <InstrumentPromotion />
      <InstrumentGuide />
    </div>
  );
};

export default Home;