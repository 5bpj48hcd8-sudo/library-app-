import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchBooks, addBook, deleteBook, updateBook } from '../store/slices/booksSlice';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items } = useSelector((state) => state.books);
  const { user, isLoggedIn } = useSelector((state) => state.auth);

  const [form, setForm] = useState({ title: '', author: '', genre: '', year: '', description: '', cover: '' });
  const [error, setError] = useState('');
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    if (!isLoggedIn || user.role !== 'admin') {
      navigate('/');
    }
    dispatch(fetchBooks());
  }, [dispatch, isLoggedIn, user, navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validazione
    if (!form.title || !form.author || !form.genre || !form.year) {
      setError('Please fill in all required fields.');
      return;
    }
    if (form.year < 0 || form.year > 2025) {
      setError('Please enter a valid year.');
      return;
    }

    setError('');

    if (editingId) {
      dispatch(updateBook({ ...form, id: editingId }));
      setEditingId(null);
    } else {
      dispatch(addBook(form));
    }

    setForm({ title: '', author: '', genre: '', year: '', description: '', cover: '' });
  };

  const handleEdit = (book) => {
    setForm(book);
    setEditingId(book.id);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      dispatch(deleteBook(id));
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>⚙️ Admin Dashboard</h2>

      {/* Form aggiungi/modifica libro */}
      <div style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '20px', marginBottom: '30px', maxWidth: '500px' }}>
        <h3>{editingId ? 'Edit Book' : 'Add New Book'}</h3>

        {error && <p style={{ color: 'red' }}>{error}</p>}

        <form onSubmit={handleSubmit}>
          <input name="title" placeholder="Title *" value={form.title} onChange={handleChange}
            style={{ display: 'block', width: '100%', padding: '8px', marginBottom: '10px' }} />
          <input name="author" placeholder="Author *" value={form.author} onChange={handleChange}
            style={{ display: 'block', width: '100%', padding: '8px', marginBottom: '10px' }} />
          <input name="genre" placeholder="Genre *" value={form.genre} onChange={handleChange}
            style={{ display: 'block', width: '100%', padding: '8px', marginBottom: '10px' }} />
          <input name="year" placeholder="Year *" type="number" value={form.year} onChange={handleChange}
            style={{ display: 'block', width: '100%', padding: '8px', marginBottom: '10px' }} />
          <input name="description" placeholder="Description" value={form.description} onChange={handleChange}
            style={{ display: 'block', width: '100%', padding: '8px', marginBottom: '10px' }} />
          <input name="cover" placeholder="Cover URL" value={form.cover} onChange={handleChange}
            style={{ display: 'block', width: '100%', padding: '8px', marginBottom: '10px' }} />

          <button type="submit" style={{ padding: '10px 20px', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            {editingId ? 'Update Book' : 'Add Book'}
          </button>

          {editingId && (
            <button type="button" onClick={() => { setEditingId(null); setForm({ title: '', author: '', genre: '', year: '', description: '', cover: '' }); }}
              style={{ padding: '10px 20px', marginLeft: '10px', cursor: 'pointer' }}>
              Cancel
            </button>
          )}
        </form>
      </div>

      {/* Lista libri con modifica/elimina */}
      <h3>All Books ({items.length})</h3>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: '#f5f5f5' }}>
            <th style={{ padding: '10px', border: '1px solid #ccc' }}>Title</th>
            <th style={{ padding: '10px', border: '1px solid #ccc' }}>Author</th>
            <th style={{ padding: '10px', border: '1px solid #ccc' }}>Genre</th>
            <th style={{ padding: '10px', border: '1px solid #ccc' }}>Year</th>
            <th style={{ padding: '10px', border: '1px solid #ccc' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map((book) => (
            <tr key={book.id}>
              <td style={{ padding: '10px', border: '1px solid #ccc' }}>{book.title}</td>
              <td style={{ padding: '10px', border: '1px solid #ccc' }}>{book.author}</td>
              <td style={{ padding: '10px', border: '1px solid #ccc' }}>{book.genre}</td>
              <td style={{ padding: '10px', border: '1px solid #ccc' }}>{book.year}</td>
              <td style={{ padding: '10px', border: '1px solid #ccc' }}>
                <button onClick={() => handleEdit(book)} style={{ marginRight: '5px', cursor: 'pointer' }}>✏️ Edit</button>
                <button onClick={() => handleDelete(book.id)} style={{ cursor: 'pointer', color: 'red' }}>🗑️ Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Dashboard;