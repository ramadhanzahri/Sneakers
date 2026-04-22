import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { SlidersHorizontal, Grid3X3, List, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { products, getBrands, getCategories } from '../data/products';
import { Breadcrumb } from '../components/Breadcrumb';

export function AllProductsPage() {
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500]);
  const [sortBy, setSortBy] = useState<'default' | 'price-low' | 'price-high' | 'name'>('default');
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const brands = getBrands();
  const categories = getCategories();

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (selectedBrands.length > 0) {
      result = result.filter(p => selectedBrands.includes(p.brand));
    }
    if (selectedCategories.length > 0) {
      result = result.filter(p => selectedCategories.includes(p.category));
    }
    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    return result;
  }, [selectedBrands, selectedCategories, priceRange, sortBy]);

  const toggleBrand = (brand: string) => {
    setSelectedBrands(prev =>
      prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
    );
  };

  const toggleCategory = (category: string) => {
    setSelectedCategories(prev =>
      prev.includes(category) ? prev.filter(c => c !== category) : [...prev, category]
    );
  };

  const clearFilters = () => {
    setSelectedBrands([]);
    setSelectedCategories([]);
    setPriceRange([0, 500]);
  };

  const activeFiltersCount = selectedBrands.length + selectedCategories.length + (priceRange[1] < 500 ? 1 : 0);

  return (
    <div className="min-h-screen bg-surface pt-24 pb-16">
      <div className="max-w-[1280px] mx-auto px-8">
        <div className="mb-8">
          <Breadcrumb items={[{ label: 'Shop' }]} />
          <h1 className="text-4xl font-extrabold text-on-surface mt-4 tracking-tight">All Products</h1>
          <p className="text-on-surface-variant mt-2">{filteredProducts.length} products available</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Mobile Filter Toggle */}
          <div className="lg:hidden flex items-center justify-between mb-4">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 bg-surface-container px-4 py-2 rounded-lg font-medium text-sm border border-outline-variant/30"
            >
              <SlidersHorizontal size={16} />
              Filters {activeFiltersCount > 0 && <span className="bg-primary-container text-on-primary-container text-xs px-1.5 py-0.5 rounded-full">{activeFiltersCount}</span>}
            </button>
            <div className="flex items-center gap-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-surface-container border border-outline-variant/30 rounded-lg px-3 py-2 text-sm text-on-surface outline-none focus:border-primary-container"
              >
                <option value="default">Sort by</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name">Name</option>
              </select>
            </div>
          </div>

          {/* Sidebar Filters */}
          <aside className={`lg:w-64 flex-shrink-0 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="space-y-6 bg-surface-container-low rounded-xl p-6 border border-outline-variant/20">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-on-surface">Filters</h3>
                {activeFiltersCount > 0 && (
                  <button onClick={clearFilters} className="text-xs text-primary-container hover:underline flex items-center gap-1">
                    <X size={12} /> Clear all
                  </button>
                )}
              </div>

              {/* Brand Filter */}
              <div>
                <h4 className="font-semibold text-sm text-on-surface mb-3">Brand</h4>
                <div className="space-y-2">
                  {brands.map(brand => (
                    <label key={brand} className="flex items-center gap-2 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={selectedBrands.includes(brand)}
                        onChange={() => toggleBrand(brand)}
                        className="w-4 h-4 rounded border-outline-variant accent-primary-container cursor-pointer"
                      />
                      <span className="text-sm text-on-surface-variant group-hover:text-on-surface transition-colors">{brand}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Category Filter */}
              <div>
                <h4 className="font-semibold text-sm text-on-surface mb-3">Category</h4>
                <div className="space-y-2">
                  {categories.map(cat => (
                    <label key={cat} className="flex items-center gap-2 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={selectedCategories.includes(cat)}
                        onChange={() => toggleCategory(cat)}
                        className="w-4 h-4 rounded border-outline-variant accent-primary-container cursor-pointer"
                      />
                      <span className="text-sm text-on-surface-variant group-hover:text-on-surface transition-colors">{cat}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div>
                <h4 className="font-semibold text-sm text-on-surface mb-3">Price Range</h4>
                <div className="flex items-center gap-2 text-sm text-on-surface-variant mb-2">
                  <span>${priceRange[0]}</span>
                  <span>-</span>
                  <span>${priceRange[1]}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={500}
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                  className="w-full accent-primary-container"
                />
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            {/* Desktop Sort & View */}
            <div className="hidden lg:flex items-center justify-between mb-6">
              <span className="text-sm text-on-surface-variant">{filteredProducts.length} results</span>
              <div className="flex items-center gap-4">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="bg-surface-container border border-outline-variant/30 rounded-lg px-3 py-2 text-sm text-on-surface outline-none focus:border-primary-container"
                >
                  <option value="default">Sort by</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="name">Name</option>
                </select>
                <div className="flex bg-surface-container rounded-lg border border-outline-variant/30">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-l-lg ${viewMode === 'grid' ? 'bg-on-surface text-surface' : 'text-on-surface-variant hover:text-on-surface'}`}
                  >
                    <Grid3X3 size={18} />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-r-lg ${viewMode === 'list' ? 'bg-on-surface text-surface' : 'text-on-surface-variant hover:text-on-surface'}`}
                  >
                    <List size={18} />
                  </button>
                </div>
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-on-surface-variant text-lg">No products match your filters.</p>
                <button onClick={clearFilters} className="mt-4 text-primary-container hover:underline font-medium">Clear all filters</button>
              </div>
            ) : (
              <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1'}`}>
                {filteredProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    className={`group bg-surface-container-lowest rounded-xl overflow-hidden border border-outline-variant/30 hover:shadow-lg transition-all duration-300 ${viewMode === 'list' ? 'flex gap-6' : ''}`}
                  >
                    <Link to={`/products/${product.id}`} className={`relative overflow-hidden bg-[#F9FAFB] dark:bg-[#1a1c25] ${viewMode === 'list' ? 'w-48 h-48 flex-shrink-0' : 'aspect-square'}`}>
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {product.isLimited && (
                        <div className="absolute top-3 left-3 bg-on-surface text-surface text-xs font-semibold tracking-[0.05em] px-3 py-1 rounded-full">
                          LIMITED
                        </div>
                      )}
                    </Link>
                    <div className={`p-5 flex flex-col ${viewMode === 'list' ? 'flex-1 justify-center' : ''}`}>
                      <div className="text-on-surface-variant text-xs font-semibold uppercase tracking-wider mb-1">{product.brand}</div>
                      <Link to={`/products/${product.id}`}>
                        <h3 className="text-on-surface font-bold text-lg leading-tight mb-2 hover:text-primary-container transition-colors">{product.name}</h3>
                      </Link>
                      <p className="text-on-surface-variant font-light">${product.price.toFixed(2)}</p>
                      {viewMode === 'list' && (
                        <p className="text-sm text-on-surface-variant mt-2 line-clamp-2">{product.description}</p>
                      )}
                      <div className="mt-4 flex gap-2">
                        <Link
                          to={`/products/${product.id}`}
                          className="flex-1 bg-surface-container text-on-surface font-semibold text-sm tracking-[0.05em] py-2.5 rounded-lg text-center hover:bg-surface-variant transition-colors border border-outline-variant/30"
                        >
                          View Details
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}