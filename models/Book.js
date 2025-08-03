import mongoose from 'mongoose';

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String, required: true },
  status: { type: String, enum: ['want to read', 'completed'], default: 'want to read' },
}, {
  timestamps: true,
});

const Book = mongoose.model('Book', bookSchema);

export default Book;
