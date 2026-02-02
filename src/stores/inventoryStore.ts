import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product, InventoryLog, ProductCategory } from '@/types';
import { mockProducts } from '@/data/mockData';

interface InventoryState {
  products: Product[];
  getProduct: (id: string) => Product | undefined;
  getProductBySku: (sku: string) => Product | undefined;
  searchProducts: (query: string, category?: ProductCategory) => Product[];
  getLowStock: () => Product[];
  updateStock: (productId: string, quantity: number, reason: string, userId: string, userName: string) => boolean;
  addProduct: (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => Product;
  updateProduct: (id: string, data: Partial<Product>) => boolean;
  deleteProduct: (id: string) => boolean;
  getCategories: () => ProductCategory[];
}

// Inventory logs storage
let inventoryLogs: InventoryLog[] = [];

// Initialize with mock data
let products: Product[] = [...mockProducts];

export const useInventoryStore = create<InventoryState>()(
  persist(
    (set, get) => ({
      products: products,

      getProduct: (id: string) => {
        return get().products.find(p => p.id === id);
      },

      getProductBySku: (sku: string) => {
        return get().products.find(p => p.sku.toLowerCase() === sku.toLowerCase());
      },

      searchProducts: (query: string, category?: ProductCategory) => {
        const lowerQuery = query.toLowerCase();
        return get().products.filter(p => {
          const matchesQuery = 
            p.name.toLowerCase().includes(lowerQuery) ||
            p.sku.toLowerCase().includes(lowerQuery) ||
            p.description.toLowerCase().includes(lowerQuery);
          const matchesCategory = !category || p.category === category;
          return matchesQuery && matchesCategory && p.isActive;
        });
      },

      getLowStock: () => {
        return get().products.filter(p => p.stockQuantity <= p.minStockLevel);
      },

      updateStock: (productId: string, quantity: number, reason: string, userId: string, userName: string) => {
        const product = get().products.find(p => p.id === productId);
        if (!product) return false;

        const previousStock = product.stockQuantity;
        const newStock = previousStock + quantity;

        if (newStock < 0) return false;

        // Update product
        const updatedProducts = get().products.map(p =>
          p.id === productId
            ? { ...p, stockQuantity: newStock, updatedAt: new Date().toISOString() }
            : p
        );

        set({ products: updatedProducts });
        products = updatedProducts;

        // Log the change
        const log: InventoryLog = {
          id: `invlog-${Date.now()}`,
          productId,
          productName: product.name,
          type: quantity > 0 ? 'restock' : 'sale',
          quantity,
          previousStock,
          newStock,
          reason,
          userId,
          userName,
          createdAt: new Date().toISOString(),
        };
        inventoryLogs.push(log);

        return true;
      },

      addProduct: (productData) => {
        const newProduct: Product = {
          id: `prod-${Date.now()}`,
          ...productData,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };

        const updatedProducts = [...get().products, newProduct];
        set({ products: updatedProducts });
        products = updatedProducts;

        return newProduct;
      },

      updateProduct: (id: string, data: Partial<Product>) => {
        const product = get().products.find(p => p.id === id);
        if (!product) return false;

        const updatedProducts = get().products.map(p =>
          p.id === id
            ? { ...p, ...data, updatedAt: new Date().toISOString() }
            : p
        );

        set({ products: updatedProducts });
        products = updatedProducts;

        return true;
      },

      deleteProduct: (id: string) => {
        const updatedProducts = get().products.map(p =>
          p.id === id ? { ...p, isActive: false, updatedAt: new Date().toISOString() } : p
        );

        set({ products: updatedProducts });
        products = updatedProducts;

        return true;
      },

      getCategories: () => {
        const categories = new Set<ProductCategory>();
        get().products.forEach(p => {
          if (p.isActive) categories.add(p.category);
        });
        return Array.from(categories);
      },
    }),
    {
      name: 'mumbele-inventory',
      partialize: (state) => ({ products: state.products }),
    }
  )
);

// Helper to get inventory logs
export const getInventoryLogs = () => inventoryLogs;

// Helper to add inventory log
export const addInventoryLog = (log: InventoryLog) => {
  inventoryLogs.push(log);
};
