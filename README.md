# E-commerce Esportivo (Projeto Acadêmico)

Estrutura:

## Como rodar

### Backend
1. Copie `.env.example` para `backend/.env` e ajuste MONGO_URI e JWT_SECRET.
2. No terminal:
```
# Ecommerce Loja

Este é um projeto completo de e-commerce desenvolvido com Node.js (Express) no backend e React no frontend. O objetivo é fornecer uma loja virtual funcional, com autenticação de usuários, gerenciamento de produtos, pedidos e painel administrativo.

## Funcionalidades

### Backend
- API RESTful com Node.js e Express
- Autenticação de usuários (JWT)
- Cadastro, login e gerenciamento de usuários
- CRUD de produtos
- Gerenciamento de pedidos
- Proteção de rotas para administradores
- Integração com banco de dados (MongoDB)

### Frontend
- Interface moderna com React
- Cadastro e login de usuários
- Listagem e visualização de produtos
- Carrinho de compras
- Checkout de pedidos
- Visualização de pedidos do usuário
- Painel administrativo para gestão de produtos e pedidos

## Estrutura do Projeto

```
backend/
  src/
	 controllers/
	 middleware/
	 models/
	 routes/
	 config/
frontend/
  src/
	 components/
	 pages/
	 api.js
	 App.jsx
	 ...
```

## Como executar o projeto

### Pré-requisitos
- Node.js instalado
- MongoDB em execução

### Instalação

1. Clone o repositório:
	```bash
	git clone https://github.com/seu-usuario/ecommerceLoja.git
	```
2. Instale as dependências do backend:
	```bash
	cd backend
	npm install
	```
3. Instale as dependências do frontend:
	```bash
	cd ../frontend
	npm install
	```

### Configuração
- Configure as variáveis de ambiente do backend em `backend/.env` (exemplo: URI do MongoDB, JWT_SECRET).

### Execução

1. Inicie o backend:
	```bash
	cd backend
	npm start
	```
2. Inicie o frontend:
	```bash
	cd ../frontend
	npm start
	```
3. Acesse o frontend em `http://localhost:3000`.

## Tecnologias Utilizadas
- Node.js
- Express
- MongoDB
- Mongoose
- React
- JWT



## Licença

