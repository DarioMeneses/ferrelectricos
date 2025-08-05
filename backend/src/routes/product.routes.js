const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const auth = require('../middlewares/auth');

// Obtener inventario
router.get('/', auth, async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

// Registrar o actualizar producto
router.post('/', auth, async (req, res) => {
  const { nombre, cantidad, precio } = req.body;
  const existing = await Product.findOne({ nombre });

  if (existing) {
    existing.cantidad += cantidad;
    existing.precio = precio;
    await existing.save();
    res.json({ msg: 'Producto actualizado' });
  } else {
    const nuevo = new Product({ nombre, cantidad, precio });
    await nuevo.save();
    res.status(201).json({ msg: 'Producto registrado' });
  }
});

module.exports = router;
