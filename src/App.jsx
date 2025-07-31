import React, { useState } from 'react';
import { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/loginpage';
import HomePage from './pages/homepage';
import ProductDetail from './pages/ProductDetail';

function App() {
  const [token, setToken] = useState(null);
  useEffect(() => {
  fetch('https://api.escuelajs.co/api/v1/users/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'Temur',
      email: 'temur@mail.com',
      password: '1234567',
      avatar: 'https://api.lorem.space/image/face?w=640&h=480'
    })
  })
    .then(res => res.json())
    .then(data => console.log(' Пользователь создан:', data))
    .catch(err => console.error(' Ошибка:', err));
}, []);


  return (
    <Routes>
      <Route path="/login" element={<LoginPage onLoginSuccess={setToken} />} />
      <Route path="/home" element={token ? <HomePage /> : <Navigate to="/login" />} />
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/product/:id" element={<ProductDetail />} />
    </Routes>
  );
}

export default App;
