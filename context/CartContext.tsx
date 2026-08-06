import React, { createContext, useContext, useState } from 'react';

export interface ProductItem {
  id: string;
  name: string;
  price: string;
  image: string;
}

export interface OrderItem {
  id: string;
  items: ProductItem[];
  date: string;
  status: string;
  totalPrice: number;
}

interface CartContextType {
  cartItems: ProductItem[];
  orders: OrderItem[];
  addToCart: (item: ProductItem) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  processCheckout: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<ProductItem[]>([]);
  const [orders, setOrders] = useState<OrderItem[]>([]);

  // Cart ထဲပစ္စည်းထည့်ရန်
  const addToCart = (item: ProductItem) => {
    setCartItems((prev) => [...prev, item]);
  };

  // Cart ထဲမှပစ္စည်းထုတ်ရန်
  const removeFromCart = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  // Cart ရှင်းရန်
  const clearCart = () => {
    setCartItems([]);
  };

  // Checkout လုပ်ပြီး Order ထဲသို့ပြောင်းရန်
  const processCheckout = () => {
    if (cartItems.length === 0) return;

    const total = cartItems.reduce((sum, item) => sum + parseFloat(item.price.replace('$', '') || '0'), 0);

    const newOrder: OrderItem = {
      id: `ORD-${Date.now().toString().slice(-6)}`,
      items: cartItems,
      date: new Date().toLocaleDateString(),
      status: 'Pending',
      totalPrice: total,
    };

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        orders,
        addToCart,
        removeFromCart,
        clearCart,
        processCheckout,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};