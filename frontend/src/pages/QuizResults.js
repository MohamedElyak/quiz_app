import { useLocation, useNavigate } from 'react-router-dom';

export default function QuizResults() {
  const location = useLocation();
  const navigate = useNavigate();
  const { score, total } = location.state || { score: 0, total: 0 };

  return (
    <div className="max-w-md mx-auto text-center mt-10">
      <h1 className="text-3xl font-bold mb-4">Quiz Completed!</h1>
      <p className="text-xl">Your score: <strong>{score} / {total}</strong></p>
      <p className="text-lg mt-2">Percentage: {Math.round((score/total)*100)}%</p>
      <button onClick={() => navigate('/dashboard')} className="mt-6 bg-blue-600 text-white px-4 py-2 rounded">
        Back to Dashboard
      </button>
    </div>
  );
}