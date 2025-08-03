import React from 'react';
import BookItem from './BookItem';

const BookList = ({ books, onUpdate }) => {
  const toRead = books.filter((book) => book.status === 'want to read');
  const completed = books.filter((book) => book.status === 'completed');

  return (
    <>
      <h2>📖 Want to Read</h2>
      {toRead.map((book) => (
        <BookItem key={book._id} book={book} onUpdate={onUpdate} />
      ))}

      <h2>✅ Completed</h2>
      {completed.map((book) => (
        <BookItem key={book._id} book={book} onUpdate={onUpdate} />
      ))}
    </>
  );
};

export default BookList;
