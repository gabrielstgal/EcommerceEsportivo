import React from 'react';
import { Navigate } from 'react-router-dom';
import jwtDecode from 'jwt-decode';

export default function ProtectedRoute({ children, requiredRole }) {
  const token = localStorage.getItem('token');
  
  if (!token) return <Navigate to='/login' replace />;
  
  try {
    const decoded = jwtDecode(token);
    
    // Verifica a expiração do token
    if (decoded.exp * 1000 < Date.now()) {
      localStorage.removeItem('token');
      return <Navigate to='/login' replace />;
    }

    if (requiredRole && decoded.role !== requiredRole) {
      // Se não tiver o papel requerido, envia para a home
      return <Navigate to='/' replace />;
    }
    
    return children;
    
  } catch (e) {
    // Erro ao decodificar (Token inválido ou corrompido)
    localStorage.removeItem('token');
    return <Navigate to='/login' replace />;
  }
}