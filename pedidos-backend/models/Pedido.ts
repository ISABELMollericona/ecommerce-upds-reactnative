import { Schema, model } from 'mongoose';


const pedidoSchema = new Schema({
  usuarioId: { type: String, required: true },
  productos: [{ productoId: String, cantidad: Number }],
  estado: { type: String, default: 'pendiente' },
  fecha: { type: Date, default: Date.now },
});

export const Pedido = model('Pedido', pedidoSchema);
