import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Order, OrderStatus, Receipt, PaymentMethod, OrderType, DeliveryMethod } from '@/types';
import { mockOrders, mockReceipts, storeConfig } from '@/data/mockData';
import { useInventoryStore } from './inventoryStore';

interface OrderState {
  orders: Order[];
  receipts: Receipt[];
  createOrder: (data: {
    items: { productId: string; name: string; sku: string; quantity: number; unitPrice: number }[];
    customerId: string | null;
    customerName: string;
    customerPhone: string;
    paymentMethod: PaymentMethod;
    mpesaCode?: string;
    orderType: OrderType;
    deliveryMethod: DeliveryMethod;
    deliveryAddress?: string;
    discount?: number;
    discountType?: 'fixed' | 'percentage';
    notes?: string;
    createdBy?: string;
  }) => { order: Order; receipt: Receipt };
  getOrder: (id: string) => Order | undefined;
  getOrderByNumber: (orderNumber: string) => Order | undefined;
  getReceipt: (id: string) => Receipt | undefined;
  getReceiptByNumber: (receiptNumber: string) => Receipt | undefined;
  getCustomerOrders: (customerId: string) => Order[];
  updateOrderStatus: (orderId: string, status: OrderStatus) => boolean;
  getDailySales: (date: string) => { total: number; count: number; cash: number; mpesa: number; card: number };
}

// Generate unique numbers
const generateOrderNumber = () => {
  const prefix = 'ORD';
  const year = new Date().getFullYear();
  const random = Math.floor(Math.random() * 100000).toString().padStart(5, '0');
  return `${prefix}-${year}-${random}`;
};

const generateReceiptNumber = () => {
  const prefix = 'RCP';
  const year = new Date().getFullYear();
  const random = Math.floor(Math.random() * 100000).toString().padStart(5, '0');
  return `${prefix}-${year}-${random}`;
};

// Initialize with mock data
let orders: Order[] = [...mockOrders];
let receipts: Receipt[] = [...mockReceipts];

export const useOrderStore = create<OrderState>()(
  persist(
    (set, get) => ({
      orders: orders,
      receipts: receipts,

      createOrder: (data) => {
        const orderId = `order-${Date.now()}`;
        const receiptId = `receipt-${Date.now()}`;
        const orderNumber = generateOrderNumber();
        const receiptNumber = generateReceiptNumber();

        // Calculate totals
        const items = data.items.map(item => ({
          ...item,
          total: item.unitPrice * item.quantity,
        }));

        const subtotal = items.reduce((sum, item) => sum + item.total, 0);
        const discount = data.discount || 0;
        const discountAmount = data.discountType === 'percentage' 
          ? subtotal * (discount / 100) 
          : discount;
        const total = subtotal - discountAmount;

        // Create order
        const order: Order = {
          id: orderId,
          orderNumber,
          customerId: data.customerId,
          customerName: data.customerName,
          customerPhone: data.customerPhone,
          items,
          subtotal,
          discount: discountAmount,
          discountType: data.discountType || 'fixed',
          total,
          paymentMethod: data.paymentMethod,
          mpesaCode: data.mpesaCode,
          orderType: data.orderType,
          deliveryMethod: data.deliveryMethod,
          deliveryAddress: data.deliveryAddress,
          status: data.orderType === 'pos' ? 'delivered' : 'pending',
          receiptId,
          notes: data.notes,
          createdBy: data.createdBy,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };

        // Create receipt
        const receipt: Receipt = {
          id: receiptId,
          receiptNumber,
          orderId,
          storeName: storeConfig.name,
          storeAddress: storeConfig.address,
          storePhone: storeConfig.phone,
          storeEmail: storeConfig.email,
          customerName: data.customerName,
          customerPhone: data.customerPhone,
          items: items.map(i => ({ name: i.name, sku: i.sku, quantity: i.quantity, unitPrice: i.unitPrice, total: i.total })),
          subtotal,
          discount: discountAmount,
          total,
          paymentMethod: data.paymentMethod === 'mpesa' ? 'M-Pesa' : data.paymentMethod === 'cash' ? 'Cash' : 'Card',
          mpesaCode: data.mpesaCode,
          cashierName: data.createdBy,
          createdAt: new Date().toISOString(),
          qrCodeData: JSON.stringify({
            v: '1.0',
            id: receiptNumber,
            s: storeConfig.name,
            t: total,
            d: new Date().toISOString(),
          }),
        };

        // Update inventory for each item
        const inventory = useInventoryStore.getState();
        items.forEach(item => {
          inventory.updateStock(
            item.productId,
            -item.quantity,
            `Sale - ${orderNumber}`,
            data.createdBy || 'system',
            data.createdBy || 'System'
          );
        });

        // Save order and receipt
        orders.push(order);
        receipts.push(receipt);

        set({ orders: [...orders], receipts: [...receipts] });

        return { order, receipt };
      },

      getOrder: (id: string) => {
        return get().orders.find(o => o.id === id);
      },

      getOrderByNumber: (orderNumber: string) => {
        return get().orders.find(o => o.orderNumber === orderNumber);
      },

      getReceipt: (id: string) => {
        return get().receipts.find(r => r.id === id);
      },

      getReceiptByNumber: (receiptNumber: string) => {
        return get().receipts.find(r => r.receiptNumber === receiptNumber);
      },

      getCustomerOrders: (customerId: string) => {
        return get().orders
          .filter(o => o.customerId === customerId)
          .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      },

      updateOrderStatus: (orderId: string, status: OrderStatus) => {
        const orderIndex = orders.findIndex(o => o.id === orderId);
        if (orderIndex < 0) return false;

        orders[orderIndex] = {
          ...orders[orderIndex],
          status,
          updatedAt: new Date().toISOString(),
        };

        set({ orders: [...orders] });
        return true;
      },

      getDailySales: (date: string) => {
        const dayOrders = get().orders.filter(o => 
          o.createdAt.startsWith(date) && o.status === 'delivered'
        );

        return {
          total: dayOrders.reduce((sum, o) => sum + o.total, 0),
          count: dayOrders.length,
          cash: dayOrders.filter(o => o.paymentMethod === 'cash').reduce((sum, o) => sum + o.total, 0),
          mpesa: dayOrders.filter(o => o.paymentMethod === 'mpesa').reduce((sum, o) => sum + o.total, 0),
          card: dayOrders.filter(o => o.paymentMethod === 'card').reduce((sum, o) => sum + o.total, 0),
        };
      },
    }),
    {
      name: 'mumbele-orders',
      partialize: (state) => ({ orders: state.orders, receipts: state.receipts }),
    }
  )
);

// Helper to get all orders (for admin)
export const getAllOrders = () => orders;

// Helper to get all receipts (for admin)
export const getAllReceipts = () => receipts;
