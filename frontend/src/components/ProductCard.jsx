import React from 'react';
import { Link } from 'react-router-dom';

function ProductCard({ product }) { // Remove onAddToCart pois o botão será removido
  const imageUrl = product.image || "https://via.placeholder.com/280x220?text=Sem+Imagem";

  return (
    <div className="product-card">
      <Link to={`/product/${product._id}`}>
        <img src={imageUrl} alt={product.name} />
      </Link>
      
      <div className="product-info">
        <Link to={`/product/${product._id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
          <h3>{product.name}</h3>
        </Link>
        {/* Descrição mais curta para o card, com ellipsis */}
        <p className="product-short-description">{product.description?.substring(0, 70) + (product.description?.length > 70 ? '...' : '')}</p>
        <div className="price">R$ {product.price.toFixed(2)}</div>
        
        {/* O botão "Adicionar ao Carrinho" FOI REMOVIDO daqui */}
      </div>
    </div>
  );
}

export default ProductCard;