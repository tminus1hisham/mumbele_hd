// User Types
export type UserRole = 'customer' | 'manager' | 'admin';

export interface User {
  id: string;
  email: string;
  password: string;
  name: string;
  phone: string;
  role: UserRole;
  createdAt: string;
  lastLogin: string;
  forcePasswordChange?: boolean;
}

// Product Types
export type ProductCategory = 'plumbing' | 'solar' | 'tools' | 'electrical' | 'general';

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: ProductCategory;
  description: string;
  price: number;
  stockQuantity: number;
  minStockLevel: number;
  images: string[];
  specifications: Record<string, string>;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// Order Types
export type PaymentMethod = 'cash' | 'mpesa' | 'card' | 'pay_on_delivery';
export type OrderType = 'pos' | 'online';
export type DeliveryMethod = 'pickup' | 'delivery';
export type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'ready' | 'delivered' | 'cancelled';

export interface OrderItem {
  productId: string;
  name: string;
  sku: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerId: string | null;
  customerName: string;
  customerPhone: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  discountType: 'fixed' | 'percentage';
  total: number;
  paymentMethod: PaymentMethod;
  mpesaCode?: string;
  orderType: OrderType;
  deliveryMethod: DeliveryMethod;
  deliveryAddress?: string;
  status: OrderStatus;
  receiptId: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
  createdBy?: string;
}

// Receipt Types
export interface ReceiptItem {
  name: string;
  sku: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Receipt {
  id: string;
  receiptNumber: string;
  orderId: string;
  storeName: string;
  storeAddress: string;
  storePhone: string;
  storeEmail: string;
  customerName: string;
  customerPhone: string;
  items: ReceiptItem[];
  subtotal: number;
  discount: number;
  total: number;
  paymentMethod: string;
  mpesaCode?: string;
  cashierName?: string;
  createdAt: string;
  qrCodeData: string;
}

// Inventory Types
export interface InventoryLog {
  id: string;
  productId: string;
  productName: string;
  type: 'sale' | 'restock' | 'adjustment' | 'return';
  quantity: number;
  previousStock: number;
  newStock: number;
  reason: string;
  orderId?: string;
  userId: string;
  userName: string;
  createdAt: string;
}

// Activity Log Types
export interface ActivityLog {
  id: string;
  userId: string;
  userName: string;
  action: string;
  entityType: 'product' | 'order' | 'user' | 'inventory' | 'setting';
  entityId?: string;
  details: string;
  createdAt: string;
}

// Cart Types
export interface CartItem {
  productId: string;
  name: string;
  sku: string;
  price: number;
  quantity: number;
  image?: string;
}

// POS Types
export interface POSCartItem extends CartItem {
  maxStock: number;
}

// Report Types
export interface DailySales {
  date: string;
  totalSales: number;
  orderCount: number;
  cashSales: number;
  mpesaSales: number;
  cardSales: number;
}

export interface ProductSales {
  productId: string;
  name: string;
  quantity: number;
  revenue: number;
}

// Store Config
export interface StoreConfig {
  name: string;
  address: string;
  phone: string;
  email: string;
  vatEnabled: boolean;
  vatRate: number;
  receiptFooter: string;
}
