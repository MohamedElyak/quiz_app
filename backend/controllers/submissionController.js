import Submission from '../models/Submission.js';
import Quiz from '../models/Quiz.js';
import Question from '../models/Question.js';
import User from '../models/User.js';

export const submitQuiz = async (req, res) => {
  const { quizId, answers } = req.body;
  const quiz = await Quiz.findById(quizId).populate('questions');
  if (!quiz) return res.status(404).json({ message: 'Quiz not found' });

  let score = 0;
  for (let ans of answers) {
    const question = await Question.findById(ans.questionId);
    if (question && question.correctOption === ans.selectedOption) score++;
  }
  const total = quiz.questions.length;
  const submission = await Submission.create({
    student: req.user._id,
    quiz: quizId,
    answers,
    score,
    total,
  });
  res.status(201).json({ submission, score, total });
};

export const getUserSubmissions = async (req, res) => {
  const submissions = await Submission.find({ student: req.user._id }).populate('quiz', 'title');
  res.json(submissions);
};

// Favourites
export const addFavorite = async (req, res) => {
  const { quizId } = req.params;
  const user = await User.findById(req.user._id);
  if (!user.favourites.includes(quizId)) {
    user.favourites.push(quizId);
    await user.save();
  }
  res.json({ message: 'Added to favorites' });
};

export const removeFavorite = async (req, res) => {
  const { quizId } = req.params;
  const user = await User.findById(req.user._id);
  user.favourites = user.favourites.filter(id => id.toString() !== quizId);
  await user.save();
  res.json({ message: 'Removed from favorites' });
};

export const getFavorites = async (req, res) => {
  const user = await User.findById(req.user._id).populate('favourites');
  res.json(user.favourites);
};