import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../api';

export default function ProductPage(){
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const nav = useNavigate();

  useEffect(()=> {
    api.get(`/products/${id}`).then(r=>setProduct(r.data)).catch(()=>nav('/'));
  }, [id, nav]);

  const addToCart = () => {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existingIndex = cart.findIndex(item => item._id === product._id);

    if (existingIndex > -1) {
      cart[existingIndex].qty += qty;
    } else {
      cart.push({ 
        _id: product._id, 
        name: product.name, 
        price: product.price, 
        image: product.image,
        qty: qty 
      });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${qty}x ${product.name} adicionado ao carrinho!`);
    setQty(1); 
  };

  if (!product) return <div>Carregando...</div>;
  
  return (
    <div className="container">
      <div className="product-detail-page"> {}
        <div className="product-detail-image-gallery"> {}
          <img src={product.image || "https://via.placeholder.com/600x600?text=Sem+Imagem"} alt={product.name} />
          {}
        </div>
        
        <div className="product-detail-content"> {}
          <h1 className="product-title">{product.name}</h1>
          <p className="product-gender-info">Gênero: <strong>{product.gender || 'N/A'}</strong></p> 
          
          <div className="product-price-section">
            {}
            <span className="current-price">R$ {product.price.toFixed(2)}</span>
            {}
            <p className="payment-options">ou 3x de R$ {(product.price / 3).toFixed(2)}</p> 
          </div>

          <p className="product-description-full">{product.description}</p>
          
          {}
          {
          
          }

          <div className="product-add-to-cart-section">
            <div className="quantity-selector">
              <button onClick={() => setQty(prev => Math.max(1, prev - 1))}>-</button>
              <input 
                type="number" 
                min="1" 
                value={qty} 
                onChange={e => setQty(Math.max(1, Number(e.target.value)))} 
              />
              <button onClick={() => setQty(prev => prev + 1)}>+</button>
            </div>
            
            {product.stock > 0 ? (
              <button className="add-to-cart-btn" onClick={addToCart}>Adicionar ao Carrinho</button>
            ) : (
              <button disabled className="add-to-cart-btn out-of-stock-btn">Produto Esgotado</button>
            )}
          </div>

          <div className="continue-shopping">
             <Link to='/'>← Continuar Comprando</Link>
          </div>
        </div>
      </div>
    </div>
  );
}