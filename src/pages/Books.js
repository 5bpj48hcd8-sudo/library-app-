import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchBooks } from '../store/slices/booksSlice';
import { Link } from 'react-router-dom';

function Books() {
  const dispatch = useDispatch();
  const { items, loading } = useSelector((state) => state.books);
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('');

  useEffect(() => {
    dispatch(fetchBooks());
  }, [dispatch]);

  const filtered = items.filter((book) => {
    const matchSearch = book.title.toLowerCase().includes(search.toLowerCase());
    const matchGenre = genre === '' || book.genre === genre;
    return matchSearch && matchGenre;
  });

  const genres = [...new Set(items.map((b) => b.genre))];

  if (loading) return <p style={{ textAlign: 'center' }}>Loading...</p>;

  return (
    <div style={{ padding: '20px' }}>
      <h2>📚 All Books</h2>

      {/* Filtri */}
      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Search by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: '8px', marginRight: '10px', width: '200px' }}
        />
        <select
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
          style={{ padding: '8px' }}
        >
          <option value="">All Genres</option>
          {genres.map((g) => (
            <option key={g} value={g}>{g}</option>
          ))}
        </select>
      </div>

      {/* Lista libri */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
        {filtered.map((book) => (
          <div key={book.id} style={{
            border: '1px solid #ccc',
            borderRadius: '8px',
            padding: '15px',
            width: '200px'
          }}>
            <img src={book.cover} alt={book.title} style={{ width: '100%', height: '150px', objectFit: 'cover' }} />
            <h4>{book.title}</h4>
            <p>{book.author}</p>
            <p><small>{book.genre}</small></p>
            <Link to={`/books/${book.id}`}>
              <button>View Details</button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Books;