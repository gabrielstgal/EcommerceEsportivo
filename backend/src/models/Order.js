const mongoose = require('mongoose');

const OrderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  
  items: [{
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    name: { type: String, required: true },
    price: { type: Number, required: true },
    qty: { type: Number, required: true },
  }],

  address: {
    street: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    zipCode: { type: String, required: true },
    complement: { type: String },
  },

  totalAmount: { type: Number, required: true },
  status: { type: String, enum: ['Pendente', 'Processando', 'Enviado', 'Entregue', 'Cancelado'], default: 'Pendente' },

}, { timestamps: true });

module.exports = mongoose.model('Order', OrderSchema);