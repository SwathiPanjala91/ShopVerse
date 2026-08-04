import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { storeUsers, storeProducts, storeOrders } from '../config/store';

// @desc    Get admin statistics
// @route   GET /api/admin/stats
export const getAdminStats = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const users = storeUsers.getAll();
    const productsData: any = storeProducts.getAll({ limit: 1000 });
    const products = Array.isArray(productsData) ? productsData : (productsData.products || []);
    const orders: any[] = storeOrders.getAll();

    const totalUsers = users.length;
    const totalProducts = products.length;
    const totalOrders = orders.length;

    const totalRevenue = orders.reduce((acc, order) => {
      if ((order.orderStatus as string) !== 'Cancelled') {
        return acc + (order.totalAmount || 0);
      }
      return acc;
    }, 0);

    const lowStockProducts = products.filter((p: any) => p.stock <= 5);

    const ordersByStatus = {
      Pending: orders.filter((o) => (o.orderStatus as string) === 'Pending').length,
      Processing: orders.filter((o) => (o.orderStatus as string) === 'Processing').length,
      Shipped: orders.filter((o) => (o.orderStatus as string) === 'Shipped').length,
      Delivered: orders.filter((o) => (o.orderStatus as string) === 'Delivered').length,
      Cancelled: orders.filter((o) => (o.orderStatus as string) === 'Cancelled').length,
    };

    const recentOrders = orders.slice(0, 5);

    res.json({
      totalUsers,
      totalProducts,
      totalOrders,
      totalRevenue: Number(totalRevenue.toFixed(2)),
      lowStockCount: lowStockProducts.length,
      ordersByStatus,
      recentOrders,
      lowStockProducts,
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};

// @desc    Get all registered users
// @route   GET /api/admin/users
export const getAllUsers = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const users = storeUsers.getAll();
    res.json(users);
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};

// @desc    Update user role or status
// @route   PUT /api/admin/users/:id
export const updateUserRole = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { role } = req.body;
    const updated = storeUsers.update(req.params.id, { role });
    if (!updated) {
      res.status(404).json({ message: 'User not found' });
      return;
    }
    res.json(updated);
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};

// @desc    Delete user
// @route   DELETE /api/admin/users/:id
export const deleteUser = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    storeUsers.delete(req.params.id);
    res.json({ message: 'User deleted' });
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};
