import React from 'react';

export default function Footer() {
  return (
    <footer className="footer">
      <p>&copy; {new Date().getFullYear()} SportShop E-commerce. Todos os direitos reservados.</p>
      <p>Desenvolvido com React, Express e MongoDB.</p>
    </footer>
  );
}