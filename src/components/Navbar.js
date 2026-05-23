import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../store/slices/authSlice';

function Navbar() {
  const { user, isLoggedIn } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <nav style={{
      backgroundColor: '#333',
      padding: '10px 20px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      <div style={{ display: 'flex', gap: '20px' }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>🏠 Home</Link>
        <Link to="/books" style={{ color: 'white', textDecoration: 'none' }}>📚 Books</Link>
        {isLoggedIn && user.role === 'admin' && (
          <Link to="/dashboard" style={{ color: 'white', textDecoration: 'none' }}>⚙️ Dashboard</Link>
        )}
      </div>

      <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        {isLoggedIn ? (
          <>
            <Link to="/profile" style={{ color: 'white', textDecoration: 'none' }}>
              👤 {user.name}
            </Link>
            <button onClick={handleLogout} style={{
              backgroundColor: '#f44336',
              color: 'white',
              border: 'none',
              padding: '6px 12px',
              borderRadius: '4px',
              cursor: 'pointer'
            }}>
              Logout
            </button>
          </>
        ) : (
          <Link to="/login" style={{ color: 'white', textDecoration: 'none' }}>🔐 Login</Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;