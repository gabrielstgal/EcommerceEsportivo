const Order = require('../models/Order');
const Product = require('../models/Product');
const mongoose = require('mongoose');


exports.createOrder = async (req, res) => {
 

  try {
    const { items, address, totalAmount } = req.body;
    const userId = req.user.id;

    if (!items || items.length === 0) {
      throw new Error('O pedido não pode estar vazio.');
    }

    const itemIds = items.map(item => item._id);
    

    const productsInStock = await Product.find({ _id: { $in: itemIds } }); 

    const updates = [];
    const orderItems = [];

    for (const item of items) {
      const product = productsInStock.find(p => p._id.toString() === item._id);

      if (!product || product.stock < item.qty) {
        throw new Error(`Estoque insuficiente para ${item.name || item._id}`);
      }

     
      orderItems.push({
        product: item._id,
        name: item.name,
        price: item.price,
        qty: item.qty,
      });

  
      updates.push({
        updateOne: {
          filter: { _id: item._id },
          update: { $inc: { stock: -item.qty } } 
        }
      });
    }


    const newOrder = new Order({
      user: userId,
      items: orderItems,
      address: address,
      totalAmount: totalAmount,
      status: 'Pendente',
    });


    await newOrder.save();

    await Product.bulkWrite(updates); 

    const paymentCode = `PIX-${newOrder._id.toString().substring(0, 10)}`;

    res.status(201).json({ message: 'Pedido criado com sucesso!', order: newOrder, paymentCode });

  } catch (error) {

    console.error('Erro na criação do pedido:', error.message);
    res.status(500).json({ message: 'Erro ao finalizar o pedido: ' + error.message });
  }
};


exports.getOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id })
      .sort({ createdAt: -1 }) 
      .populate('items.product', 'name image'); 
      
    res.json(orders);
  } catch (error) {
    console.error('Erro ao buscar pedidos:', error.message);
    res.status(500).json({ message: 'Erro ao buscar histórico de pedidos' });
  }
};