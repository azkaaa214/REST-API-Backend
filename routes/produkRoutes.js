// routes/produkRoutes.js
// Mendefinisikan semua route/endpoint untuk resource produk.
// Setiap route dihubungkan ke fungsi handler yang sesuai di controller.

const express    = require('express');
const router     = express.Router();
const controller = require('../controllers/produkController');

// GET    /api/products       → Tampilkan semua produk
router.get('/', controller.getAllProduk);

// POST   /api/products       → Tambah produk baru
router.post('/', controller.createProduk);

// PUT    /api/products/:id   → Update harga & stok produk
router.put('/:id', controller.updateProduk);

// DELETE /api/products/:id   → Hapus produk
router.delete('/:id', controller.deleteProduk);

module.exports = router;
