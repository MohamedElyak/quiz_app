import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';

export default function TakeQuiz() {
  const { id } = useParams();
  const [quiz, setQuiz] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [timeLeft, setTimeLeft] = useState(300);
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/quizzes/${id}`).then(res => {
      setQuiz(res.data);
      setAnswers(res.data.questions.map(q => ({ questionId: q._id, selectedOption: -1 })));
    });
  }, [id]);

  useEffect(() => {
    if (timeLeft <= 0) handleSubmit();
    const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const handleAnswer = (optIdx) => {
    const updated = [...answers];
    updated[currentIndex].selectedOption = optIdx;
    setAnswers(updated);
  };

  const handleSubmit = async () => {
    const filteredAnswers = answers.filter(a => a.selectedOption !== -1);
    const { data } = await api.post('/submissions', { quizId: id, answers: filteredAnswers });
    navigate(`/results/${id}`, { state: { score: data.score, total: data.total } });
  };

  if (!quiz) return <div className="text-center mt-10">Loading quiz...</div>;
  const q = quiz.questions[currentIndex];

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex justify-between mb-4">
        <span>Question {currentIndex+1} / {quiz.questions.length}</span>
        <span className="text-red-600 font-bold">Time: {Math.floor(timeLeft/60)}:{String(timeLeft%60).padStart(2,'0')}</span>
      </div>
      <h2 className="text-xl font-semibold mb-4">{q.text}</h2>
      <div className="space-y-2">
        {q.options.map((opt, idx) => (
          <button key={idx} onClick={() => handleAnswer(idx)} className={`block w-full text-left p-2 border rounded ${answers[currentIndex]?.selectedOption === idx ? 'bg-blue-200' : ''}`}>
            {opt}
          </button>
        ))}
      </div>
      <div className="flex justify-between mt-6">
        <button disabled={currentIndex===0} onClick={() => setCurrentIndex(prev=>prev-1)} className="bg-gray-300 px-3 py-1 rounded">Previous</button>
        {currentIndex === quiz.questions.length-1 ? (
          <button onClick={handleSubmit} className="bg-green-600 text-white px-3 py-1 rounded">Submit Quiz</button>
        ) : (
          <button onClick={() => setCurrentIndex(prev=>prev+1)} className="bg-blue-600 text-white px-3 py-1 rounded">Next</button>
        )}
      </div>
    </div>
  );
}