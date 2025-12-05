import React, { useEffect, useState } from 'react';
import api from '../api';
import { Link } from 'react-router-dom';

export default function ProductList(){
  const [products, setProducts] = useState([]);
  useEffect(()=> api.get('/products').then(r=>setProducts(r.data)), []);
  return (
    <div>
      <h1>Produtos</h1>
      {products.map(p => (
        <div key={p._id} className='product-card'>
          <Link to={`/product/${p._id}`}><strong>{p.name}</strong></Link>
          <div>R$ {p.price}</div>
        </div>
      ))}
    </div>
  );
}
