import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Search, 
  ShoppingCart, 
  Trash2, 
  Plus, 
  Minus, 
  Calculator,
  Banknote,
  Smartphone,
  CreditCard,
  X,
  LogOut,
  Barcode,
  Percent,
  User
} from 'lucide-react';
import { useAuthStore } from '@/stores/authStore';
import { usePOSStore } from '@/stores/posStore';
import { useInventoryStore } from '@/stores/inventoryStore';
import { formatCurrency } from '@/lib/utils';
import type { Product, ProductCategory } from '@/types';

const categories: { value: ProductCategory | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'plumbing', label: 'Plumbing' },
  { value: 'solar', label: 'Solar' },
  { value: 'tools', label: 'Tools' },
  { value: 'electrical', label: 'Electrical' },
];

export function POSPage() {
  const navigate = useNavigate();
  const { user, logout, hasRole } = useAuthStore();
  const { searchProducts } = useInventoryStore();
  const posStore = usePOSStore();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'all'>('all');
  const [showPayment, setShowPayment] = useState(false);
  const [showDiscount, setShowDiscount] = useState(false);
  const [discountAmount, setDiscountAmount] = useState('');
  const [discountType, setDiscountType] = useState<'fixed' | 'percentage'>('fixed');
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Check access
  useEffect(() => {
    if (!hasRole(['manager', 'admin'])) {
      navigate('/');
    }
  }, [hasRole, navigate]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // F1 - Focus search
      if (e.key === 'F1') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
      // F2 - Clear search
      if (e.key === 'F2') {
        e.preventDefault();
        setSearchQuery('');
      }
      // F3 - Apply discount
      if (e.key === 'F3') {
        e.preventDefault();
        if (posStore.cart.length > 0) {
          setShowDiscount(true);
        }
      }
      // F9 - Clear cart
      if (e.key === 'F9') {
        e.preventDefault();
        posStore.clearCart();
      }
      // Escape - Close modals
      if (e.key === 'Escape') {
        setShowPayment(false);
        setShowDiscount(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [posStore]);

  // Filter products
  const filteredProducts = selectedCategory === 'all'
    ? searchProducts(searchQuery)
    : searchProducts(searchQuery, selectedCategory);

  const handleAddToCart = (product: Product) => {
    const result = posStore.addToCart(product, 1);
    if (!result.success) {
      alert(result.message);
    }
  };

  const handleApplyDiscount = () => {
    const amount = parseFloat(discountAmount);
    if (isNaN(amount) || amount < 0) return;
    
    posStore.setDiscount(amount, discountType);
    setShowDiscount(false);
    setDiscountAmount('');
  };

  const handleCompleteSale = () => {
    if (!user) return;
    
    const result = posStore.completeSale(user.id, user.name);
    
    if (result.success && result.receipt) {
      alert(`Sale completed! Receipt: ${result.receipt.receiptNumber}`);
    } else {
      alert(result.message || 'Failed to complete sale');
    }
  };

  if (!user) return null;

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      {/* Header */}
      <header className="bg-[#2D5A3D] text-white px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#E07B39] rounded flex items-center justify-center">
              <span className="font-bold text-sm">MH</span>
            </div>
            <span className="font-bold hidden sm:inline">Mumbele POS</span>
          </div>
          <div className="h-6 w-px bg-white/30" />
          <div className="flex items-center gap-2 text-sm">
            <User className="w-4 h-4" />
            <span>{user.name}</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button 
            variant="ghost" 
            size="sm" 
            className="text-white hover:bg-white/10"
            onClick={() => navigate('/admin')}
          >
            Dashboard
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            className="text-white hover:bg-white/10"
            onClick={() => { logout(); navigate('/'); }}
          >
            <LogOut className="w-4 h-4 mr-2" />
            Exit
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel - Products */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Search Bar */}
          <div className="bg-white p-3 border-b flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                ref={searchInputRef}
                type="text"
                placeholder="Search products (F1) or enter SKU..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline" className="hidden sm:flex">
              <Barcode className="w-4 h-4 mr-2" />
              Scan
            </Button>
          </div>

          {/* Category Tabs */}
          <Tabs value={selectedCategory} onValueChange={(v) => setSelectedCategory(v as ProductCategory | 'all')}>
            <TabsList className="w-full justify-start rounded-none bg-white border-b px-2 h-12">
              {categories.map((cat) => (
                <TabsTrigger 
                  key={cat.value} 
                  value={cat.value}
                  className="data-[state=active]:bg-[#E07B39] data-[state=active]:text-white"
                >
                  {cat.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {/* Products Grid */}
            <div className="flex-1 overflow-auto p-4">
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
                {filteredProducts.map((product) => (
                  <button
                    key={product.id}
                    onClick={() => handleAddToCart(product)}
                    disabled={product.stockQuantity === 0}
                    className={`bg-white rounded-lg p-3 border-2 text-left transition-all ${
                      product.stockQuantity === 0 
                        ? 'opacity-50 cursor-not-allowed border-gray-200' 
                        : 'border-gray-200 hover:border-[#E07B39] hover:shadow-md'
                    }`}
                  >
                    <div className="aspect-square bg-gray-100 rounded mb-2 flex items-center justify-center">
                      <span className="text-xs text-gray-400">{product.sku}</span>
                    </div>
                    <p className="font-medium text-sm line-clamp-2">{product.name}</p>
                    <p className="text-[#E07B39] font-bold mt-1">{formatCurrency(product.price)}</p>
                    {product.stockQuantity <= product.minStockLevel && product.stockQuantity > 0 && (
                      <p className="text-xs text-amber-600">Low: {product.stockQuantity}</p>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </Tabs>
        </div>

        {/* Right Panel - Cart */}
        <div className="w-96 bg-white border-l flex flex-col">
          {/* Cart Header */}
          <div className="p-4 border-b bg-gray-50">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-[#E07B39]" />
                <span className="font-bold">Current Sale</span>
              </div>
              <Button 
                variant="ghost" 
                size="sm" 
                className="text-red-600 hover:text-red-700 hover:bg-red-50"
                onClick={posStore.clearCart}
              >
                <Trash2 className="w-4 h-4 mr-1" />
                Clear (F9)
              </Button>
            </div>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-auto p-4">
            {posStore.cart.length === 0 ? (
              <div className="text-center text-gray-400 py-8">
                <ShoppingCart className="w-12 h-12 mx-auto mb-2" />
                <p>Cart is empty</p>
                <p className="text-sm">Click products to add</p>
              </div>
            ) : (
              <div className="space-y-2">
                {posStore.cart.map((item) => (
                  <div key={item.productId} className="bg-gray-50 rounded-lg p-3">
                    <div className="flex justify-between items-start mb-2">
                      <p className="font-medium text-sm">{item.name}</p>
                      <button 
                        onClick={() => posStore.removeFromCart(item.productId)}
                        className="text-red-500 hover:bg-red-50 p-1 rounded"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <button 
                          onClick={() => posStore.updateQuantity(item.productId, item.quantity - 1)}
                          className="w-7 h-7 flex items-center justify-center bg-white border rounded hover:bg-gray-100"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center font-medium">{item.quantity}</span>
                        <button 
                          onClick={() => posStore.updateQuantity(item.productId, item.quantity + 1)}
                          className="w-7 h-7 flex items-center justify-center bg-white border rounded hover:bg-gray-100"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <p className="font-bold">{formatCurrency(item.price * item.quantity)}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Cart Footer */}
          <div className="p-4 border-t bg-gray-50">
            {/* Totals */}
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Subtotal</span>
                <span>{formatCurrency(posStore.subtotal)}</span>
              </div>
              {posStore.discount > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Discount</span>
                  <span className="text-green-600">-{formatCurrency(posStore.discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-xl font-bold border-t pt-2">
                <span>TOTAL</span>
                <span className="text-[#E07B39]">{formatCurrency(posStore.total)}</span>
              </div>
            </div>

            {/* Customer Info */}
            <div className="mb-4 space-y-2">
              <Input
                placeholder="Customer name (optional)"
                value={posStore.customerName}
                onChange={(e) => posStore.setCustomerInfo(e.target.value, posStore.customerPhone)}
                className="text-sm"
              />
              <Input
                placeholder="Phone number (optional)"
                value={posStore.customerPhone}
                onChange={(e) => posStore.setCustomerInfo(posStore.customerName, e.target.value)}
                className="text-sm"
              />
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-2 mb-2">
              <Button 
                variant="outline" 
                onClick={() => setShowDiscount(true)}
                disabled={posStore.cart.length === 0}
                className="text-sm"
              >
                <Percent className="w-4 h-4 mr-1" />
                Discount (F3)
              </Button>
              <Button variant="outline" className="text-sm">
                <Calculator className="w-4 h-4 mr-1" />
                Calculator
              </Button>
            </div>

            <Button 
              onClick={() => setShowPayment(true)}
              disabled={posStore.cart.length === 0}
              className="w-full bg-[#E07B39] hover:bg-[#C6682F] py-6 text-lg"
            >
              Complete Sale
            </Button>
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      {showPayment && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Select Payment Method</h2>
            
            <div className="text-center mb-6">
              <p className="text-gray-600">Amount to Pay</p>
              <p className="text-3xl font-bold text-[#E07B39]">{formatCurrency(posStore.total)}</p>
            </div>

            <div className="grid grid-cols-3 gap-3 mb-4">
              <button
                onClick={() => posStore.setPaymentMethod('cash')}
                className={`p-4 border-2 rounded-lg flex flex-col items-center gap-2 transition-all ${
                  posStore.paymentMethod === 'cash' 
                    ? 'border-[#E07B39] bg-[#E07B39]/5' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <Banknote className="w-8 h-8 text-green-600" />
                <span className="text-sm font-medium">Cash</span>
              </button>
              <button
                onClick={() => posStore.setPaymentMethod('mpesa')}
                className={`p-4 border-2 rounded-lg flex flex-col items-center gap-2 transition-all ${
                  posStore.paymentMethod === 'mpesa' 
                    ? 'border-[#E07B39] bg-[#E07B39]/5' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <Smartphone className="w-8 h-8 text-green-600" />
                <span className="text-sm font-medium">M-Pesa</span>
              </button>
              <button
                onClick={() => posStore.setPaymentMethod('card')}
                className={`p-4 border-2 rounded-lg flex flex-col items-center gap-2 transition-all ${
                  posStore.paymentMethod === 'card' 
                    ? 'border-[#E07B39] bg-[#E07B39]/5' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <CreditCard className="w-8 h-8 text-blue-600" />
                <span className="text-sm font-medium">Card</span>
              </button>
            </div>

            {posStore.paymentMethod === 'mpesa' && (
              <div className="mb-4">
                <label className="text-sm text-gray-600">M-Pesa Confirmation Code</label>
                <Input
                  value={posStore.mpesaCode}
                  onChange={(e) => posStore.setPaymentMethod('mpesa', e.target.value.toUpperCase())}
                  placeholder="e.g., MP250202143256789"
                  className="mt-1 uppercase"
                />
              </div>
            )}

            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setShowPayment(false)} className="flex-1">
                Cancel
              </Button>
              <Button 
                onClick={handleCompleteSale}
                disabled={posStore.paymentMethod === 'mpesa' && !posStore.mpesaCode}
                className="flex-1 bg-[#E07B39] hover:bg-[#C6682F]"
              >
                Complete
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Discount Modal */}
      {showDiscount && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-sm">
            <h2 className="text-xl font-bold mb-4">Apply Discount</h2>
            
            <div className="flex gap-2 mb-4">
              <button
                onClick={() => setDiscountType('fixed')}
                className={`flex-1 py-2 border-2 rounded-lg text-sm font-medium transition-all ${
                  discountType === 'fixed' 
                    ? 'border-[#E07B39] bg-[#E07B39]/5 text-[#E07B39]' 
                    : 'border-gray-200'
                }`}
              >
                Fixed Amount
              </button>
              <button
                onClick={() => setDiscountType('percentage')}
                className={`flex-1 py-2 border-2 rounded-lg text-sm font-medium transition-all ${
                  discountType === 'percentage' 
                    ? 'border-[#E07B39] bg-[#E07B39]/5 text-[#E07B39]' 
                    : 'border-gray-200'
                }`}
              >
                Percentage
              </button>
            </div>

            <div className="mb-4">
              <label className="text-sm text-gray-600">
                Discount {discountType === 'percentage' ? '(%)' : '(KES)'}
              </label>
              <Input
                type="number"
                value={discountAmount}
                onChange={(e) => setDiscountAmount(e.target.value)}
                placeholder={discountType === 'percentage' ? 'e.g., 10' : 'e.g., 500'}
                className="mt-1"
                autoFocus
              />
            </div>

            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setShowDiscount(false)} className="flex-1">
                Cancel
              </Button>
              <Button 
                onClick={handleApplyDiscount}
                disabled={!discountAmount || parseFloat(discountAmount) <= 0}
                className="flex-1 bg-[#E07B39] hover:bg-[#C6682F]"
              >
                Apply
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
