import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { submitQuiz, getUserSubmissions, addFavorite, removeFavorite, getFavorites } from '../controllers/submissionController.js';

const router = express.Router();

router.post('/', protect, submitQuiz);
router.get('/me', protect, getUserSubmissions);
router.post('/favorites/:quizId', protect, addFavorite);
router.delete('/favorites/:quizId', protect, removeFavorite);
router.get('/favorites', protect, getFavorites);

export default router;