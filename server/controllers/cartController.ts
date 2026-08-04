import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { storeCart } from '../config/store';

export const getCart = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?._id || 'usr_customer';
    const cart = storeCart.getForUser(userId);
    res.json(cart);
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};

export const addToCart = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?._id || 'usr_customer';
    const { productId, quantity } = req.body;
    if (!productId) {
      res.status(400).json({ message: 'Product ID required' });
      return;
    }
    const updatedCart = storeCart.addItem(userId, productId, Number(quantity) || 1);
    res.json(updatedCart);
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};

export const updateCartItem = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?._id || 'usr_customer';
    const { quantity } = req.body;
    const productId = req.params.id;
    const updatedCart = storeCart.updateQuantity(userId, productId, Number(quantity));
    res.json(updatedCart);
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};

export const removeFromCart = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?._id || 'usr_customer';
    const productId = req.params.id;
    const updatedCart = storeCart.removeItem(userId, productId);
    res.json(updatedCart);
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};

export const clearCart = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?._id || 'usr_customer';
    const emptyCart = storeCart.clear(userId);
    res.json(emptyCart);
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};
