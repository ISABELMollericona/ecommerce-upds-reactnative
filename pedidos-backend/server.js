const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const jwt = require('jsonwebtoken');

const app = express();
app.use(cors());
app.use(express.json());
// Middleware de autenticación y rol
const JWT_SECRET = 'secreto_super_seguro';
function requireAuth(req, res, next) {
    const auth = req.headers.authorization;
    if (!auth) return res.status(401).json({ error: 'No autorizado' });
    try {
        const token = auth.split(' ')[1];
        req.user = jwt.verify(token, JWT_SECRET);
        next();
    } catch (err) {
        return res.status(401).json({ error: 'Token inválido' });
    }
}
function requireAdmin(req, res, next) {
    if (req.user && req.user.rol === 'admin') return next();
    return res.status(403).json({ error: 'Solo admin' });
}

// Conexión Mongo Atlas
mongoose.connect("mongodb+srv://mollericona:12345@pedidosapp.kd4xwew.mongodb.net/?retryWrites=true&w=majority&appName=pedidosApp", {
     dbName: 'pedidosapp', // nombre exacto de tu base de datos
})
.then(() => console.log('Conectado a MongoDB Atlas'))
.catch(err => console.error(err));

// Schemas
const Producto = mongoose.model("productos", new mongoose.Schema({
    nombre: String,
    descripcion: String,
    precio: Number,
    stock: Number
}));
const Pedido = mongoose.model("pedidos", new mongoose.Schema({
    usuarioId: String,
    productos: [{ productoId: String, cantidad: Number }],
    estado: { type: String, default: "pendiente" },
    fecha: { type: Date, default: Date.now }
}));

// Rutas públicas
app.get("/productos", async (req, res) => {
    const productos = await Producto.find();
    res.json(productos);
});
app.post("/pedido", requireAuth, async (req, res) => {
    const pedido = new Pedido({ ...req.body, usuarioId: req.user.id });
    await pedido.save();
    res.json(pedido);
});
app.get("/pedidos/:usuarioId", requireAuth, async (req, res) => {
    if (req.user.rol !== 'admin' && req.user.id !== req.params.usuarioId) {
        return res.status(403).json({ error: 'No autorizado' });
    }
    const pedidos = await Pedido.find({ usuarioId: req.params.usuarioId });
    res.json(pedidos);
});

// CRUD de productos solo para admin
app.post('/productos', requireAuth, requireAdmin, async (req, res) => {
    const prod = new Producto(req.body);
    await prod.save();
    res.json(prod);
});
app.put('/productos/:id', requireAuth, requireAdmin, async (req, res) => {
    const prod = await Producto.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(prod);
});
app.delete('/productos/:id', requireAuth, requireAdmin, async (req, res) => {
    await Producto.findByIdAndDelete(req.params.id);
    res.json({ message: 'Producto eliminado' });
});

// CRUD de pedidos solo para admin
app.get('/pedidos', requireAuth, requireAdmin, async (req, res) => {
    const pedidos = await Pedido.find();
    res.json(pedidos);
});
app.put('/pedidos/:id', requireAuth, requireAdmin, async (req, res) => {
    const pedido = await Pedido.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(pedido);
});
app.delete('/pedidos/:id', requireAuth, requireAdmin, async (req, res) => {
    await Pedido.findByIdAndDelete(req.params.id);
    res.json({ message: 'Pedido eliminado' });
});

// Rutas de usuarios (registro, login, perfil)
const usuariosRoutes = require('./routes/usuarios');
app.use('/usuarios', usuariosRoutes);
// Exponer la ruta /usuarios/:id para obtener el username
const { idRouter } = require('./routes/usuarios');
app.use('/usuarios', idRouter);

const pedidosRoutes = require('./routes/pedidos');
app.use('/pedidos', pedidosRoutes);

app.listen(4000, () => console.log("Servidor corriendo en http://localhost:4000"));
