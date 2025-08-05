const mongoose = require('mongoose');
const saleSchema = new mongoose.Schema({
  vendedor: String,
  productos: [{ nombre: String, cantidad: Number, precio: Number }],
  fecha: { type: Date, default: Date.now },
});
module.exports = mongoose.model('Sale', saleSchema);
