import React, { useEffect, useState } from 'react';
import api from '../api';
import { Link, useNavigate } from 'react-router-dom';

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const nav = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Você precisa estar logado para ver seus pedidos.');
      return nav('/login');
    }

    api.get('/orders')
      .then(r => setOrders(r.data))
      .catch(err => {
        console.error("Erro ao buscar pedidos:", err);
        alert('Falha ao carregar pedidos.');
      })
      .finally(() => setLoading(false));
  }, [nav]);

  if (loading) return <div className="container">Carregando pedidos...</div>;

  return (
    <div className="container">
      <h2>Meus Pedidos</h2>
      
      {orders.length === 0 ? (
        <p>Você ainda não fez nenhum pedido.</p>
      ) : (
        <div className="order-history">
          {orders.map(order => (
            <div key={order._id} className="order-card">
              
              {/* Cabeçalho da Ordem */}
              <h3>Pedido #{order._id.substring(18).toUpperCase()}</h3>
              <p className={`order-status status-${order.status.toLowerCase()}`}>Status: {order.status}</p>
              
              {/* Informações Básicas */}
              <p style={{marginTop: '10px'}}>Data do Pedido: {new Date(order.createdAt).toLocaleDateString()}</p>
              <p className="order-total">Total Pago: R$ {order.totalAmount.toFixed(2)}</p>
              
              <div className="order-details-summary">
                
                {/* Lista de Itens */}
                <h4>Itens Comprados:</h4>
                <ul>
                  {order.items.map((item, index) => (
                    <li key={index}>
                      {item.name} ({item.qty}x) - R$ {(item.price * item.qty).toFixed(2)}
                    </li>
                  ))}
                </ul>
                
                {/* Endereço de Entrega */}
                <div className="shipping-info">
                    <h4>Endereço de Entrega:</h4>
                    <p>{order.address.street}, {order.address.city} - {order.address.state}</p>
                    <p>CEP: {order.address.zipCode} {order.address.complement && `(Comp: ${order.address.complement})`}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      <Link to="/" style={{ color: '#ff6f61', display: 'block', marginTop: '30px', textAlign: 'center' }}>← Continuar Comprando</Link>
    </div>
  );
}