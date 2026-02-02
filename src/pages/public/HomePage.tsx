import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Droplets, 
  Sun, 
  Wrench,
  Zap, 
  Phone, 
  Truck, 
  Shield, 
  Clock,
  ArrowRight,
  ChevronRight,
  Star,
  Award,
  Sparkles,
  TrendingUp
} from 'lucide-react';
import { useInventoryStore } from '@/stores/inventoryStore';
import { formatCurrency } from '@/lib/utils';
import { getCategoryColors, productCardStyles } from '@/lib/productImages';

const categories = [
  {
    name: 'Plumbing',
    description: 'Premium pipes, fittings, water pumps & tanks',
    icon: Droplets,
    gradient: 'from-blue-500 via-blue-600 to-blue-700',
    bgColor: 'bg-blue-500',
    href: '/products?category=plumbing',
    features: ['PVC Pipes', 'Water Pumps', 'Storage Tanks'],
    color: '#3B82F6',
  },
  {
    name: 'Solar Power',
    description: 'Solar panels, batteries, inverters & kits',
    icon: Sun,
    gradient: 'from-amber-400 via-orange-500 to-orange-600',
    bgColor: 'bg-amber-500',
    href: '/products?category=solar',
    features: ['Solar Panels', 'Batteries', 'Inverters'],
    color: '#F97316',
  },
  {
    name: 'Tools',
    description: 'Professional hand tools & power equipment',
    icon: Wrench,
    gradient: 'from-gray-500 via-gray-600 to-gray-700',
    bgColor: 'bg-gray-600',
    href: '/products?category=tools',
    features: ['Hand Tools', 'Power Tools', 'Accessories'],
    color: '#4B5563',
  },
  {
    name: 'Electrical',
    description: 'Wiring, switches, sockets & lighting',
    icon: Zap,
    gradient: 'from-purple-500 via-purple-600 to-purple-700',
    bgColor: 'bg-purple-500',
    href: '/products?category=electrical',
    features: ['Cables & Wires', 'Switches', 'LED Lighting'],
    color: '#7C3AED',
  },
];

