import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { Product } from "@/lib/types";
import { toast } from "sonner";

interface CartStore {
  items: Product[];
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getShippingCost: () => number;
}

export const useCart = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (product) =>
        set((state) => {
          // Check if product already exists (limit to single quantity)
          const exists = state.items.some((item) => item.id === product.id);
          if (exists) {
            toast.error("Product is already in cart");
            return state;
          }

          toast.success("Added to cart");
          return { items: [...state.items, product] };
        }),
      removeItem: (productId) =>
        set((state) => {
          toast.success("Removed from cart");
          return {
            items: state.items.filter((item) => item.id !== productId),
          };
        }),
      clearCart: () => {
        toast.success("Cart cleared");
        set({ items: [] });
      },
      getTotalPrice: () =>
        get().items.reduce((total, item) => total + item.price, 0),
      getShippingCost: () => (get().items.length > 0 ? 5.0 : 0), // $5 flat rate shipping
    }),
    {
      name: "topflight-cart-storage", // unique name
      storage: createJSONStorage(() => localStorage), // Use localStorage for persistence
    }
  )
);
