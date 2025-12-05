import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api'; 
import jwtDecode from 'jwt-decode'; 

export default function Checkout(){
  const [cart, setCart] = useState([]);
  const [orderSummary, setOrderSummary] = useState(null); 
  const [isLogged, setIsLogged] = useState(false);
  

  const [address, setAddress] = useState({ 
    street: '', city: '', state: '', zipCode: '', complement: '' 
  });
  const nav = useNavigate();

  const loadCart = () => {
    const token = localStorage.getItem('token');
    if (token) {
        try {
            jwtDecode(token);
            setIsLogged(true);
        } catch (e) {
            setIsLogged(false);
        }
    } else {
        setIsLogged(false);
    }
    setCart(JSON.parse(localStorage.getItem('cart') || '[]'));
  };

  useEffect(()=> {
      loadCart();
  }, []);
  
  const handleAddressChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };
  


  const updateItemQty = (id, change) => {
    let currentCart = JSON.parse(localStorage.getItem('cart') || '[]');
    const index = currentCart.findIndex(item => item._id === id);
    
    if (index > -1) {
      currentCart[index].qty += change;
      
      if (currentCart[index].qty <= 0) {
        currentCart.splice(index, 1);
      }
      
      localStorage.setItem('cart', JSON.stringify(currentCart));
      setCart(currentCart); 
    }
  };


  const total = cart.reduce((s, it) => s + (it.price || 0) * (it.qty || 1), 0);
  
  const finish = async () => {
    if(!cart.length) return alert('Carrinho vazio');
    

    if (!address.street || !address.city || !address.state || !address.zipCode) {
        return alert('Por favor, preencha todos os campos obrigatórios do endereço.');
    }
    
    try {

      const productsToOrder = cart.map(item => ({ 
        _id: item._id, 
        name: item.name,
        price: item.price,
        qty: item.qty 
      }));
      

      const response = await api.post('/orders', { 
          items: productsToOrder, 
          address: address,
          totalAmount: total 
      });
      
      const { paymentCode, order } = response.data;
      setOrderSummary({ code: paymentCode, total: total, orderId: order._id }); 
      

      localStorage.removeItem('cart');
      setCart([]);
      
    } catch (error) {
      console.error('Erro ao finalizar compra:', error.response?.data?.message || error.message);
      alert('Erro ao processar o pedido: ' + (error.response?.data?.message || 'Verifique o estoque e o login.')); 
    }
  };
  

  if (cart.length > 0 && !isLogged) {
      return (
        <div className="container form-container" style={{maxWidth: '400px'}}>
            <h2>Finalizar Pedido</h2>
            <p style={{textAlign: 'center', marginBottom: '20px'}}>
                Por favor, faça login para finalizar o seu pedido e cadastrar o endereço de entrega.
            </p>
            <button onClick={() => nav('/login')} style={{backgroundColor: '#007bff'}}>Ir para Login</button>
            <Link to="/" style={{ color: '#ff6f61', display: 'block', textAlign: 'center', marginTop: '15px' }}>← Continuar Comprando</Link>
        </div>
      );
  }



  if (orderSummary) {
    return (
      <div className='container'>
        <div className="payment-success-box">
          <h2>✅ Pedido Finalizado com Sucesso!</h2>
          <p>ID do Pedido: {orderSummary.orderId}</p>
          <p>Seu pedido foi registrado. Utilize o código para pagamento:</p>
          
          <div className="payment-code-box">
            <h3>Código Pix/Boleto:</h3>
            <p className="payment-code-value">{orderSummary.code}</p>
            <p className="payment-code-total">Valor a Pagar: R$ {orderSummary.total.toFixed(2)}</p>
          </div>
          
          <Link to="/my-orders" className="back-to-shop-link" style={{marginRight: '10px'}}>Ver Meus Pedidos</Link>
          <Link to="/" className="back-to-shop-link">← Voltar para a loja</Link>
        </div>
      </div>
    );
  }


  if (cart.length === 0) return (
    <div className='container'>
      <h2>Checkout</h2>
      <p>Seu carrinho está vazio.</p>
      <Link to="/" style={{ color: '#ff6f61' }}>Voltar para Produtos</Link>
    </div>
  );
  
  return (
    <div className="container"> 
      <div style={{ display: 'flex', gap: '30px', alignItems: 'flex-start' }}>
        
        {/* Lado Esquerdo: Carrinho */}
        <div style={{ flex: 1, minWidth: '400px' }}>
            <h2>Seu Carrinho</h2>
            {cart.map((it) => (
                <div key={it._id} className='checkout-item'>
                    <span>{it.name}</span>
                    <span>R$ {it.price.toFixed(2)}</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <button onClick={() => updateItemQty(it._id, -1)} style={{ padding: '3px 8px', background: '#ccc', color: '#333' }}>-</button>
                        <span>{it.qty}</span>
                        <button onClick={() => updateItemQty(it._id, 1)} style={{ padding: '3px 8px', background: '#28a745', color: 'white' }}>+</button>
                    </div>
                </div>
            ))}
            <div className='checkout-total'>Total: R$ {total.toFixed(2)}</div>
        </div>

        {/* Lado Direito: Formulário de Endereço */}
        <div style={{ flex: 1, minWidth: '300px' }} className='form-container'>
            <h2>Endereço de Entrega</h2>
            <form onSubmit={(e) => { e.preventDefault(); finish(); }}>
                <label>Rua e Número *</label>
                <input type="text" name="street" value={address.street} onChange={handleAddressChange} required />
                
                <label>Cidade *</label>
                <input type="text" name="city" value={address.city} onChange={handleAddressChange} required />
                
                <label>Estado *</label>
                <input type="text" name="state" value={address.state} onChange={handleAddressChange} required />
                
                <label>CEP *</label>
                <input type="text" name="zipCode" value={address.zipCode} onChange={handleAddressChange} required />
                
                <label>Complemento (Apto, Bloco)</label>
                <input type="text" name="complement" value={address.complement} onChange={handleAddressChange} />
                
                <button type="submit" style={{marginTop: '20px'}}>Finalizar Compra</button>
            </form>
        </div>
      </div>
    </div>
  );
}