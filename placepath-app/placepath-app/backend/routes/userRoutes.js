import express from 'express';
import {
  getUserProfile,
  updateUserProfile,
  getUserApplications,
  addApplication,
  updateApplication,
  getDashboardData,
} from '../controllers/userController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.get('/profile', getUserProfile);
router.put('/profile', updateUserProfile);
router.get('/dashboard', getDashboardData);
router.get('/applications', getUserApplications);
router.post('/applications', addApplication);
router.put('/applications/:id', updateApplication);

export default router;
