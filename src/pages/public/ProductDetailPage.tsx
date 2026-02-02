import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  ShoppingCart, 
  ArrowLeft, 
  Check,
  Phone,
  Package,
  Shield,
  Truck,
  Star,
  Heart,
  Share2,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { useInventoryStore } from '@/stores/inventoryStore';
import { useCartStore } from '@/stores/cartStore';
import { formatCurrency } from '@/lib/utils';
import { getCategoryColors } from '@/lib/productImages';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: 'easeOut' as const,
    },
  },
};

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { products, getProduct } = useInventoryStore();
  const { addItem } = useCartStore();
  
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const product = id ? getProduct(id) : undefined;

  const relatedProducts = product 
    ? products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4)
    : [];

  if (!product) {
    return (
      <div className="container-premium py-24 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Package className="w-10 h-10 text-gray-400" />
          </div>
          <h1 className="text-2xl font-bold text-[#1A1A1A] mb-4">Product Not Found</h1>
          <p className="text-[#6B7280] mb-6">The product you're looking for doesn't exist.</p>
          <Button 
            onClick={() => navigate('/products')}
            className="bg-[#E85D2B] hover:bg-[#C94A1E]"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Products
          </Button>
        </motion.div>
      </div>
    );
  }

  const handleAddToCart = () => {
    const result = addItem(product, quantity);
    if (result.success) {
      setAddedToCart(true);
      setTimeout(() => setAddedToCart(false), 2000);
    }
  };

  const handleQuantityChange = (delta: number) => {
    const newQuantity = quantity + delta;
    if (newQuantity >= 1 && newQuantity <= product.stockQuantity) {
      setQuantity(newQuantity);
    }
  };

  const colors = getCategoryColors(product.category);
  const stockStatus = product.stockQuantity === 0 
    ? { label: 'Out of stock', color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-100', dot: 'bg-red-500' }
    : product.stockQuantity <= product.minStockLevel
      ? { label: `Only ${product.stockQuantity} left`, color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-100', dot: 'bg-amber-500' }
      : { label: 'In stock', color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-100', dot: 'bg-green-500' };

  return (
    <div className="min-h-screen bg-[#FAF9F7]">
      <div className="container-premium py-8">
        {/* Breadcrumb */}
        <motion.nav
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 text-sm text-[#6B7280] mb-6"
        >
          <button onClick={() => navigate('/')} className="hover:text-[#E85D2B] transition-colors">Home</button>
          <ChevronRight className="w-4 h-4" />
          <button onClick={() => navigate('/products')} className="hover:text-[#E85D2B] transition-colors">Products</button>
          <ChevronRight className="w-4 h-4" />
          <span className="text-[#1A1A1A] font-medium">{product.name}</span>
        </motion.nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Product Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="sticky top-28">
              <div className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl shadow-gray-200/50 bg-white">
                {/* Main image with gradient */}
                <div 
                  className="w-full h-full flex items-center justify-center"
                  style={{ background: `linear-gradient(135deg, ${colors.color}10, ${colors.color}25)` }}
                >
                  <div className="text-center">
                    <Package className="w-32 h-32 mx-auto mb-4 text-gray-300" />
                    <span className="text-gray-400 font-mono text-xl">{product.sku}</span>
                  </div>
                </div>
                
                {/* Category badge */}
                <div className="absolute top-5 left-5">
                  <Badge className={`${colors.bg} ${colors.text} ${colors.border} px-4 py-1.5 text-xs font-bold uppercase tracking-wider border`}>
                    {product.category}
                  </Badge>
                </div>
                
                {/* Action buttons */}
                <div className="absolute top-5 right-5 flex flex-col gap-3">
                  <button 
                    onClick={() => setIsWishlisted(!isWishlisted)}
                    className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg hover:shadow-xl transition-all hover:scale-105"
                  >
                    <Heart className={`w-5 h-5 transition-colors ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} />
                  </button>
                  <button className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg hover:shadow-xl transition-all hover:scale-105">
                    <Share2 className="w-5 h-5 text-gray-400" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants}>
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-4 h-4 text-[#E85D2B]" />
                <span className="text-sm font-semibold text-[#E85D2B] uppercase tracking-wider">Premium Quality</span>
              </div>
              
              <h1 className="text-3xl md:text-4xl font-bold text-[#1A1A1A] mb-4 leading-tight">{product.name}</h1>
              
              {/* Rating */}
              <div className="flex items-center gap-3 mb-6">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-sm text-[#6B7280]">(4.8) 24 reviews</span>
              </div>
              
              {/* Price */}
              <p className="text-4xl md:text-5xl font-bold text-[#E85D2B] mb-6">
                {formatCurrency(product.price)}
              </p>

              {/* Stock Status */}
              <div className={`inline-flex items-center gap-2.5 px-4 py-2 rounded-xl ${stockStatus.bg} ${stockStatus.border} border mb-8`}>
                <div className={`w-2.5 h-2.5 rounded-full ${stockStatus.dot} ${product.stockQuantity > 0 ? 'animate-pulse' : ''}`} />
                <span className={`text-sm font-semibold ${stockStatus.color}`}>
                  {stockStatus.label}
                </span>
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <p className="text-[#6B7280] leading-relaxed mb-8 text-lg">{product.description}</p>
            </motion.div>

            {/* Quantity Selector */}
            {product.stockQuantity > 0 && (
              <motion.div variants={itemVariants} className="mb-8">
                <label className="text-sm font-semibold text-[#1A1A1A] mb-3 block">Quantity</label>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm">
                    <button
                      onClick={() => handleQuantityChange(-1)}
                      disabled={quantity <= 1}
                      className="px-5 py-3.5 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-semibold text-lg"
                    >
                      −
                    </button>
                    <Input
                      type="number"
                      value={quantity}
                      onChange={(e) => {
                        const val = parseInt(e.target.value);
                        if (val >= 1 && val <= product.stockQuantity) {
                          setQuantity(val);
                        }
                      }}
                      className="w-20 text-center border-0 focus-visible:ring-0 text-xl font-bold text-[#1A1A1A]"
                      min={1}
                      max={product.stockQuantity}
                    />
                    <button
                      onClick={() => handleQuantityChange(1)}
                      disabled={quantity >= product.stockQuantity}
                      className="px-5 py-3.5 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-semibold text-lg"
                    >
                      +
                    </button>
                  </div>
                  <span className="text-sm text-[#6B7280]">
                    Max: {product.stockQuantity} units
                  </span>
                </div>
              </motion.div>
            )}

            {/* Add to Cart */}
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 mb-10">
              <Button
                onClick={handleAddToCart}
                disabled={product.stockQuantity === 0 || addedToCart}
                size="lg"
                className={`flex-1 h-14 text-base font-semibold rounded-xl transition-all duration-300 ${
                  addedToCart 
                    ? 'bg-green-500 hover:bg-green-500' 
                    : 'bg-[#E85D2B] hover:bg-[#C94A1E] shadow-lg shadow-orange-500/30 hover:shadow-xl hover:shadow-orange-500/40'
                }`}
              >
                {addedToCart ? (
                  <>
                    <Check className="w-5 h-5 mr-2" />
                    Added to Cart
                  </>
                ) : product.stockQuantity === 0 ? (
                  'Out of Stock'
                ) : (
                  <>
                    <ShoppingCart className="w-5 h-5 mr-2" />
                    Add to Cart
                  </>
                )}
              </Button>
              
              <Link to="/cart" className="flex-1 sm:flex-initial">
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="w-full h-14 text-base border-[#E85D2B] text-[#E85D2B] hover:bg-[#E85D2B] hover:text-white rounded-xl"
                >
                  View Cart
                </Button>
              </Link>
            </motion.div>

            {/* Trust badges */}
            <motion.div variants={itemVariants} className="grid grid-cols-3 gap-4 mb-10 p-5 bg-white rounded-2xl border border-gray-100 shadow-sm">
              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-blue-50 flex items-center justify-center">
                  <Truck className="w-6 h-6 text-blue-500" />
                </div>
                <p className="text-xs font-semibold text-[#1A1A1A]">Fast Delivery</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-green-50 flex items-center justify-center">
                  <Shield className="w-6 h-6 text-green-500" />
                </div>
                <p className="text-xs font-semibold text-[#1A1A1A]">Warranty</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-orange-50 flex items-center justify-center">
                  <Phone className="w-6 h-6 text-orange-500" />
                </div>
                <p className="text-xs font-semibold text-[#1A1A1A]">24/7 Support</p>
              </div>
            </motion.div>

            {/* Contact Options */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
              <a href="tel:+254722123456" className="flex items-center gap-3 text-sm text-[#6B7280] hover:text-[#E85D2B] transition-colors">
                <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center">
                  <Phone className="w-4 h-4" />
                </div>
                Call to Order
              </a>
              <a href="https://wa.me/254722123456" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-green-600 hover:text-green-700 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center">
                  <Phone className="w-4 h-4" />
                </div>
                WhatsApp Order
              </a>
            </motion.div>
          </motion.div>
        </div>

        {/* Specifications */}
        {Object.keys(product.specifications).length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-20"
          >
            <h2 className="text-2xl font-bold text-[#1A1A1A] mb-6">Specifications</h2>
            <Card className="border border-gray-100 shadow-sm">
              <CardContent className="p-8">
                <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <div key={key} className="pb-5 border-b border-gray-100 last:border-0">
                      <dt className="text-sm text-[#6B7280] capitalize mb-1">{key}</dt>
                      <dd className="font-semibold text-[#1A1A1A] text-lg">{value}</dd>
                    </div>
                  ))}
                </dl>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-20"
          >
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-[#E85D2B] font-semibold text-sm uppercase tracking-wider">Related</span>
                <h2 className="text-2xl font-bold text-[#1A1A1A] mt-1">You May Also Like</h2>
              </div>
              <Link to="/products">
                <Button variant="outline" className="border-[#E85D2B] text-[#E85D2B] hover:bg-[#E85D2B] hover:text-white rounded-xl">
                  View All
                  <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
                </Button>
              </Link>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((related) => {
                const relatedColors = getCategoryColors(related.category);
                return (
                  <Link key={related.id} to={`/product/${related.id}`}>
                    <Card className="group h-[320px] overflow-hidden border-0 transition-all duration-500 hover:-translate-y-1.5 glass-colored relative cursor-pointer">
                      <CardContent className="p-0">
                        {/* Full-bleed Image/Gradient */}
                        <div 
                          className="absolute inset-0 transition-transform duration-700 group-hover:scale-110"
                          style={{ background: `linear-gradient(135deg, ${relatedColors.color}30, ${relatedColors.color}60)` }}
                        >
                          <div className="absolute inset-0 flex items-center justify-center">
                            <Package className="w-16 h-16 text-white/30" />
                          </div>
                        </div>
                        
                        {/* Category Badge */}
                        <span className={`absolute top-4 left-4 z-10 badge-category ${relatedColors.light} ${relatedColors.text} ${relatedColors.border}`}>
                          {related.category}
                        </span>
                        
                        {/* Product Info Overlay */}
                        <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
                          <h3 className="font-bold text-white text-lg line-clamp-2 mb-2 group-hover:text-[#F27A4E] transition-colors drop-shadow-lg">
                            {related.name}
                          </h3>
                          <p className="text-xl font-bold text-white drop-shadow-lg">
                            {formatCurrency(related.price)}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
