import express from 'express';
import { getLearningPaths, getLearningPathById, createLearningPath, updateLearningPath, deleteLearningPath } from '../controllers/learningPathController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(getLearningPaths)
  .post(protect, admin, createLearningPath);

router.route('/:id')
  .get(getLearningPathById)
  .put(protect, admin, updateLearningPath)
  .delete(protect, admin, deleteLearningPath);

export default router;
