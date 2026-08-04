import express from 'express';
import { getProductReviews, addReview } from '../controllers/reviewController';
import { protect } from '../middleware/auth';

const router = express.Router();

router.get('/product/:productId', getProductReviews);
router.post('/', protect, addReview);

export default router;
