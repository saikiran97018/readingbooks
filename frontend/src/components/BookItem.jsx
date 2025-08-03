import React from 'react';

const BookItem = ({ book, onUpdate }) => {
  const toggleStatus = async () => {
    await fetch(`http://localhost:5000/api/books/${book._id}/status`, {
      method: 'PATCH',
    });
    onUpdate();
  };

  const deleteBook = async () => {
    await fetch(`http://localhost:5000/api/books/${book._id}`, {
      method: 'DELETE',
    });
    onUpdate();
  };

  return (
    <div className="book-item">
      <div className="info">
        <strong>{book.title}</strong> by {book.author}
        <div>Status: <em>{book.status}</em></div>
      </div>
      <div className="actions">
        <button onClick={toggleStatus}>Toggle</button>
        <button onClick={deleteBook}>Delete</button>
      </div>
    </div>
  );
};

export default BookItem;
