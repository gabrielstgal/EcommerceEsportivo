const Product = require('../models/Product');

exports.list = async (req, res) => {
  const query = {};
  const options = {};

 
  if (req.query.search) {

    query.name = { $regex: req.query.search, $options: 'i' }; 
    
  
    options.collation = { 
        locale: 'pt', 
        strength: 2 
    };
  }

 
  if (req.query.gender && req.query.gender !== 'Todos') {

    query.gender = { $regex: req.query.gender, $options: 'i' }; 
  }


  const products = await Product.find(query, null, options);
  res.json(products);
};

exports.get = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: 'Produto não encontrado' });
  res.json(product);
};

exports.create = async (req, res) => {
  const p = await Product.create(req.body);
  res.status(201).json(p);
};

exports.update = async (req, res) => {
  const p = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!p) return res.status(404).json({ message: 'Produto não encontrado' });
  res.json(p);
};

exports.remove = async (req, res) => {
  const p = await Product.findByIdAndDelete(req.params.id);
  if (!p) return res.status(404).json({ message: 'Produto não encontrado' });
  res.json({ message: 'Deletado' });
};