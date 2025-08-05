const express = require('express');
const router = express.Router();
const Sale = require('../models/Sale');
const auth = require('../middlewares/auth');

// Registrar venta
router.post('/', auth, async (req, res) => {
  const { productos } = req.body;
  const nuevaVenta = new Sale({
    vendedor: req.user.userId,
    productos,
  });
  await nuevaVenta.save();
  res.status(201).json({ msg: 'Venta registrada' });
});

// Consultar ventas
router.get('/', auth, async (req, res) => {
  const ventas = await Sale.find({ vendedor: req.user.userId });
  res.json(ventas);
});

module.exports = router;
