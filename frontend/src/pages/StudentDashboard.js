import { useEffect, useState } from 'react';
import api from '../api';
import { Link } from 'react-router-dom';

export default function StudentDashboard() {
  const [quizzes, setQuizzes] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    api.get('/quizzes').then(res => setQuizzes(res.data));
    api.get('/submissions/me').then(res => setSubmissions(res.data));
    api.get('/submissions/favorites').then(res => setFavorites(res.data));
  }, []);

  const toggleFavorite = async (quizId) => {
    const isFav = favorites.some(f => f._id === quizId);
    if (isFav) {
      await api.delete(`/submissions/favorites/${quizId}`);
      setFavorites(favorites.filter(f => f._id !== quizId));
    } else {
      await api.post(`/submissions/favorites/${quizId}`);
      const favQuiz = quizzes.find(q => q._id === quizId);
      setFavorites([...favorites, favQuiz]);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Student Dashboard</h1>

      <h2 className="text-2xl font-semibold mb-3">Available Quizzes</h2>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-8">
        {quizzes.map(quiz => (
          <div key={quiz._id} className="border p-4 rounded shadow flex justify-between items-start">
            <div>
              <h3 className="text-xl font-semibold">{quiz.title}</h3>
              <p className="text-gray-600 mb-2">{quiz.description}</p>
              <Link to={`/quiz/${quiz._id}`} className="inline-block bg-blue-600 text-white px-3 py-1 rounded">Take Quiz</Link>
            </div>
            <button onClick={() => toggleFavorite(quiz._id)} className="text-2xl">
              {favorites.some(f => f._id === quiz._id) ? '⭐' : '☆'}
            </button>
          </div>
        ))}
      </div>

      <h2 className="text-2xl font-semibold mb-3">My Favorites</h2>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-8">
        {favorites.map(quiz => (
          <div key={quiz._id} className="border p-3 rounded bg-yellow-50">
            <h3 className="text-lg font-semibold">{quiz.title}</h3>
            <Link to={`/quiz/${quiz._id}`} className="text-blue-600">Take Quiz</Link>
          </div>
        ))}
        {favorites.length === 0 && <p>No favorites yet. Click the star on any quiz to add it here.</p>}
      </div>

      <h2 className="text-2xl font-semibold mb-3">Recent Submissions</h2>
      <div className="grid gap-4">
        {submissions.map(sub => (
          <div key={sub._id} className="border p-3 rounded">
            <p><strong>{sub.quiz.title}</strong> – Score: {sub.score}/{sub.total}</p>
            <p className="text-sm text-gray-500">Completed: {new Date(sub.completedAt).toLocaleString()}</p>
          </div>
        ))}
        {submissions.length === 0 && <p>No submissions yet. Take a quiz to see your results here.</p>}
      </div>
    </div>
  );
}