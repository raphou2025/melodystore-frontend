const ProductFilters = ({ filters, setFilters, categories = [] }) => {
  const categoryNames = ['All', ...categories.map((category) => category.name)];

  // Handle category change
  const handleCategoryChange = (category) => {
    setFilters({
      ...filters,
      category: category
    });
  };

  // Handle price range change
  const handlePriceChange = (value) => {
    setFilters({
      ...filters,
      priceRange: [0, parseInt(value)]
    });
  };

  // Handle rating change
  const handleRatingChange = (rating) => {
    setFilters({
      ...filters,
      rating: rating
    });
  };

  // Reset all filters
  const resetFilters = () => {
    setFilters({
      category: 'All',
      priceRange: [0, 30000],
      rating: 0
    });
  };

  // Remove individual filter
  const removeFilter = (type) => {
    const newFilters = { ...filters };
    switch(type) {
      case 'category':
        newFilters.category = 'All';
        break;
      case 'price':
        newFilters.priceRange = [0, 30000];
        break;
      case 'rating':
        newFilters.rating = 0;
        break;
      default:
        break;
    }
    setFilters(newFilters);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
      <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
        <span>Filters</span>
        <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">
          {filters.category !== 'All' ? 'Active' : 'All'}
        </span>
      </h3>
      
      {/* Category Filter */}
      <div className="mb-6">
        <h4 className="font-medium mb-3 text-gray-700">Category</h4>
        <div className="space-y-2">
          {categoryNames.map((category) => (
            <label key={category} className="flex items-center space-x-2 cursor-pointer group">
              <input
                type="radio"
                name="category"
                value={category}
                checked={filters.category === category || (category === 'All' && !filters.category)}
                onChange={(e) => handleCategoryChange(e.target.value)}
                className="text-primary focus:ring-primary h-4 w-4"
              />
              <span className={`text-gray-700 group-hover:text-primary transition-colors ${
                (filters.category === category || (category === 'All' && !filters.category)) 
                  ? 'text-primary font-medium' 
                  : ''
              }`}>
                {category}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range Filter */}
      <div className="mb-6">
        <h4 className="font-medium mb-3 text-gray-700">Price Range</h4>
        <div className="space-y-2">
          <input
            type="range"
            min="0"
            max="30000"
            step="100"
            value={filters.priceRange[1]}
            onChange={(e) => handlePriceChange(e.target.value)}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
          />
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">$0</span>
            <span className="text-primary font-semibold">${filters.priceRange[1].toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Rating Filter */}
      <div className="mb-6">
        <h4 className="font-medium mb-3 text-gray-700">Minimum Rating</h4>
        <div className="flex gap-2">
          {[0, 4, 4.5, 5].map((rating) => (
            <button
              key={rating}
              onClick={() => handleRatingChange(rating)}
              className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                filters.rating === rating
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {rating === 0 ? 'All' : `${rating}+ ⭐`}
            </button>
          ))}
        </div>
      </div>

      {/* Reset Button */}
      <button
        onClick={resetFilters}
        className="w-full btn-primary text-center text-sm py-2"
      >
        Reset All Filters
      </button>

      {/* Active Filters */}
      {(filters.category !== 'All' || filters.priceRange[1] < 30000 || filters.rating > 0) && (
        <div className="mt-4 pt-4 border-t">
          <p className="text-xs text-gray-500 mb-2">Active Filters:</p>
          <div className="flex flex-wrap gap-1">
            {filters.category !== 'All' && (
              <span className="inline-flex items-center gap-1 bg-primary/10 text-primary text-xs px-2 py-1 rounded-full">
                {filters.category}
                <button 
                  onClick={() => removeFilter('category')}
                  className="hover:text-red-500 ml-1"
                >
                  ×
                </button>
              </span>
            )}
            {filters.priceRange[1] < 30000 && (
              <span className="inline-flex items-center gap-1 bg-primary/10 text-primary text-xs px-2 py-1 rounded-full">
                ${filters.priceRange[1]}+
                <button 
                  onClick={() => removeFilter('price')}
                  className="hover:text-red-500 ml-1"
                >
                  ×
                </button>
              </span>
            )}
            {filters.rating > 0 && (
              <span className="inline-flex items-center gap-1 bg-primary/10 text-primary text-xs px-2 py-1 rounded-full">
                {filters.rating}+ ⭐
                <button 
                  onClick={() => removeFilter('rating')}
                  className="hover:text-red-500 ml-1"
                >
                  ×
                </button>
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductFilters;