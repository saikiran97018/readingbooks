import React, { useEffect, useState } from 'react';
import BookForm from './components/BookForm';
import BookList from './components/BookList';

const App = () => {
  const [books, setBooks] = useState([]);

  const fetchBooks = async () => {
    const res = await fetch('http://localhost:5000/api/books');
    const data = await res.json();
    setBooks(data);
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  return (
    <div className="container">
      <h1>📚 Book Reading List</h1>
      <BookForm onBookAdded={fetchBooks} />
      <BookList books={books} onUpdate={fetchBooks} />
    </div>
  );
};

export default App;
