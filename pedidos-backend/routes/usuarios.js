
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { Usuario } = require('../models/Usuario');

const router = express.Router();
const JWT_SECRET = 'secreto_super_seguro'; // Cambia esto en producción

// Registro
router.post('/register', async (req, res) => {
  const { username, password, rol } = req.body;
  try {
    console.log('Intentando registrar usuario:', username, rol);
    const existe = await Usuario.findOne({ username });
    if (existe) {
      console.log('Usuario ya existe');
      return res.status(400).json({ error: 'Usuario ya existe' });
    }
    const hash = await bcrypt.hash(password, 10);
    const usuario = new Usuario({ username, password: hash, rol: rol || 'usuario' });
    await usuario.save();
    console.log('Usuario registrado correctamente');
    res.json({ message: 'Usuario registrado' });
  } catch (err) {
    console.error('Error al registrar usuario:', err);
    res.status(500).json({ error: 'Error al registrar usuario', detalle: err.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  try {
    const usuario = await Usuario.findOne({ username });
    if (!usuario) return res.status(400).json({ error: 'Usuario o contraseña incorrectos' });
    const ok = await bcrypt.compare(password, usuario.password);
    if (!ok) return res.status(400).json({ error: 'Usuario o contraseña incorrectos' });
    const token = jwt.sign({ id: usuario._id, rol: usuario.rol, username: usuario.username }, JWT_SECRET, { expiresIn: '1d' });
    res.json({ token, rol: usuario.rol, username: usuario.username });
  } catch (err) {
    res.status(500).json({ error: 'Error al iniciar sesión' });
  }
});

// Obtener perfil
router.get('/me', async (req, res) => {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ error: 'No autorizado' });
  try {
    const token = auth.split(' ')[1];
    const data = jwt.verify(token, JWT_SECRET);
    res.json(data);
  } catch (err) {
    res.status(401).json({ error: 'Token inválido' });
  }
});

// Obtener usuario por ID (para mostrar el nombre en pedidos)
const idRouter = express.Router();
idRouter.get('/:id', async (req, res) => {
  try {
    const usuario = await Usuario.findById(req.params.id);
    if (!usuario) return res.status(404).json({ error: 'Usuario no encontrado' });
    res.json({ username: usuario.username });
  } catch (err) {
    res.status(500).json({ error: 'Error al buscar usuario' });
  }
});

module.exports = router;
module.exports.idRouter = idRouter;
