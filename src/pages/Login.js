import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { login } from '../store/slices/authSlice';

const USERS = [
  { id: 1, name: 'Admin User', email: 'admin@library.com', password: 'admin123', role: 'admin' },
  { id: 2, name: 'Normal User', email: 'user@library.com', password: 'user123', role: 'user' },
];

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validazione
    if (!email || !password) {
      setError('Please fill in all fields.');
      return;
    }

    // Fake authentication
    const user = USERS.find(
      (u) => u.email === email && u.password === password
    );

    if (!user) {
      setError('Invalid email or password.');
      return;
    }

    dispatch(login(user));
    navigate('/');
  };

  return (
    <div style={{ maxWidth: '400px', margin: '80px auto', padding: '30px', border: '1px solid #ffffffff', borderRadius: '8px' }}>
      <h2 style={{ textAlign: 'center', color: '#fbff00ff', fontSize: '40px' }}>🔐 Login</h2>

      {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="email@example.com"
            style={{ display: 'block', width: '100%', padding: '8px', marginTop: '5px' }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="password"
            style={{ display: 'block', width: '100%', padding: '8px', marginTop: '5px' }}
          />
        </div>

        <button
          type="submit"
          style={{ width: '100%', padding: '10px', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '16px' }}
        >
          Login
        </button>
      </form>

      <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#4CAF50', borderRadius: '4px' }}>
        <p><strong>Demo credentials:)</strong></p>
        <p>Admin: admin@library.com / admin123</p>
        <p>User: user@library.com / user123</p>
      </div>
    </div>
  );
}

export default Login;