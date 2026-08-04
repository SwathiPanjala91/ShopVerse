import React, { createContext, useContext, useState, useEffect } from 'react';
import { Cart, Product } from '../types';
import API from '../services/api';
import { useAuth } from './AuthContext';
import { useToast } from './ToastContext';

interface CartContextType {
  cart: Cart | null;
  cartCount: number;
  loading: boolean;
  couponDiscount: number;
  couponCode: string;
  addToCart: (product: Product, quantity?: number) => Promise<void>;
  updateQuantity: (productId: string, quantity: number) => Promise<void>;
  removeFromCart: (productId: string) => Promise<void>;
  clearCart: () => Promise<void>;
  applyCoupon: (code: string) => Promise<boolean>;
  removeCoupon: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<Cart | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [couponDiscount, setCouponDiscount] = useState<number>(0);
  const [couponCode, setCouponCode] = useState<string>('');
  const { isAuthenticated } = useAuth();
  const { showToast } = useToast();

  const fetchCart = async () => {
    try {
      setLoading(true);
      const { data } = await API.get('/cart');
      setCart(data);
    } catch (err) {
      console.error('Failed to fetch cart:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, [isAuthenticated]);

  const addToCart = async (product: Product, quantity: number = 1) => {
    try {
      const { data } = await API.post('/cart', { productId: product._id, quantity });
      setCart(data);
      showToast(`Added "${product.name}" to your cart!`, 'success');
    } catch (err: any) {
      showToast(err.message || 'Could not add product to cart.', 'error');
    }
  };

  const updateQuantity = async (productId: string, quantity: number) => {
    try {
      const { data } = await API.put(`/cart/${productId}`, { quantity });
      setCart(data);
    } catch (err: any) {
      showToast(err.message || 'Could not update item quantity.', 'error');
    }
  };

  const removeFromCart = async (productId: string) => {
    try {
      const { data } = await API.delete(`/cart/${productId}`);
      setCart(data);
      showToast('Item removed from cart.', 'info');
    } catch (err: any) {
      showToast(err.message || 'Could not remove item.', 'error');
    }
  };

  const clearCart = async () => {
    try {
      const { data } = await API.delete('/cart/clear');
      setCart(data);
      setCouponDiscount(0);
      setCouponCode('');
    } catch (err: any) {
      console.error('Error clearing cart:', err);
    }
  };

  const applyCoupon = async (code: string): Promise<boolean> => {
    try {
      const { data } = await API.post('/coupons/validate', { code });
      setCouponDiscount(data.discountPercent);
      setCouponCode(data.code);
      showToast(data.message, 'success');
      return true;
    } catch (err: any) {
      showToast(err.message || 'Invalid coupon code.', 'error');
      return false;
    }
  };

  const removeCoupon = () => {
    setCouponDiscount(0);
    setCouponCode('');
    showToast('Coupon removed.', 'info');
  };

  const cartCount = cart?.items.reduce((acc, item) => acc + item.quantity, 0) || 0;

  return (
    <CartContext.Provider
      value={{
        cart,
        cartCount,
        loading,
        couponDiscount,
        couponCode,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        applyCoupon,
        removeCoupon,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};
