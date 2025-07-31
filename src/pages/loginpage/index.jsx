import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function LoginPage({ onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      const res = await fetch('https://api.escuelajs.co/api/v1/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) throw new Error('Ошибка входа');

      const data = await res.json();
      onLoginSuccess(data.access_token);
      navigate('/home');
    } catch (error) {
      setError('Неверный логин или пароль');
    }
  };

  return (
    <form onSubmit={handleSubmit} autoComplete="off">
      <h2>Login</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <input type="text" name="fakeuser" style={{ display: 'none' }} />

      <input
        type="email"
        name="no-autofill-email"
        autoComplete="off"
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      /><br />

      <input
        type="password"
        name="no-autofill-password"
        autoComplete="new-password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      /><br />

      <button type="submit">Login</button>
    </form>
  );
}

export default LoginPage;
