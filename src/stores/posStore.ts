import { create } from 'zustand';
import type { Product, POSCartItem, PaymentMethod } from '@/types';
import { useOrderStore } from './orderStore';

interface POSState {
  cart: POSCartItem[];
  discount: number;
  discountType: 'fixed' | 'percentage';
  customerName: string;
  customerPhone: string;
  paymentMethod: PaymentMethod;
  mpesaCode: string;
  notes: string;
  addToCart: (product: Product, quantity: number) => { success: boolean; message?: string };
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => { success: boolean; message?: string };
  setDiscount: (amount: number, type: 'fixed' | 'percentage') => void;
  setCustomerInfo: (name: string, phone: string) => void;
  setPaymentMethod: (method: PaymentMethod, mpesaCode?: string) => void;
  setNotes: (notes: string) => void;
  clearCart: () => void;
  completeSale: (cashierId: string, _cashierName: string) => { success: boolean; order?: any; receipt?: any; message?: string };
  subtotal: number;
  discountAmount: number;
  total: number;
  itemCount: number;
}

export const usePOSStore = create<POSState>((set, get) => ({
  cart: [],
  discount: 0,
  discountType: 'fixed',
  customerName: '',
  customerPhone: '',
  paymentMethod: 'cash',
  mpesaCode: '',
  notes: '',

  addToCart: (product: Product, quantity: number) => {
    if (product.stockQuantity < quantity) {
      return {
        success: false,
        message: `Only ${product.stockQuantity} available`,
      };
    }

    const { cart } = get();
    const existingItem = cart.find(item => item.productId === product.id);

    if (existingItem) {
      const newQuantity = existingItem.quantity + quantity;
      if (product.stockQuantity < newQuantity) {
        return {
          success: false,
          message: `Only ${product.stockQuantity} available. You have ${existingItem.quantity} in cart.`,
        };
      }

      set({
        cart: cart.map(item =>
          item.productId === product.id
            ? { ...item, quantity: newQuantity }
            : item
        ),
      });
    } else {
      set({
        cart: [
          ...cart,
          {
            productId: product.id,
            name: product.name,
            sku: product.sku,
            price: product.price,
            quantity,
            maxStock: product.stockQuantity,
            image: product.images[0],
          },
        ],
      });
    }

    return { success: true };
  },

  removeFromCart: (productId: string) => {
    set({ cart: get().cart.filter(item => item.productId !== productId) });
  },

  updateQuantity: (productId: string, quantity: number) => {
    const item = get().cart.find(i => i.productId === productId);
    if (!item) return { success: false, message: 'Item not found' };

    if (quantity < 1) {
      get().removeFromCart(productId);
      return { success: true };
    }

    if (quantity > item.maxStock) {
      return {
        success: false,
        message: `Only ${item.maxStock} available`,
      };
    }

    set({
      cart: get().cart.map(item =>
        item.productId === productId
          ? { ...item, quantity }
          : item
      ),
    });

    return { success: true };
  },

  setDiscount: (amount: number, type: 'fixed' | 'percentage') => {
    set({ discount: amount, discountType: type });
  },

  setCustomerInfo: (name: string, phone: string) => {
    set({ customerName: name, customerPhone: phone });
  },

  setPaymentMethod: (method: PaymentMethod, mpesaCode?: string) => {
    set({ paymentMethod: method, mpesaCode: mpesaCode || '' });
  },

  setNotes: (notes: string) => {
    set({ notes });
  },

  clearCart: () => {
    set({
      cart: [],
      discount: 0,
      discountType: 'fixed',
      customerName: '',
      customerPhone: '',
      paymentMethod: 'cash',
      mpesaCode: '',
      notes: '',
    });
  },

  completeSale: (cashierId: string, _cashierName: string) => {
    const { cart, customerName, customerPhone, paymentMethod, mpesaCode, notes, discount, discountType } = get();

    if (cart.length === 0) {
      return { success: false, message: 'Cart is empty' };
    }

    if (paymentMethod === 'mpesa' && !mpesaCode) {
      return { success: false, message: 'Please enter M-Pesa confirmation code' };
    }

    const items = cart.map(item => ({
      productId: item.productId,
      name: item.name,
      sku: item.sku,
      quantity: item.quantity,
      unitPrice: item.price,
    }));

    const { createOrder } = useOrderStore.getState();

    const { order, receipt } = createOrder({
      items,
      customerId: null,
      customerName: customerName || 'Walk-in Customer',
      customerPhone: customerPhone || 'N/A',
      paymentMethod,
      mpesaCode: mpesaCode || undefined,
      orderType: 'pos',
      deliveryMethod: 'pickup',
      discount,
      discountType,
      notes,
      createdBy: cashierId,
    });

    // Clear cart after successful sale
    get().clearCart();

    return { success: true, order, receipt };
  },

  get subtotal() {
    return get().cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  },

  get discountAmount() {
    const { discount, discountType } = get();
    if (discountType === 'percentage') {
      return get().subtotal * (discount / 100);
    }
    return discount;
  },

  get total() {
    return get().subtotal - get().discountAmount;
  },

  get itemCount() {
    return get().cart.reduce((count, item) => count + item.quantity, 0);
  },
}));
