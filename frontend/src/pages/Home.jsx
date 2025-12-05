import React, { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';
import api from '../api';


function Home({ searchQuery, genderFilter, setGenderFilter }) { 
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
 
  const filterOptions = ['Todos', 'Masculino', 'Feminino', 'Unissex']; 

  const fetchProducts = async (query = '') => {
    setLoading(true);
    let url = '/products';
    const params = new URLSearchParams();
    

    if (query && query.trim() !== '') {
      const encodedQuery = encodeURIComponent(query.trim());
      params.append('search', encodedQuery);
    }


    if (genderFilter && genderFilter !== 'Todos') {
      params.append('gender', genderFilter);
    }
    

    if (params.toString()) {
      url = `/products?${params.toString()}`;
    }

    try {
      const response = await api.get(url);
      setProducts(response.data);
    } catch (err) {
      console.error("Erro ao carregar produtos:", err);
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    fetchProducts(searchQuery);
  }, [searchQuery, genderFilter]); 

  const addToCart = (product) => {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existingIndex = cart.findIndex(item => item._id === product._id);

    if (existingIndex > -1) {
      cart[existingIndex].qty += 1;
    } else {
      cart.push({ 
        _id: product._id, 
        name: product.name, 
        price: product.price, 
        image: product.image,
        qty: 1 
      });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${product.name} adicionado ao carrinho!`);
  };

  if (loading) return <div className="container">Carregando produtos...</div>;
  
  return (
    <div className="container">
      
      {}
      <div className="gender-filter-section">
        <span className="filter-label">Filtrar por:</span>
        {filterOptions.map(option => (
          <button
            key={option}
            onClick={() => setGenderFilter(option)}
            className={`filter-button ${genderFilter === option ? 'active' : ''}`}
          >
            {option}
          </button>
        ))}
      </div>
      {}

      <h1>Produtos</h1>
      {products.length === 0 ? (
        <p>Nenhum produto encontrado para sua seleção.</p>
      ) : (
        <div className="product-grid">
          {products.map(product => (
            <ProductCard key={product._id} product={product} addToCart={addToCart} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;