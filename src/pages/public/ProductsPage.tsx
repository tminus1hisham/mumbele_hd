import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  Filter, 
  ShoppingCart,
  X,
  ChevronDown,
  Grid3X3,
  LayoutList,
  Check,
  Package,
  Sparkles
} from 'lucide-react';
import { useInventoryStore } from '@/stores/inventoryStore';
import { useCartStore } from '@/stores/cartStore';
import { formatCurrency } from '@/lib/utils';
import { getCategoryColors, productCardStyles } from '@/lib/productImages';
import type { ProductCategory } from '@/types';

const categories: { value: ProductCategory | ''; label: string }[] = [
  { value: '', label: 'All Categories' },
  { value: 'plumbing', label: 'Plumbing' },
  { value: 'solar', label: 'Solar Power' },
  { value: 'tools', label: 'Tools' },
  { value: 'electrical', label: 'Electrical' },
];

const sortOptions = [
  { value: 'name', label: 'Name (A-Z)' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'stock', label: 'Availability' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: 'easeOut' as const,
    },
  },
};

export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { products, searchProducts } = useInventoryStore();
  const { addItem, itemCount } = useCartStore();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | ''>(
    (searchParams.get('category') as ProductCategory) || ''
  );
  const [showFilters, setShowFilters] = useState(false);
  const [addedToCart, setAddedToCart] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('name');

  let filteredProducts = searchProducts(searchQuery, selectedCategory || undefined);
  
  filteredProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-asc':
        return a.price - b.price;
      case 'price-desc':
        return b.price - a.price;
      case 'stock':
        return b.stockQuantity - a.stockQuantity;
      default:
        return a.name.localeCompare(b.name);
    }
  });

  useEffect(() => {
    if (selectedCategory) {
      setSearchParams({ category: selectedCategory });
    } else {
      setSearchParams({});
    }
  }, [selectedCategory, setSearchParams]);

  const handleAddToCart = (e: React.MouseEvent, product: typeof products[0]) => {
    e.preventDefault();
    e.stopPropagation();
    const result = addItem(product, 1);
    if (result.success) {
      setAddedToCart(product.id);
      setTimeout(() => setAddedToCart(null), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F7]">
      {/* Header Section */}
      <div className="bg-white border-b border-gray-100">
        <div className="container-premium py-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-[#E85D2B] font-semibold text-sm uppercase tracking-wider mb-2">
                  <Sparkles className="w-4 h-4" />
                  <span>Products</span>
                </div>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1A1A1A]">All Products</h1>
                <p className="text-[#6B7280] mt-2">
                  {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} available
                </p>
              </div>
              
              <Link to="/cart">
                <Button variant="outline" className="relative border-gray-200 hover:border-[#E85D2B] hover:text-[#E85D2B] rounded-xl h-12 px-6">
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Cart
                  {itemCount > 0 && (
                    <Badge className="absolute -top-2 -right-2 h-6 w-6 flex items-center justify-center p-0 bg-[#E85D2B] text-white text-xs border-2 border-white">
                      {itemCount}
                    </Badge>
                  )}
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="container-premium py-8">
        {/* Search and Filters Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 mb-8"
        >
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Search products by name or SKU..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-12 rounded-xl border-gray-200 focus:border-[#E85D2B] focus:ring-[#E85D2B]/20 text-base"
              />
            </div>

            {/* Category Pills */}
            <div className="hidden lg:flex items-center gap-2 flex-wrap">
              {categories.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setSelectedCategory(cat.value as ProductCategory | '')}
                  className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                    selectedCategory === cat.value
                      ? 'bg-[#E85D2B] text-white shadow-lg shadow-orange-500/30'
                      : 'bg-gray-100 text-[#6B7280] hover:bg-gray-200'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Mobile Filter Button */}
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden border-gray-200 rounded-xl h-12"
            >
              <Filter className="w-4 h-4 mr-2" />
              Filters
              {selectedCategory && <span className="ml-1 text-[#E85D2B]">•</span>}
            </Button>
          </div>

          {/* Mobile Filters */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="lg:hidden overflow-hidden"
              >
                <div className="pt-4 mt-4 border-t border-gray-100">
                  <p className="text-sm font-semibold text-[#1A1A1A] mb-3">Categories</p>
                  <div className="flex flex-wrap gap-2">
                    {categories.map((cat) => (
                      <button
                        key={cat.value}
                        onClick={() => setSelectedCategory(cat.value as ProductCategory | '')}
                        className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                          selectedCategory === cat.value
                            ? 'bg-[#E85D2B] text-white'
                            : 'bg-gray-100 text-[#6B7280]'
                        }`}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Active Filters */}
          {(searchQuery || selectedCategory) && (
            <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t border-gray-100">
              <span className="text-sm text-[#6B7280]">Active filters:</span>
              {searchQuery && (
                <Badge 
                  variant="secondary" 
                  className="flex items-center gap-1 bg-gray-100 hover:bg-gray-200 text-[#1A1A1A] cursor-pointer px-3 py-1.5 rounded-lg" 
                  onClick={() => setSearchQuery('')}
                >
                  Search: {searchQuery}
                  <X className="w-3 h-3" />
                </Badge>
              )}
              {selectedCategory && (
                <Badge 
                  variant="secondary" 
                  className="flex items-center gap-1 bg-gray-100 hover:bg-gray-200 text-[#1A1A1A] cursor-pointer px-3 py-1.5 rounded-lg" 
                  onClick={() => setSelectedCategory('')}
                >
                  Category: {categories.find(c => c.value === selectedCategory)?.label}
                  <X className="w-3 h-3" />
                </Badge>
              )}
              <button 
                onClick={() => { setSearchQuery(''); setSelectedCategory(''); }}
                className="text-sm text-[#E85D2B] hover:text-[#C94A1E] font-medium ml-auto"
              >
                Clear all
              </button>
            </div>
          )}
        </motion.div>

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-4">
            {/* Sort Dropdown */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-white border border-gray-200 rounded-xl px-4 py-3 pr-12 text-sm font-medium text-[#1A1A1A] focus:outline-none focus:border-[#E85D2B] cursor-pointer shadow-sm"
              >
                {sortOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center gap-2 bg-white rounded-xl border border-gray-200 p-1.5 shadow-sm">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2.5 rounded-lg transition-all ${
                viewMode === 'grid' 
                  ? 'bg-[#E85D2B] text-white shadow-md' 
                  : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Grid3X3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2.5 rounded-lg transition-all ${
                viewMode === 'list' 
                  ? 'bg-[#E85D2B] text-white shadow-md' 
                  : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'
              }`}
            >
              <LayoutList className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Products Grid/List */}
        {filteredProducts.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-24"
          >
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-[#1A1A1A] mb-2">No products found</h3>
            <p className="text-[#6B7280] mb-6">Try adjusting your search or filters</p>
            <Button 
              onClick={() => { setSearchQuery(''); setSelectedCategory(''); }}
              className="bg-[#E85D2B] hover:bg-[#C94A1E]"
            >
              Clear Filters
            </Button>
          </motion.div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className={viewMode === 'grid' 
              ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              : "space-y-4"
            }
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => {
                const colors = getCategoryColors(product.category);
                const isAdded = addedToCart === product.id;
                
                return (
                  <motion.div
                    key={product.id}
                    variants={itemVariants}
                    layout
                    exit={{ opacity: 0, scale: 0.9 }}
                  >
                    <Link to={`/product/${product.id}`}>
                      {viewMode === 'grid' ? (
                        // Grid view - full bleed image card
                        <Card className="group h-[380px] overflow-hidden border-0 transition-all duration-500 hover:-translate-y-1.5 glass-card relative cursor-pointer">
                          <CardContent className="p-0">
                            {/* Full-bleed Image/Gradient */}
                            <div 
                              className="absolute inset-0 transition-transform duration-700 group-hover:scale-110"
                              style={{ background: `linear-gradient(135deg, ${colors.color}30, ${colors.color}60)` }}
                            >
                              <div className="absolute inset-0 flex items-center justify-center">
                                <Package className="w-24 h-24 text-white/30" />
                              </div>
                            </div>
                            
                            {/* Category Badge */}
                            <span className={`${productCardStyles.categoryBadge} badge-category ${colors.light} ${colors.text} ${colors.border}`}>
                              {product.category}
                            </span>
                            
                            {/* Stock Badge */}
                            {product.stockQuantity === 0 ? (
                              <span className={`${productCardStyles.stockBadge} text-xs text-red-700 font-semibold bg-red-100/90 backdrop-blur-sm px-3 py-1.5 rounded-full border border-red-200`}>
                                Out of stock
                              </span>
                            ) : product.stockQuantity <= product.minStockLevel ? (
                              <span className={`${productCardStyles.stockBadge} text-xs text-amber-700 font-semibold bg-amber-100/90 backdrop-blur-sm px-3 py-1.5 rounded-full border border-amber-200`}>
                                Only {product.stockQuantity} left
                              </span>
                            ) : (
                              <span className={`${productCardStyles.stockBadge} text-xs text-green-700 font-semibold bg-green-100/90 backdrop-blur-sm px-3 py-1.5 rounded-full border border-green-200`}>
                                In stock
                              </span>
                            )}
                            
                            {/* Quick add button */}
                            <button
                              onClick={(e) => handleAddToCart(e, product)}
                              disabled={product.stockQuantity === 0 || isAdded}
                              className={`absolute top-4 right-4 z-20 p-3 rounded-xl shadow-xl transition-all duration-300 transform -translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 ${
                                isAdded 
                                  ? 'bg-green-500 text-white' 
                                  : product.stockQuantity === 0
                                    ? 'bg-gray-300 text-gray-500'
                                    : 'bg-white text-[#E85D2B] hover:bg-[#E85D2B] hover:text-white'
                              }`}
                            >
                              {isAdded ? <Check className="w-5 h-5" /> : <ShoppingCart className="w-5 h-5" />}
                            </button>
                            
                            {/* Product Info Overlay */}
                            <div className={productCardStyles.content}>
                              <p className="text-xs text-white/70 mb-1">{product.sku}</p>
                              <h3 className="font-bold text-white text-lg line-clamp-2 mb-2 group-hover:text-[#F27A4E] transition-colors drop-shadow-lg">
                                {product.name}
                              </h3>
                              <p className="text-2xl font-bold text-white drop-shadow-lg">
                                {formatCurrency(product.price)}
                              </p>
                            </div>
                          </CardContent>
                        </Card>
                      ) : (
                        // List view - horizontal layout
                        <Card className="group overflow-hidden border-0 transition-all duration-500 hover:-translate-y-1 glass-card cursor-pointer flex">
                          <CardContent className="p-0 flex w-full">
                            {/* Image Side */}
                            <div className="w-48 flex-shrink-0 relative overflow-hidden">
                              <div 
                                className="absolute inset-0 transition-transform duration-700 group-hover:scale-110"
                                style={{ background: `linear-gradient(135deg, ${colors.color}40, ${colors.color}70)` }}
                              >
                                <div className="absolute inset-0 flex items-center justify-center">
                                  <Package className="w-12 h-12 text-white/40" />
                                </div>
                              </div>
                              <span className={`absolute top-3 left-3 badge-category ${colors.light} ${colors.text} ${colors.border}`}>
                                {product.category}
                              </span>
                            </div>
                            
                            {/* Content Side */}
                            <div className="flex-1 p-5 flex flex-col justify-center">
                              <h3 className="font-bold text-[#1A1A1A] text-lg group-hover:text-[#E85D2B] transition-colors mb-1">
                                {product.name}
                              </h3>
                              <p className="text-sm text-[#9CA3AF] mb-2">SKU: {product.sku}</p>
                              <p className="text-sm text-[#6B7280] line-clamp-2 mb-4">{product.description}</p>
                              <div className="flex items-center justify-between">
                                <p className="text-xl font-bold text-[#E85D2B]">{formatCurrency(product.price)}</p>
                                <Button 
                                  onClick={(e) => handleAddToCart(e, product)}
                                  disabled={product.stockQuantity === 0}
                                  size="sm"
                                  className="bg-[#E85D2B] hover:bg-[#C94A1E] rounded-lg"
                                >
                                  {product.stockQuantity === 0 ? 'Out of Stock' : 'Add to Cart'}
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      )}
                    </Link>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </div>
  );
}
