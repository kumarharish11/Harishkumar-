import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Filter, SlidersHorizontal } from 'lucide-react';
import { MOCK_PRODUCTS } from '../constants';
import { useStore } from '../context/StoreContext';
import { Product } from '../types';

const Shop: React.FC = () => {
  const { addToCart } = useStore();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedGender, setSelectedGender] = useState<string>('All');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 300]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const categories = ['All', ...Array.from(new Set(MOCK_PRODUCTS.map(p => p.category)))];
  const genders = ['All', 'Female', 'Male', 'Unisex'];

  const filteredProducts = useMemo(() => {
    return MOCK_PRODUCTS.filter(product => {
      const matchCategory = selectedCategory === 'All' || product.category === selectedCategory;
      const matchGender = selectedGender === 'All' || product.gender === selectedGender;
      const matchPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
      const matchSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.brand.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCategory && matchGender && matchPrice && matchSearch;
    });
  }, [selectedCategory, selectedGender, priceRange, searchQuery]);

  return (
    <div className="bg-brand-50 min-h-screen pb-20">
      <div className="bg-brand-900 text-brand-50 py-12 mb-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-serif mb-2">The Collection</h1>
          <p className="text-brand-200">Discover your signature scent</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Mobile Filter Toggle */}
          <button 
            className="lg:hidden flex items-center justify-center gap-2 bg-white p-3 rounded shadow"
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter size={18} /> Filters
          </button>

          {/* Sidebar Filters */}
          <div className={`lg:w-1/4 ${showFilters ? 'block' : 'hidden'} lg:block`}>
            <div className="bg-white p-6 rounded-lg shadow-sm sticky top-24">
              <h3 className="text-lg font-serif font-semibold mb-4 flex items-center gap-2">
                <SlidersHorizontal size={18} /> Refine
              </h3>
              
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
                <input
                  type="text"
                  placeholder="Search perfumes..."
                  className="w-full border-gray-300 border rounded-md p-2 focus:ring-brand-500 focus:border-brand-500"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <div className="mb-6">
                <h4 className="font-medium mb-2 text-gray-900">Category</h4>
                <div className="space-y-2">
                  {categories.map(cat => (
                    <label key={cat} className="flex items-center">
                      <input
                        type="radio"
                        name="category"
                        className="text-brand-600 focus:ring-brand-500"
                        checked={selectedCategory === cat}
                        onChange={() => setSelectedCategory(cat)}
                      />
                      <span className="ml-2 text-gray-600">{cat}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <h4 className="font-medium mb-2 text-gray-900">Gender</h4>
                <div className="space-y-2">
                  {genders.map(g => (
                    <label key={g} className="flex items-center">
                      <input
                        type="radio"
                        name="gender"
                        className="text-brand-600 focus:ring-brand-500"
                        checked={selectedGender === g}
                        onChange={() => setSelectedGender(g)}
                      />
                      <span className="ml-2 text-gray-600">{g}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-2 text-gray-900">Max Price: ${priceRange[1]}</h4>
                <input
                  type="range"
                  min="0"
                  max="300"
                  step="10"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                  className="w-full h-2 bg-brand-200 rounded-lg appearance-none cursor-pointer accent-brand-600"
                />
              </div>
            </div>
          </div>

          {/* Product Grid */}
          <div className="lg:w-3/4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <div key={product.id} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden group">
                  <div className="relative aspect-square overflow-hidden bg-gray-100">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {product.originalPrice && (
                      <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">Sale</span>
                    )}
                    <button 
                       onClick={() => addToCart(product)}
                       className="absolute bottom-4 right-4 bg-white p-2 rounded-full shadow-lg hover:bg-brand-600 hover:text-white transition-colors translate-y-12 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 duration-300"
                    >
                      <span className="sr-only">Add to Cart</span>
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
                    </button>
                  </div>
                  <div className="p-4">
                    <p className="text-sm text-brand-600 font-medium mb-1">{product.brand}</p>
                    <Link to={`/product/${product.id}`}>
                      <h3 className="font-serif text-lg text-gray-900 mb-1 hover:text-brand-700">{product.name}</h3>
                    </Link>
                    <p className="text-gray-500 text-sm mb-3 line-clamp-2">{product.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-gray-900">${product.price}</span>
                      {product.originalPrice && (
                        <span className="text-sm text-gray-400 line-through">${product.originalPrice}</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {filteredProducts.length === 0 && (
              <div className="text-center py-20">
                <p className="text-gray-500 text-lg">No perfumes match your criteria.</p>
                <button 
                  onClick={() => {
                    setSelectedCategory('All');
                    setSelectedGender('All');
                    setPriceRange([0, 300]);
                    setSearchQuery('');
                  }}
                  className="mt-4 text-brand-600 hover:underline"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;
