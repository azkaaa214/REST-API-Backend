// server.js
// File utama yang menjadi entry point aplikasi Express.js.
// Bertugas mengkonfigurasi middleware, mendaftarkan routes,
// menangani 404, global error handler, dan menjalankan server.

require('dotenv').config();
const express = require('express');
const path = require('path');
const produkRoutes = require('./routes/produkRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// ─── Middleware ───────────────────────────────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// Melayani file statis dari folder public/ (HTML, CSS, JS frontend)
app.use(express.static(path.join(__dirname, 'public')));

// ─── API Routes ───────────────────────────────────────────────────────────────
// Semua request ke /api/products akan ditangani oleh produkRoutes
app.use('/api/products', produkRoutes);

// ─── 404 Handler ─────────────────────────────────────────────────────────────
// Menangkap semua request ke route yang tidak terdaftar
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route '${req.method} ${req.originalUrl}' tidak ditemukan`,
  });
});

// ─── Global Error Handler ─────────────────────────────────────────────────────
// Menangkap error yang tidak tertangani di middleware/controller
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error('[UNHANDLED ERROR]', err.stack);
  res.status(500).json({
    success: false,
    message: 'Terjadi kesalahan internal pada server',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined,
  });
});

// ─── Start Server ─────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log('============================================');
  console.log(`  REST API Produk berjalan di port ${PORT}`);
  console.log(`  URL: http://localhost:${PORT}`);
  console.log('============================================');
});
