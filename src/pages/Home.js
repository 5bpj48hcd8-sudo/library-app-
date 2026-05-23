import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div style={{ textAlign: 'center', padding: '50px' }}>
      <h1>📚 Book Library</h1>
      <p>Welcome to the Book Library! Browse our collection of books.</p>
      <Link to="/books">
        <button style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }}>
          Browse Books
        </button>
      </Link>
    </div>
  );
}

export default Home;