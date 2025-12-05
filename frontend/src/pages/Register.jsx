import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import jwtDecode from 'jwt-decode';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const nav = useNavigate();

  const handleChange = (e) => {

    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {

      const response = await api.post('/auth/register', form);
      const { token } = response.data;
      
      localStorage.setItem('token', token);
      
      alert('Registro bem-sucedido! Redirecionando...');
      
      
      const decoded = jwtDecode(token);
      if (decoded.role === 'ADMIN') {
        nav('/admin');
      } else {
        nav('/');
      }
      
    } catch (error) {
      const message = error.response?.data?.message || 'Erro ao registrar. Verifique os dados.';
      alert(message);
    }
  };

  return (
    <div className="form-container">
      <h2>Criar Conta</h2>
      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          name="name" 
          placeholder="Nome" 
          value={form.name} 
          onChange={handleChange} 
          required 
        />
        <input 
          type="email" 
          name="email" 
          placeholder="Email" 
          value={form.email} 
          onChange={handleChange} 
          required 
        />
        <input 
          type="password" 
          name="password" 
          placeholder="Senha" 
          value={form.password} 
          onChange={handleChange} 
          required 
        />
        <button type="submit">Registrar</button>
      </form>
    </div>
  );
}