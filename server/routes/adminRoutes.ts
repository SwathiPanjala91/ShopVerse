import express from 'express';
import { getAdminStats, getAllUsers, updateUserRole, deleteUser } from '../controllers/adminController';
import { protect, admin } from '../middleware/auth';

const router = express.Router();

router.get('/stats', protect, admin, getAdminStats);
router.get('/users', protect, admin, getAllUsers);
router.put('/users/:id', protect, admin, updateUserRole);
router.delete('/users/:id', protect, admin, deleteUser);

export default router;
