import express from 'express';
import { 
  login, 
  register, 
  verifyToken as verifyTokenController,
  getAllUsers,
  updateUser,
  deleteUser
} from '../controllers/authController.js';
import { verifyToken, isAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public routes
router.post('/login', login);

// Protected routes (both admin and staff)
router.get('/verify', verifyToken, verifyTokenController);
router.get('/users', verifyToken, getAllUsers); // Staff can view users

// Admin only routes (edit/delete)
router.post('/register', verifyToken, isAdmin, register);
router.put('/users/:id', verifyToken, isAdmin, updateUser);
router.delete('/users/:id', verifyToken, isAdmin, deleteUser);

export default router;
