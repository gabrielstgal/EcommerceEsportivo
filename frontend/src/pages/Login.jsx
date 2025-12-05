import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom'; 
import api from '../api';
import jwtDecode from 'jwt-decode';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const nav = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post('/auth/login', { email, password });
      const { token } = response.data;
      
      localStorage.setItem('token', token);
      
      const decoded = jwtDecode(token);
      
      if (decoded.role === 'ADMIN') {
        nav('/admin');
      } else {
        nav('/');
      }
      
    } catch (error) {
      const message = error.response?.data?.message || 'Erro ao fazer login. Verifique as credenciais.';
      alert(message);
    }
  };

  return (
    <div className="form-container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
        <input type="password" placeholder="Senha" value={password} onChange={e => setPassword(e.target.value)} required />
        <button type="submit">Entrar</button>
      </form>
      {/* NOVO LINK DE REGISTRO */}
      <p style={{ textAlign: 'center', marginTop: '15px' }}>
        Não tem conta? <Link to="/register">Crie uma aqui</Link>
      </p>
    </div>
  );
}

export default Login;