const features = [
  {
    icon: Truck,
    title: 'Fast Delivery',
    description: 'Same-day delivery within Nairobi for orders before 2pm',
    gradient: 'from-blue-500 to-cyan-500',
    bgColor: 'bg-blue-50',
    iconColor: 'text-blue-600',
  },
  {
    icon: Shield,
    title: 'Quality Guaranteed',
    description: 'All products come with manufacturer warranty included',
    gradient: 'from-green-500 to-emerald-500',
    bgColor: 'bg-green-50',
    iconColor: 'text-green-600',
  },
  {
    icon: Phone,
    title: 'Expert Support',
    description: 'Call or WhatsApp for professional advice anytime',
    gradient: 'from-orange-500 to-red-500',
    bgColor: 'bg-orange-50',
    iconColor: 'text-orange-600',
  },
  {
    icon: Clock,
    title: 'Open 6 Days',
    description: 'Monday to Saturday, 8:00 AM - 6:00 PM',
    gradient: 'from-purple-500 to-pink-500',
    bgColor: 'bg-purple-50',
    iconColor: 'text-purple-600',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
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

export function HomePage() {
  const { products } = useInventoryStore();
  
  const featuredProducts = products
    .filter(p => p.isActive)
    .slice(0, 8);

  return (
    <div className="overflow-hidden bg-[#FAF9F7]">
      {/* Hero Section */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden">
        {/* Background Layers */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1B5233] via-[#256F46] to-[#0F3D28]" />
        
        {/* Pattern overlay */}
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 1px)`,
            backgroundSize: '48px 48px',
          }} />
        </div>
        
        {/* Animated gradient orbs */}
        <div className="absolute top-20 right-20 w-[600px] h-[600px] bg-[#E85D2B]/15 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-[#256F46]/30 rounded-full blur-[100px]" />
        
        <div className="relative container-premium">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-white/90 text-sm font-medium border border-white/20">
                <Sparkles className="w-4 h-4 text-[#F27A4E]" />
                <span>Trusted by 10,000+ customers across Kenya</span>
              </div>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mt-8 mb-6 leading-[1.1]"
            >
              Quality Plumbing &{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#F27A4E] via-[#F9A06E] to-[#F27A4E]">
                Solar Equipment
              </span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl leading-relaxed"
            >
              Your trusted hardware partner in Kenya. We supply reliable products 
              for homes, farms, and businesses with expert support and fast delivery.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <Link to="/products">
                <Button size="lg" className="btn-primary text-base h-14 px-8 rounded-xl">
                  Shop Now
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <a href="https://wa.me/254722123456" target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="outline" className="h-14 px-8 text-base border-white/30 text-white hover:bg-white hover:text-[#256F46] bg-white/5 backdrop-blur-sm rounded-xl">
                  <Phone className="w-5 h-5 mr-2" />
                  WhatsApp Order
                </Button>
              </a>
            </motion.div>
            
            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap items-center gap-8 mt-14 pt-8 border-t border-white/10"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center">
                  <Award className="w-5 h-5 text-[#F27A4E]" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">Quality Assured</p>
                  <p className="text-white/60 text-xs">Certified products</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center">
                  <Shield className="w-5 h-5 text-[#F27A4E]" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">Warranty Protected</p>
                  <p className="text-white/60 text-xs">Full coverage</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center">
                  <Truck className="w-5 h-5 text-[#F27A4E]" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">Fast Delivery</p>
                  <p className="text-white/60 text-xs">Same-day in Nairobi</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="section-padding bg-[#FAF9F7] relative">
        {/* Decorative element */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-[#E85D2B]/20 to-transparent" />
        
        <div className="container-premium">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center gap-2 text-[#E85D2B] font-semibold text-sm uppercase tracking-wider">
              <TrendingUp className="w-4 h-4" />
              Categories
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-3 text-[#1A1A1A]">
              Shop by Category
            </h2>
            <p className="text-[#6B7280] mt-4 max-w-2xl mx-auto text-lg">
              Browse our wide selection of quality hardware products for every need
            </p>
          </motion.div>
          
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {categories.map((category) => (
              <motion.div key={category.name} variants={itemVariants}>
                <Link to={category.href}>
                  <Card className="group h-[380px] overflow-hidden border-0 cursor-pointer relative">
                    <CardContent className="p-0 h-full">
                      {/* Full-bleed Gradient Background */}
                      <div 
                        className="absolute inset-0 bg-gradient-to-br transition-transform duration-700 group-hover:scale-110"
                        style={{ backgroundImage: `linear-gradient(135deg, ${category.color}CC 0%, ${category.color} 50%, ${category.color}DD 100%)` }}
                      >
                        {/* Pattern Overlay */}
                        <div className="absolute inset-0 opacity-10">
                          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                            <pattern id={`pattern-${category.name}`} width="20" height="20" patternUnits="userSpaceOnUse">
                              <circle cx="10" cy="10" r="1.5" fill="white"/>
                            </pattern>
                            <rect width="100%" height="100%" fill={`url(#pattern-${category.name})`} />
                          </svg>
                        </div>
                        
                        {/* Animated Circles */}
                        <div className="absolute -top-20 -right-20 w-40 h-40 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
                        <div className="absolute -bottom-20 -left-20 w-48 h-48 bg-black/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
                        
                        {/* Shine Effect */}
                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                        </div>
                      </div>
                      
                      {/* Content Overlay */}
                      <div className="absolute inset-0 flex flex-col justify-between p-6">
                        {/* Top Section - Icon */}
                        <div className="flex justify-between items-start">
                          <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/30 shadow-lg group-hover:scale-110 group-hover:bg-white/30 transition-all duration-500">
                            <category.icon className="w-8 h-8 text-white" />
                          </div>
                          <div className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/20 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-x-4 group-hover:translate-x-0">
                            <ChevronRight className="w-5 h-5 text-white" />
                          </div>
                        </div>
                        
                        {/* Bottom Section - Text */}
                        <div>
                          <h3 className="text-2xl font-bold text-white mb-2 drop-shadow-lg">
                            {category.name}
                          </h3>
                          <p className="text-white/80 text-sm mb-4 leading-relaxed drop-shadow">
                            {category.description}
                          </p>
                          
                          {/* Features Pills */}
                          <div className="flex flex-wrap gap-2">
                            {category.features.map((feature) => (
                              <span 
                                key={feature} 
                                className="text-xs px-3 py-1.5 bg-white/20 backdrop-blur-sm rounded-full text-white font-medium border border-white/20"
                              >
                                {feature}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section-padding bg-white relative">
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-gradient-to-bl from-[#E85D2B]/5 to-transparent rounded-full blur-3xl" />
        
        <div className="container-premium">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-12"
          >
            <div>
              <span className="inline-flex items-center gap-2 text-[#E85D2B] font-semibold text-sm uppercase tracking-wider">
                <Star className="w-4 h-4" />
                Featured
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-3 text-[#1A1A1A]">
                Popular Products
              </h2>
            </div>
            <Link to="/products">
              <Button variant="outline" className="border-[#E85D2B] text-[#E85D2B] hover:bg-[#E85D2B] hover:text-white rounded-xl px-6">
                View All Products
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </motion.div>
          
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {featuredProducts.map((product) => {
              const colors = getCategoryColors(product.category);
              return (
                <motion.div key={product.id} variants={itemVariants}>
                  <Link to={`/product/${product.id}`}>
                    <Card className="group h-[400px] overflow-hidden border-0 cursor-pointer glass-colored relative">
                      <CardContent className="p-0">
                        {/* Full-bleed Image/Gradient */}
                        <div 
                          className="absolute inset-0 transition-transform duration-700 group-hover:scale-110"
                          style={{ background: `linear-gradient(135deg, ${colors.color}30, ${colors.color}60)` }}
                        >
                          <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-white/40 font-mono text-4xl font-bold">{product.sku}</span>
                          </div>
                        </div>
                        
                        {/* Category Badge */}
                        <span className={`${productCardStyles.categoryBadge} badge-category ${colors.light} ${colors.text} ${colors.border}`}>
                          {product.category}
                        </span>
                        
                        {/* Stock Badge */}
                        {product.stockQuantity <= product.minStockLevel && product.stockQuantity > 0 && (
                          <span className={`${productCardStyles.stockBadge} text-xs text-amber-700 font-semibold bg-amber-100/90 backdrop-blur-sm px-3 py-1.5 rounded-full border border-amber-200`}>
                            Low stock
                          </span>
                        )}
                        
                        {/* Product Info Overlay */}
                        <div className={productCardStyles.content}>
                          <h3 className="font-bold text-white text-lg line-clamp-2 mb-2 group-hover:text-[#F27A4E] transition-colors drop-shadow-lg">
                            {product.name}
                          </h3>
                          <p className="text-2xl font-bold text-white drop-shadow-lg">
                            {formatCurrency(product.price)}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-[#FAF9F7] relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#E85D2B]/5 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#256F46]/5 rounded-full blur-[100px] translate-x-1/2 translate-y-1/2" />
        
        <div className="container-premium relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center gap-2 text-[#256F46] font-semibold text-sm uppercase tracking-wider">
              <Shield className="w-4 h-4" />
              Why Choose Us
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-3 text-[#1A1A1A]">
              The Mumbele Advantage
            </h2>
            <p className="text-[#6B7280] mt-4 max-w-2xl mx-auto text-lg">
              We go the extra mile to ensure you get the best products and service
            </p>
          </motion.div>
          
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {features.map((feature) => (
              <motion.div key={feature.title} variants={itemVariants}>
                <div className="text-center group">
                  <div className={`w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-all duration-300`}>
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-[#1A1A1A] mb-2">{feature.title}</h3>
                  <p className="text-[#6B7280] text-sm leading-relaxed">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-[#256F46] via-[#1B5233] to-[#0F3D28] relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-40 h-40 border-2 border-white rounded-full" />
          <div className="absolute bottom-20 right-20 w-60 h-60 border-2 border-white rounded-full" />
          <div className="absolute top-1/2 left-1/3 w-32 h-32 border border-white rounded-full" />
        </div>
        
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#256F46]/50 via-transparent to-[#256F46]/50" />
        <div className="absolute top-0 right-0 w-1/2 h-full bg-[#E85D2B]/10 blur-[150px]" />
        
        <div className="container-premium relative text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
              Need Help Choosing the Right Product?
            </h2>
            <p className="text-white/70 mb-10 max-w-2xl mx-auto text-lg leading-relaxed">
              Our team of experts is ready to help you find the perfect solution for your needs.
              Call or WhatsApp us today for personalized assistance.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="tel:+254722123456">
                <Button size="lg" className="btn-primary text-base h-14 px-8 rounded-xl">
                  <Phone className="w-5 h-5 mr-2" />
                  Call Now
                </Button>
              </a>
              <a href="https://wa.me/254722123456" target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="outline" className="h-14 px-8 text-base border-white/30 text-white hover:bg-white hover:text-[#256F46] bg-white/5 backdrop-blur-sm rounded-xl">
                  WhatsApp Us
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
