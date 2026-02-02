import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { 
  ShoppingCart, 
  Trash2, 
  Plus, 
  Minus, 
  ArrowLeft,
  Package,
  Truck,
  Shield,
  Clock,
  CreditCard,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { useCartStore } from '@/stores/cartStore';
import { useAuthStore } from '@/stores/authStore';
import { formatCurrency } from '@/lib/utils';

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
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.4,
      ease: 'easeOut' as const,
    },
  },
  exit: {
    opacity: 0,
    x: 20,
    transition: {
      duration: 0.3,
    },
  },
};

export function CartPage() {
  const { items, removeItem, updateQuantity, subtotal, total, clearCart } = useCartStore();
  const { isAuthenticated } = useAuthStore();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: { pathname: '/checkout' } } });
      return;
    }
    navigate('/checkout');
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#FAF9F7]">
        <div className="container-premium py-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-md mx-auto"
          >
            <div className="w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingCart className="w-12 h-12 text-gray-400" />
            </div>
            <h1 className="text-2xl font-bold text-[#1A1A1A] mb-2">Your Cart is Empty</h1>
            <p className="text-[#6B7280] mb-8">Looks like you haven't added any products to your cart yet.</p>
            <Link to="/products">
              <Button className="bg-[#E85D2B] hover:bg-[#C94A1E] h-12 px-8 rounded-xl">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Continue Shopping
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F7]">
      <div className="container-premium py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-2 text-sm text-[#6B7280] mb-4">
            <button onClick={() => navigate('/')} className="hover:text-[#E85D2B] transition-colors">Home</button>
            <ChevronRight className="w-4 h-4" />
            <span className="text-[#1A1A1A] font-medium">Shopping Cart</span>
          </div>
          <div className="flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-[#E85D2B]" />
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1A1A1A]">Shopping Cart</h1>
          </div>
          <p className="text-[#6B7280] mt-2 text-lg">{items.length} item{items.length !== 1 ? 's' : ''} in your cart</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-4"
            >
              <AnimatePresence mode="popLayout">
                {items.map((item) => (
                  <motion.div
                    key={item.productId}
                    variants={itemVariants}
                    exit="exit"
                    layout
                  >
                    <Card className="overflow-hidden border-0 transition-all duration-300 glass-colored">
                      <CardContent className="p-5 sm:p-6">
                        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
                          {/* Product Image */}
                          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden flex-shrink-0 bg-gradient-to-br from-gray-100 to-gray-50 flex items-center justify-center">
                            <Package className="w-10 h-10 text-gray-300" />
                          </div>

                          {/* Product Info */}
                          <div className="flex-1 min-w-0">
                            <Link 
                              to={`/product/${item.productId}`}
                              className="font-semibold text-lg text-[#1A1A1A] hover:text-[#E85D2B] transition-colors line-clamp-2"
                            >
                              {item.name}
                            </Link>
                            <p className="text-sm text-[#9CA3AF] mt-1">SKU: {item.sku}</p>
                            <p className="text-[#E85D2B] font-semibold mt-2 text-lg">
                              {formatCurrency(item.price)} each
                            </p>
                          </div>

                          {/* Quantity Controls */}
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                              className="w-10 h-10 flex items-center justify-center border border-gray-200 rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-colors text-[#1A1A1A] font-semibold"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <Input
                              type="number"
                              value={item.quantity}
                              onChange={(e) => {
                                const val = parseInt(e.target.value);
                                if (val >= 1) updateQuantity(item.productId, val);
                              }}
                              className="w-16 text-center border-gray-200 rounded-xl font-bold text-lg"
                              min={1}
                            />
                            <button
                              onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                              className="w-10 h-10 flex items-center justify-center border border-gray-200 rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-colors text-[#1A1A1A] font-semibold"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>

                          {/* Total & Remove */}
                          <div className="flex items-center gap-5 sm:text-right">
                            <div>
                              <p className="text-xl font-bold text-[#1A1A1A]">{formatCurrency(item.price * item.quantity)}</p>
                              <p className="text-sm text-[#9CA3AF]">
                                {item.quantity} × {formatCurrency(item.price)}
                              </p>
                            </div>
                            <button
                              onClick={() => removeItem(item.productId)}
                              className="p-3 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                              title="Remove item"
                            >
                              <Trash2 className="w-5 h-5" />
                            </button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            {/* Actions */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mt-8 pt-6 border-t border-gray-200"
            >
              <Link to="/products">
                <Button variant="outline" className="border-gray-200 hover:border-[#E85D2B] hover:text-[#E85D2B] rounded-xl h-12 px-6">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Continue Shopping
                </Button>
              </Link>
              <Button 
                variant="ghost" 
                onClick={clearCart} 
                className="text-red-500 hover:text-red-600 hover:bg-red-50 rounded-xl h-12 px-6"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Clear Cart
              </Button>
            </motion.div>
          </div>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="sticky top-28">
              <Card className="border-0 overflow-hidden glass-colored">
                <div className="bg-gradient-to-r from-[#256F46] to-[#1B5233] p-8">
                  <h2 className="text-xl font-bold text-white">Order Summary</h2>
                  <p className="text-green-100/80 text-sm mt-1">Review your order details</p>
                </div>
                
                <CardContent className="p-8">
                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between text-[#6B7280]">
                      <span>Subtotal ({items.reduce((acc, item) => acc + item.quantity, 0)} items)</span>
                      <span className="font-semibold text-[#1A1A1A]">{formatCurrency(subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-[#6B7280]">
                      <span>Shipping</span>
                      <span className="text-green-600 font-semibold">Free</span>
                    </div>
                    <div className="flex justify-between text-[#6B7280]">
                      <span>Tax</span>
                      <span className="text-[#9CA3AF]">Calculated at checkout</span>
                    </div>
                  </div>

                  <Separator className="my-6" />

                  <div className="flex justify-between items-center mb-8">
                    <span className="text-lg font-bold text-[#1A1A1A]">Total</span>
                    <div className="text-right">
                      <p className="text-3xl font-bold text-[#E85D2B]">{formatCurrency(total)}</p>
                      <p className="text-xs text-[#9CA3AF]">Including VAT</p>
                    </div>
                  </div>

                  <Button
                    onClick={handleCheckout}
                    className="w-full bg-[#E85D2B] hover:bg-[#C94A1E] h-14 text-base font-semibold rounded-xl shadow-lg shadow-orange-500/30 hover:shadow-xl hover:shadow-orange-500/40 transition-all"
                  >
                    <CreditCard className="w-5 h-5 mr-2" />
                    Proceed to Checkout
                  </Button>

                  {!isAuthenticated && (
                    <div className="mt-5 p-4 bg-amber-50 rounded-xl border border-amber-100">
                      <p className="text-sm text-amber-800 text-center font-medium">
                        You'll be asked to sign in during checkout
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Trust Badges */}
              <div className="mt-6 grid grid-cols-3 gap-3">
                <div className="text-center p-4 bg-white rounded-xl border border-gray-100 shadow-sm">
                  <Truck className="w-6 h-6 mx-auto mb-2 text-blue-500" />
                  <p className="text-xs font-medium text-[#1A1A1A]">Free Delivery</p>
                </div>
                <div className="text-center p-4 bg-white rounded-xl border border-gray-100 shadow-sm">
                  <Shield className="w-6 h-6 mx-auto mb-2 text-green-500" />
                  <p className="text-xs font-medium text-[#1A1A1A]">Secure</p>
                </div>
                <div className="text-center p-4 bg-white rounded-xl border border-gray-100 shadow-sm">
                  <Clock className="w-6 h-6 mx-auto mb-2 text-orange-500" />
                  <p className="text-xs font-medium text-[#1A1A1A]">24/7 Support</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
