import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem, Product } from '@/types';

interface CartState {
  items: CartItem[];
  addItem: (product: Product, quantity: number) => { success: boolean; message?: string };
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => { success: boolean; message?: string };
  clearCart: () => void;
  subtotal: number;
  total: number;
  itemCount: number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product: Product, quantity: number) => {
        const { items } = get();
        
        if (product.stockQuantity < quantity) {
          return { 
            success: false, 
            message: `Only ${product.stockQuantity} available in stock` 
          };
        }

        const existingItem = items.find(item => item.productId === product.id);

        if (existingItem) {
          const newQuantity = existingItem.quantity + quantity;
          if (product.stockQuantity < newQuantity) {
            return { 
              success: false, 
              message: `Only ${product.stockQuantity} available. You have ${existingItem.quantity} in cart.` 
            };
          }

          set({
            items: items.map(item =>
              item.productId === product.id
                ? { ...item, quantity: newQuantity }
                : item
            ),
          });
        } else {
          set({
            items: [
              ...items,
              {
                productId: product.id,
                name: product.name,
                sku: product.sku,
                price: product.price,
                quantity,
                image: product.images[0],
              },
            ],
          });
        }

        return { success: true };
      },

      removeItem: (productId: string) => {
        set({ items: get().items.filter(item => item.productId !== productId) });
      },

      updateQuantity: (productId: string, quantity: number) => {
        if (quantity < 1) {
          get().removeItem(productId);
          return { success: true };
        }

        set({
          items: get().items.map(item =>
            item.productId === productId
              ? { ...item, quantity }
              : item
          ),
        });

        return { success: true };
      },

      clearCart: () => {
        set({ items: [] });
      },

      get subtotal() {
        return get().items.reduce((sum, item) => sum + item.price * item.quantity, 0);
      },

      get total() {
        return get().subtotal;
      },

      get itemCount() {
        return get().items.reduce((count, item) => count + item.quantity, 0);
      },
    }),
    {
      name: 'mumbele-cart',
    }
  )
);
