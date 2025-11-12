import { create } from "zustand";

type Store = {
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
}

const getCartFromStorage = (): CartItem[] => {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem('shopping-cart');
    return stored ? JSON.parse(stored) : [];
  }
  return [];
};

const saveCartToStorage = (cart: CartItem[]) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('shopping-cart', JSON.stringify(cart));
  }
};

const useShoppingCart = create<Store>((set) => ({
  cart: getCartFromStorage(),

  addToCart: (item: CartItem) => set((state) => {
    const newCart = [...state.cart, item];
    saveCartToStorage(newCart);
    return { cart: newCart };
  }),

  removeFromCart: (id: string) => set((state) => {
    const newCart = state.cart.filter(item => item.merchandiseId !== id);
    saveCartToStorage(newCart);
    return { cart: newCart };
  }),
}))

export { useShoppingCart };