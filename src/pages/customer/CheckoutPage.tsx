import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Truck, 
  Store, 
  CreditCard, 
  Smartphone,
  Banknote,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';
import { useCartStore } from '@/stores/cartStore';
import { useAuthStore } from '@/stores/authStore';
import { useOrderStore } from '@/stores/orderStore';
import { formatCurrency } from '@/lib/utils';
import type { PaymentMethod, DeliveryMethod } from '@/types';

export function CheckoutPage() {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { items, subtotal, total, clearCart } = useCartStore();
  const { createOrder } = useOrderStore();

  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('pickup');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('mpesa');
  const [mpesaCode, setMpesaCode] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderDetails, setOrderDetails] = useState<{ order: any; receipt: any } | null>(null);

  // Redirect if cart is empty
  if (items.length === 0 && !orderComplete) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">Your cart is empty</h1>
        <Button onClick={() => navigate('/products')} className="bg-[#E07B39]">
          Continue Shopping
        </Button>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (deliveryMethod === 'delivery' && !deliveryAddress.trim()) {
      setError('Please enter a delivery address');
      return;
    }

    if (paymentMethod === 'mpesa' && !mpesaCode.trim()) {
      setError('Please enter M-Pesa confirmation code');
      return;
    }

    setIsSubmitting(true);

    try {
      const orderItems = items.map(item => ({
        productId: item.productId,
        name: item.name,
        sku: item.sku,
        quantity: item.quantity,
        unitPrice: item.price,
      }));

      const result = createOrder({
        items: orderItems,
        customerId: user?.id || null,
        customerName: user?.name || 'Guest',
        customerPhone: user?.phone || 'N/A',
        paymentMethod,
        mpesaCode: mpesaCode || undefined,
        orderType: 'online',
        deliveryMethod,
        deliveryAddress: deliveryAddress || undefined,
      });

      setOrderDetails(result);
      setOrderComplete(true);
      clearCart();
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (orderComplete && orderDetails) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Card className="text-center">
          <CardContent className="p-8">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <h1 className="text-2xl font-bold mb-2">Order Placed Successfully!</h1>
            <p className="text-gray-600 mb-6">
              Your order number is <span className="font-bold">{orderDetails.order.orderNumber}</span>
            </p>
            
            <div className="bg-gray-50 rounded-lg p-4 mb-6 text-left">
              <p className="text-sm text-gray-600 mb-1">Receipt Number</p>
              <p className="font-bold">{orderDetails.receipt.receiptNumber}</p>
              <p className="text-sm text-gray-600 mt-3 mb-1">Total Amount</p>
              <p className="font-bold text-[#E07B39]">{formatCurrency(orderDetails.order.total)}</p>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              <Button onClick={() => navigate(`/receipt/${orderDetails.receipt.id}`)} className="bg-[#E07B39]">
                View Receipt
              </Button>
              <Button variant="outline" onClick={() => navigate('/orders')}>
                View My Orders
              </Button>
              <Button variant="ghost" onClick={() => navigate('/products')}>
                Continue Shopping
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl md:text-3xl font-bold mb-8">Checkout</h1>

      {error && (
        <Alert variant="destructive" className="mb-6">
          <AlertTriangle className="w-4 h-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Forms */}
          <div className="lg:col-span-2 space-y-6">
            {/* Delivery Method */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-lg font-bold mb-4">Delivery Method</h2>
                <RadioGroup
                  value={deliveryMethod}
                  onValueChange={(v) => setDeliveryMethod(v as DeliveryMethod)}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                >
                  <div className={`border rounded-lg p-4 cursor-pointer ${deliveryMethod === 'pickup' ? 'border-[#E07B39] bg-[#E07B39]/5' : ''}`}>
                    <RadioGroupItem value="pickup" id="pickup" className="sr-only" />
                    <Label htmlFor="pickup" className="cursor-pointer">
                      <div className="flex items-start gap-3">
                        <Store className="w-5 h-5 text-[#E07B39]" />
                        <div>
                          <p className="font-medium">Store Pickup</p>
                          <p className="text-sm text-gray-500">Pick up at our store in Nairobi</p>
                          <p className="text-sm text-green-600 mt-1">Free</p>
                        </div>
                      </div>
                    </Label>
                  </div>

                  <div className={`border rounded-lg p-4 cursor-pointer ${deliveryMethod === 'delivery' ? 'border-[#E07B39] bg-[#E07B39]/5' : ''}`}>
                    <RadioGroupItem value="delivery" id="delivery" className="sr-only" />
                    <Label htmlFor="delivery" className="cursor-pointer">
                      <div className="flex items-start gap-3">
                        <Truck className="w-5 h-5 text-[#E07B39]" />
                        <div>
                          <p className="font-medium">Delivery</p>
                          <p className="text-sm text-gray-500">We'll deliver to your address</p>
                          <p className="text-sm text-gray-500 mt-1">Fee calculated after order</p>
                        </div>
                      </div>
                    </Label>
                  </div>
                </RadioGroup>

                {deliveryMethod === 'delivery' && (
                  <div className="mt-4">
                    <Label htmlFor="address">Delivery Address</Label>
                    <Input
                      id="address"
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      placeholder="Enter your full address"
                      className="mt-1"
                    />
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Payment Method */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-lg font-bold mb-4">Payment Method</h2>
                <RadioGroup
                  value={paymentMethod}
                  onValueChange={(v) => setPaymentMethod(v as PaymentMethod)}
                  className="space-y-3"
                >
                  <div className={`border rounded-lg p-4 cursor-pointer ${paymentMethod === 'mpesa' ? 'border-[#E07B39] bg-[#E07B39]/5' : ''}`}>
                    <RadioGroupItem value="mpesa" id="mpesa" className="sr-only" />
                    <Label htmlFor="mpesa" className="cursor-pointer flex items-center gap-3">
                      <Smartphone className="w-5 h-5 text-green-600" />
                      <div className="flex-1">
                        <p className="font-medium">M-Pesa</p>
                        <p className="text-sm text-gray-500">Pay via M-Pesa mobile money</p>
                      </div>
                    </Label>
                  </div>

                  {paymentMethod === 'mpesa' && (
                    <div className="ml-8">
                      <Label htmlFor="mpesaCode">M-Pesa Confirmation Code</Label>
                      <Input
                        id="mpesaCode"
                        value={mpesaCode}
                        onChange={(e) => setMpesaCode(e.target.value.toUpperCase())}
                        placeholder="e.g., MP250202143256789"
                        className="mt-1 uppercase"
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        Send payment to <strong>0722 123 456</strong> and enter the confirmation code
                      </p>
                    </div>
                  )}

                  <div className={`border rounded-lg p-4 cursor-pointer ${paymentMethod === 'cash' ? 'border-[#E07B39] bg-[#E07B39]/5' : ''}`}>
                    <RadioGroupItem value="cash" id="cash" className="sr-only" />
                    <Label htmlFor="cash" className="cursor-pointer flex items-center gap-3">
                      <Banknote className="w-5 h-5 text-[#E07B39]" />
                      <div className="flex-1">
                        <p className="font-medium">Cash on Delivery/Pickup</p>
                        <p className="text-sm text-gray-500">Pay when you receive your order</p>
                      </div>
                    </Label>
                  </div>

                  <div className={`border rounded-lg p-4 cursor-pointer ${paymentMethod === 'card' ? 'border-[#E07B39] bg-[#E07B39]/5' : ''}`}>
                    <RadioGroupItem value="card" id="card" className="sr-only" />
                    <Label htmlFor="card" className="cursor-pointer flex items-center gap-3">
                      <CreditCard className="w-5 h-5 text-blue-600" />
                      <div className="flex-1">
                        <p className="font-medium">Card Payment</p>
                        <p className="text-sm text-gray-500">Pay with credit/debit card</p>
                      </div>
                    </Label>
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Order Summary */}
          <div>
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <h2 className="text-lg font-bold mb-4">Order Summary</h2>
                
                <div className="space-y-2 mb-4 max-h-48 overflow-y-auto">
                  {items.map((item) => (
                    <div key={item.productId} className="flex justify-between text-sm">
                      <span className="text-gray-600">{item.name} x{item.quantity}</span>
                      <span>{formatCurrency(item.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t pt-4 space-y-2">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>{formatCurrency(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span>{deliveryMethod === 'pickup' ? 'Free' : 'To be calculated'}</span>
                  </div>
                </div>

                <div className="border-t pt-4 mt-4">
                  <div className="flex justify-between text-xl font-bold">
                    <span>Total</span>
                    <span>{formatCurrency(total)}</span>
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#E07B39] hover:bg-[#C6682F] mt-6 py-6"
                >
                  {isSubmitting ? 'Processing...' : 'Place Order'}
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </form>
    </div>
  );
}
