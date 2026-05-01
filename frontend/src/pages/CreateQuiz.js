import { useState } from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';

export default function CreateQuiz() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [questions, setQuestions] = useState([{ text: '', options: ['','','',''], correctOption: 0, complexity: 1 }]);
  const navigate = useNavigate();

  const addQuestion = () => {
    setQuestions([...questions, { text: '', options: ['','','',''], correctOption: 0, complexity: 1 }]);
  };

  const handleQuestionChange = (idx, field, value) => {
    const updated = [...questions];
    updated[idx][field] = value;
    setQuestions(updated);
  };

  const handleOptionChange = (qIdx, optIdx, value) => {
    const updated = [...questions];
    updated[qIdx].options[optIdx] = value;
    setQuestions(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const quizRes = await api.post('/quizzes', { title, description });
      const quizId = quizRes.data._id;
      for (let q of questions) {
        await api.post(`/quizzes/${quizId}/questions`, {
          text: q.text,
          options: q.options,
          correctOption: parseInt(q.correctOption),
          complexity: parseInt(q.complexity),
        });
      }
      navigate('/dashboard');
    } catch (err) {
      alert('Failed to create quiz');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Create New Quiz</h1>
      <input type="text" placeholder="Quiz Title" value={title} onChange={(e) => setTitle(e.target.value)} className="border p-2 w-full mb-2 rounded" required />
      <textarea placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} className="border p-2 w-full mb-4 rounded"></textarea>

      {questions.map((q, idx) => (
        <div key={idx} className="border p-3 mb-4 rounded bg-gray-50">
          <h3 className="font-semibold mb-2">Question {idx+1}</h3>
          <input type="text" placeholder="Question text" value={q.text} onChange={(e) => handleQuestionChange(idx, 'text', e.target.value)} className="border p-2 w-full mb-2 rounded" required />
          {q.options.map((opt, optIdx) => (
            <input key={optIdx} type="text" placeholder={`Option ${optIdx+1}`} value={opt} onChange={(e) => handleOptionChange(idx, optIdx, e.target.value)} className="border p-2 w-full mb-1 rounded" required />
          ))}
          <select value={q.correctOption} onChange={(e) => handleQuestionChange(idx, 'correctOption', e.target.value)} className="border p-2 w-full mb-2 rounded">
            {[0,1,2,3].map(i => <option key={i} value={i}>Correct answer: Option {i+1}</option>)}
          </select>
          <select value={q.complexity} onChange={(e) => handleQuestionChange(idx, 'complexity', e.target.value)} className="border p-2 w-full rounded">
            {[1,2,3,4,5].map(c => <option key={c} value={c}>Complexity {c}</option>)}
          </select>
        </div>
      ))}
      <div className="flex gap-2">
        <button type="button" onClick={addQuestion} className="bg-gray-300 px-3 py-1 rounded">+ Add Question</button>
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Save Quiz</button>
      </div>
    </form>
  );
}