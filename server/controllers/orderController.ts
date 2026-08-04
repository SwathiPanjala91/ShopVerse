import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { storeOrders } from '../config/store';

// @desc    Create new order
// @route   POST /api/orders
export const createOrder = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?._id || 'usr_customer';
    const { items, shippingAddress, billingAddress, paymentMethod, subtotal, tax, shippingCharge, discount, totalAmount } = req.body;

    if (!items || items.length === 0) {
      res.status(400).json({ message: 'No order items specified' });
      return;
    }

    if (!shippingAddress || !shippingAddress.street || !shippingAddress.city) {
      res.status(400).json({ message: 'Shipping address is incomplete' });
      return;
    }

    const newOrder = storeOrders.create({
      userId,
      items,
      shippingAddress,
      billingAddress,
      paymentMethod,
      subtotal,
      tax,
      shippingCharge,
      discount,
      totalAmount,
    });

    res.status(201).json(newOrder);
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};

// @desc    Get user orders
// @route   GET /api/orders/my-orders
export const getMyOrders = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?._id || 'usr_customer';
    const userOrders = storeOrders.getByUser(userId);
    res.json(userOrders);
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};

// @desc    Get order by ID
// @route   GET /api/orders/:id
export const getOrderById = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const order = storeOrders.getById(req.params.id);
    if (!order) {
      res.status(404).json({ message: 'Order not found' });
      return;
    }
    res.json(order);
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};

// @desc    Get all orders (Admin)
// @route   GET /api/orders
export const getAllOrders = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const orders = storeOrders.getAll();
    res.json(orders);
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};

// @desc    Update order status (Admin)
// @route   PUT /api/orders/:id
export const updateOrderStatus = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { orderStatus } = req.body;
    if (!orderStatus) {
      res.status(400).json({ message: 'Order status required' });
      return;
    }

    const updated = storeOrders.updateStatus(req.params.id, orderStatus);
    if (!updated) {
      res.status(404).json({ message: 'Order not found' });
      return;
    }

    res.json(updated);
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};
