import Quiz from '../models/Quiz.js';
import Question from '../models/Question.js';

export const createQuiz = async (req, res) => {
  const { title, description } = req.body;
  const quiz = await Quiz.create({ title, description, teacher: req.user._id });
  res.status(201).json(quiz);
};

export const addQuestion = async (req, res) => {
  const { quizId } = req.params;
  const { text, options, correctOption, complexity } = req.body;
  const quiz = await Quiz.findById(quizId);
  if (!quiz) return res.status(404).json({ message: 'Quiz not found' });
  if (quiz.teacher.toString() !== req.user._id.toString())
    return res.status(403).json({ message: 'Unauthorized' });

  const question = await Question.create({ text, options, correctOption, complexity });
  quiz.questions.push(question._id);
  await quiz.save();
  res.status(201).json(question);
};

export const getQuizzes = async (req, res) => {
  const quizzes = await Quiz.find().populate('teacher', 'name');
  res.json(quizzes);
};

export const getQuizById = async (req, res) => {
  const quiz = await Quiz.findById(req.params.id).populate('questions');
  if (!quiz) return res.status(404).json({ message: 'Quiz not found' });
  res.json(quiz);
};

export const updateQuiz = async (req, res) => {
  const quiz = await Quiz.findById(req.params.id);
  if (!quiz) return res.status(404).json({ message: 'Quiz not found' });
  if (quiz.teacher.toString() !== req.user._id.toString())
    return res.status(403).json({ message: 'Unauthorized' });
  const { title, description } = req.body;
  quiz.title = title || quiz.title;
  quiz.description = description || quiz.description;
  await quiz.save();
  res.json(quiz);
};

export const deleteQuiz = async (req, res) => {
  const quiz = await Quiz.findById(req.params.id);
  if (!quiz) return res.status(404).json({ message: 'Quiz not found' });
  if (quiz.teacher.toString() !== req.user._id.toString())
    return res.status(403).json({ message: 'Unauthorized' });
  await Question.deleteMany({ _id: { $in: quiz.questions } });
  await quiz.deleteOne();
  res.json({ message: 'Quiz removed' });
};