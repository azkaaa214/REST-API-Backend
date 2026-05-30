// models/produkModel.js
// Model berisi semua query SQL yang berkaitan dengan tabel produk.
// Setiap fungsi merepresentasikan satu operasi database (CRUD).

const db = require('../config/database');

// ─── GET ALL ──────────────────────────────────────────────────────────────────
// Mengambil seluruh baris dari tabel produk, diurutkan berdasarkan id
const getAllProduk = async () => {
  const [rows] = await db.query(
    'SELECT * FROM produk ORDER BY id ASC'
  );
  return rows;
};

// ─── GET BY ID ────────────────────────────────────────────────────────────────
// Mengambil satu produk berdasarkan id (digunakan untuk validasi keberadaan data)
const getProdukById = async (id) => {
  const [rows] = await db.query(
    'SELECT * FROM produk WHERE id = ?',
    [id]
  );
  return rows[0]; // undefined jika tidak ditemukan
};

// ─── CREATE ───────────────────────────────────────────────────────────────────
// Menyisipkan produk baru ke tabel dan mengembalikan data lengkapnya
const createProduk = async ({ nama, harga, stok, kategori }) => {
  const [result] = await db.query(
    'INSERT INTO produk (nama, harga, stok, kategori) VALUES (?, ?, ?, ?)',
    [nama, harga, stok, kategori]
  );
  // Ambil data yang baru saja dibuat agar response lengkap
  return getProdukById(result.insertId);
};

// ─── UPDATE ───────────────────────────────────────────────────────────────────
// Hanya mengupdate kolom harga dan stok (sesuai spesifikasi tugas)
const updateProduk = async (id, { harga, stok }) => {
  await db.query(
    'UPDATE produk SET harga = ?, stok = ? WHERE id = ?',
    [harga, stok, id]
  );
  // Kembalikan data terbaru setelah update
  return getProdukById(id);
};

// ─── DELETE ───────────────────────────────────────────────────────────────────
// Menghapus baris produk berdasarkan id
const deleteProduk = async (id) => {
  const [result] = await db.query(
    'DELETE FROM produk WHERE id = ?',
    [id]
  );
  return result.affectedRows; // 1 jika berhasil, 0 jika tidak ditemukan
};

module.exports = {
  getAllProduk,
  getProdukById,
  createProduk,
  updateProduk,
  deleteProduk,
};
