const mongoose = require('mongoose');

const pedidoSchema = new mongoose.Schema({
  usuarioId: { type: String, required: true },
  productos: [{ productoId: String, cantidad: Number }],
  estado: { type: String, default: 'pendiente' },
  fecha: { type: Date, default: Date.now },
});

const Pedido = mongoose.models.pedidos || mongoose.model('pedidos', pedidoSchema);

module.exports = { Pedido };
