import { useEffect, useState } from 'react';
import api from '../api';
import { Link } from 'react-router-dom';

export default function TeacherDashboard() {
  const [quizzes, setQuizzes] = useState([]);

  useEffect(() => {
    api.get('/quizzes').then(res => setQuizzes(res.data));
  }, []);

  const deleteQuiz = async (id) => {
    if (window.confirm('Delete this quiz permanently?')) {
      await api.delete(`/quizzes/${id}`);
      setQuizzes(quizzes.filter(q => q._id !== id));
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Teacher Dashboard</h1>
        <Link to="/create-quiz" className="bg-green-600 text-white px-4 py-2 rounded">+ Create New Quiz</Link>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {quizzes.map(quiz => (
          <div key={quiz._id} className="border p-4 rounded shadow">
            <h2 className="text-xl font-semibold">{quiz.title}</h2>
            <p className="text-gray-600 mb-2">{quiz.description}</p>
            <div className="space-x-3">
              <Link to={`/quiz/${quiz._id}`} className="text-blue-600">Take (Preview)</Link>
              <button onClick={() => deleteQuiz(quiz._id)} className="text-red-600">Delete</button>
            </div>
          </div>
        ))}
        {quizzes.length === 0 && <p>No quizzes yet. Click "Create New Quiz" to get started.</p>}
      </div>
    </div>
  );
}