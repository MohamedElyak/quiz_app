  import mongoose from 'mongoose';

  const questionSchema = new mongoose.Schema({
    text: { type: String, required: true },
    options: [{ type: String, required: true }],
    correctOption: { type: Number, required: true, min: 0, max: 3 },
    complexity: { type: Number, min: 1, max: 5, default: 1 },
  });

  export default mongoose.model('Question', questionSchema);