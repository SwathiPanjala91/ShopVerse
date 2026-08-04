import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { storeReviews } from '../config/store';

// @desc    Get reviews for a product
// @route   GET /api/reviews/product/:productId
export const getProductReviews = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const reviews = storeReviews.getByProduct(req.params.productId);
    res.json(reviews);
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};

// @desc    Add review for a product
// @route   POST /api/reviews
export const addReview = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?._id || 'usr_customer';
    const userName = req.user?.name || 'Customer';
    const { productId, rating, comment } = req.body;

    if (!productId || !rating || !comment) {
      res.status(400).json({ message: 'Product ID, rating, and comment are required' });
      return;
    }

    const review = storeReviews.add({
      productId,
      userId,
      userName,
      rating,
      comment,
    });

    res.status(201).json(review);
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};
