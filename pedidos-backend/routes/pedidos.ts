
import { Router } from 'express';
import { Pedido } from '../models/Pedido';

const router = Router();

// Crear pedido
router.post('/', async (req, res) => {
  try {
    const nuevoPedido = new Pedido(req.body);
    await nuevoPedido.save();
    res.json(nuevoPedido);
  } catch (err) {
    res.status(500).json({ error: 'Error al crear pedido' });
  }
});

// Listar pedidos
router.get('/', async (req, res) => {
  try {
    const pedidos = await Pedido.find();
    res.json(pedidos);
  } catch (err) {
    res.status(500).json({ error: 'Error al listar pedidos' });
  }
});

export default router;
