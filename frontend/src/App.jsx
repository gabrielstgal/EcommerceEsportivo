import React, { useState } from 'react'; 
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Componentes
import Navbar from './components/Navbar';
import Footer from './components/Footer'; 
import ProtectedRoute from './components/ProtectedRoute'; 

// Páginas
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Checkout from './pages/Checkout';
import AdminDashboard from './pages/AdminDashboard'; 
import ProductPage from './pages/ProductPage'; 
import ProductForm from './pages/ProductForm'; 
import MyOrders from './pages/MyOrders'; 

function App() {

  const [searchQuery, setSearchQuery] = useState(''); 
  
  const [genderFilter, setGenderFilter] = useState('Todos'); 
  
  const handleSearch = (term) => {
      setSearchQuery(term);
  };
  
  return (
    <Router>
      {}
      <Navbar onSearch={handleSearch} /> 
      
      <Routes>
        {}
        <Route 
          path="/" 
          element={<Home 
            searchQuery={searchQuery} 
            genderFilter={genderFilter} 
            setGenderFilter={setGenderFilter} 
          />} 
        /> 
        
        {}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/checkout" element={<Checkout />} />
        
        {}
        <Route path="/product/:id" element={<ProductPage />} /> 

        {}
        <Route path="/my-orders" element={<MyOrders />} /> 

        {}
        <Route 
          path="/admin" 
          element={<ProtectedRoute requiredRole='ADMIN'><AdminDashboard /></ProtectedRoute>} 
        />
        <Route 
          path="/admin/product/new" 
          element={<ProtectedRoute requiredRole='ADMIN'><ProductForm /></ProtectedRoute>} 
        />
        <Route 
          path="/admin/product/:id" 
          element={<ProtectedRoute requiredRole='ADMIN'><ProductForm edit /></ProtectedRoute>} 
        />
      </Routes>
      
      {}
      <Footer /> 
    </Router>
  );
}

export default App;