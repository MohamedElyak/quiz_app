import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';
import {
  createQuiz,
  addQuestion,
  getQuizzes,
  getQuizById,
  updateQuiz,
  deleteQuiz,
} from '../controllers/quizController.js';

const router = express.Router();

router.route('/')
  .get(protect, getQuizzes)
  .post(protect, authorize('teacher'), createQuiz);

router.route('/:id')
  .get(protect, getQuizById)
  .put(protect, authorize('teacher'), updateQuiz)
  .delete(protect, authorize('teacher'), deleteQuiz);

router.post('/:quizId/questions', protect, authorize('teacher'), addQuestion);

export default router;