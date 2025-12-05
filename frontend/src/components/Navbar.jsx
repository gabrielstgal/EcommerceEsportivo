import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import jwtDecode from 'jwt-decode';


function Navbar({ onSearch }) {
  const nav = useNavigate();
  const token = localStorage.getItem('token');
  let isAdmin = false; 
  let isLoggedIn = !!token;

  if (token) {
    try {
      const decoded = jwtDecode(token);
      
      if (decoded.role === 'ADMIN') {
        isAdmin = true;
      }
    } catch (e) {
      console.error("Token inválido", e);
    }
  }

  const handleSearch = (e) => {
    e.preventDefault();
    const searchTerm = e.target.querySelector('input').value; 
    if (onSearch) {
      onSearch(searchTerm); 
      nav('/'); 
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    nav('/login');
  };

  return (
    <div className="navbar">
      <Link to="/" className="logo">SportShop</Link>
      
      {/* Barra de Busca (usa onSearch via submit) */}
      <form onSubmit={handleSearch} className="search-bar">
        <input
          type="text"
          placeholder="O que você procura?"
        />
        <button type="submit">🔍</button>
      </form>

      <div className="nav-links"> 
        <Link to="/">Produtos</Link>
        <Link to="/checkout">Carrinho</Link>
        
        {/* NOVO LINK: Mostra Meus Pedidos se estiver logado */}
        {isLoggedIn && <Link to="/my-orders">Pedidos</Link>}
        
        {/* Link para Admin só aparece se o usuário for ADMIN */}
        {isAdmin && <Link to="/admin">Admin</Link>}
        
        {/* Botão de Login/Logout */}
        {token ? (
          <button onClick={logout}>Sair</button> 
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Registrar</Link>
          </>
        )}
      </div>
    </div>
  );
}

export default Navbar;