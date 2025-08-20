const mongoose = require('mongoose');

const usuarioSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  rol: { type: String, enum: ['admin', 'usuario'], default: 'usuario' }
}, { collection: 'usuarios' });

let Usuario;
try {
  Usuario = mongoose.model('usuarios');
} catch (e) {
  Usuario = mongoose.model('usuarios', usuarioSchema);
}

module.exports = { Usuario };
