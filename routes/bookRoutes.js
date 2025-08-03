import express from 'express';
import {
  addBook,
  getBooks,
  updateBookStatus,
  deleteBook
} from '../controllers/bookController.js';

const router = express.Router();

router.post('/', addBook);
router.get('/', getBooks);
router.patch('/:id/status', updateBookStatus);
router.delete('/:id', deleteBook);

export default router;
