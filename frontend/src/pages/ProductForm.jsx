import React, { useState, useEffect } from 'react';
import api from '../api';
import { useNavigate, useParams } from 'react-router-dom';

export default function ProductForm({ edit }) {

  const [form, setForm] = useState({ name:'', description:'', price:0, stock:0, image:'', gender:'Unissex' }); 
  const nav = useNavigate();
  const { id } = useParams();

  useEffect(()=>{ 
    if(edit && id) {
      
      api.get(`/products/${id}`).then(r=>setForm(r.data)); 
    }
  }, [edit, id]);

  const submit = async (e) => {
    e.preventDefault();
    try {
      if (edit) {
        await api.put(`/products/${id}`, form);
        alert('Produto atualizado com sucesso!');
      } else {
        await api.post('/products', form);
        alert('Produto criado com sucesso!');
      }
      nav('/admin');
    } catch (err) { 
      alert('Erro ao salvar o produto. Verifique se todos os campos estão preenchidos.'); 
    }
  };

  return (
    <div className="form-container">
      <h2>{edit ? 'Editar Produto' : 'Novo Produto'}</h2>
      <form onSubmit={submit}>
        
        {}
        <label htmlFor="name">Nome:</label>
        <input id="name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} placeholder='Nome do Produto' required />
        
        <label htmlFor="description">Descrição:</label>
        <textarea id="description" value={form.description} onChange={e=>setForm({...form, description:e.target.value})} placeholder='Descrição detalhada' />
        
        <label htmlFor="price">Preço (R$):</label>
        <input id="price" type='number' value={form.price} onChange={e=>setForm({...form, price: Number(e.target.value)})} placeholder='Preço' required />
        
        <label htmlFor="stock">Estoque:</label>
        <input id="stock" type='number' value={form.stock} onChange={e=>setForm({...form, stock: Number(e.target.value)})} placeholder='Estoque' />
        
        <label htmlFor="image">URL da Imagem:</label>
        <input id="image" value={form.image} onChange={e=>setForm({...form, image:e.target.value})} placeholder='URL da imagem' />
        
        {}
        <label htmlFor="gender">Gênero:</label>
        <select 
            id="gender" 
            value={form.gender} 
            onChange={e => setForm({ ...form, gender: e.target.value })} 
            required
        >
            <option value="Unissex">Unissex</option>
            <option value="Masculino">Masculino</option>
            <option value="Feminino">Feminino</option>
        </select>

        {}
        <button type="submit">{edit ? 'Salvar Alterações' : 'Criar Produto'}</button>
      </form>
    </div>
  );
}