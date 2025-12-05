import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Header(){
  const nav = useNavigate();
  const token = localStorage.getItem('token');
  const logout = () => {
    localStorage.removeItem('token');
    nav('/login');
  };
  return (
    <header>
      <div>
        <Link to='/'>E-commerce Esportivo</Link>
      </div>
      <div>
        <Link to='/'>Produtos</Link>
        <Link to='/checkout' style={{marginLeft:10}}>Checkout</Link>
        {token ? <button onClick={logout}>Sair</button> : <Link to='/login' style={{marginLeft:10}}>Login</Link>}
      </div>
    </header>
  );
}
