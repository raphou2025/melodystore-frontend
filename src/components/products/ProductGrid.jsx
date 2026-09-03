import { useState, useEffect } from 'react';
import ProductCard from './ProductCard';

// Mock data
const allProducts = [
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
  },
  {
    id: 5,
    name: 'Steinway Model D Concert Grand',
    category: 'Pianos',
    price: 89999,
    rating: 5.0,
    reviews: 34,
    image: 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=400&h=400&fit=crop&crop=center',
    badge: 'Elite'
  },
  {
    id: 6,
    name: 'Fender American Professional II',
    category: 'Guitars',
    price: 1599,
    rating: 4.6,
    reviews: 112,
    image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400&h=400&fit=crop&crop=center',
    badge: 'New'
  }
];

const ProductGrid = ({ filters }) => {
  const [products, setProducts] = useState([]);
  const [sortBy, setSortBy] = useState('featured');

  useEffect(() => {
    // Default filters if undefined
    const defaultFilters = {
      category: 'All',
      priceRange: [0, 30000],
      rating: 0
    };

    // Use provided filters or default
    const currentFilters = filters || defaultFilters;
    
    // Safely extract values with defaults
    const category = currentFilters.category || 'All';
    const priceRange = currentFilters.priceRange || [0, 30000];
    const rating = currentFilters.rating || 0;

    let filtered = [...allProducts];
    
    // Apply category filter
    if (category && category !== 'All') {
      filtered = filtered.filter(p => p.category === category);
    }
    
    // Apply price filter
    if (priceRange && priceRange.length > 0) {
      const maxPrice = priceRange[1] || 30000;
      filtered = filtered.filter(p => p.price <= maxPrice);
    }
    
    // Apply rating filter
    if (rating > 0) {
      filtered = filtered.filter(p => p.rating >= rating);
    }
    
    // Apply sorting
    switch(sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }
    
    setProducts(filtered);
  }, [filters, sortBy]);

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-display font-bold">
            {products.length} Instruments
          </h2>
          <p className="text-sm text-gray-500">Discover your perfect instrument</p>
        </div>
        <select 
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary bg-white"
        >
          <option value="featured">Sort by: Featured</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating">Rating</option>
        </select>
      </div>
      
      {products.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No instruments found matching your criteria.</p>
          <p className="text-gray-400">Try adjusting your filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductGrid;