import React from 'react';

function Cart({ cartItems, removeFromCart }) {
  return (
    <div className="cart">
      <h3>Carrinho</h3>
      {cartItems.length === 0 ? <p>O carrinho está vazio</p> : null}
      {cartItems.map((item, index) => (
        <div className="cart-item" key={index}>
          <span>{item.name} - R$ {item.price}</span>
          <button onClick={() => removeFromCart(item)}>Remover</button>
        </div>
      ))}
    </div>
  );
}

export default Cart;