import React, { useEffect, useState } from 'react';
import api from '../api';
import { Link } from 'react-router-dom';

export default function AdminDashboard(){
  const [products,setProducts] = useState([]);
  useEffect(()=>{api.get('/products').then(r=>setProducts(r.data))}, []);
  const remove = async (id)=>{
    if(!window.confirm('Deletar?')) return;
    await api.delete(`/products/${id}`);
    setProducts(products.filter(p=>p._id !== id));
  };
  return (
    <div className="container"> 
      <div className="admin-header"> 
        <h2>Admin Dashboard</h2>
        <Link to='/admin/product/new'>Novo produto</Link>
      </div>
      <ul className="admin-list"> 
        {products.map(p=> (
          <li key={p._id}>
            {}
            <span>{p.name} ({p.gender || 'N/A'}) - R$ {p.price.toFixed(2)}</span> 
            <div className="admin-actions"> 
              <Link to={`/admin/product/${p._id}`}>Editar</Link>
              <button onClick={()=>remove(p._id)}>Deletar</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}