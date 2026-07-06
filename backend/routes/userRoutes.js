import express from 'express';
import { authUser, registerUser, getUserProfile, enrollPath, updateProgress, analyzeSkillGap, updateUserProfile } from '../controllers/userController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/').post(registerUser);
router.post('/login', authUser);
router.route('/profile')
  .get(protect, getUserProfile)
  .put(protect, updateUserProfile);
router.route('/enroll').post(protect, enrollPath);
router.route('/progress').put(protect, updateProgress);
router.route('/skillgap').post(protect, analyzeSkillGap);

export default router;
