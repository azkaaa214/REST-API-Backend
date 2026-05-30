// controllers/produkController.js
// Controller berisi logika bisnis untuk setiap endpoint produk.
// Menerima request, memvalidasi input, memanggil model, lalu mengirim response.

const produkModel = require('../models/produkModel');

// ─── Helper: Format Response ──────────────────────────────────────────────────
// Membuat struktur response yang konsisten untuk seluruh endpoint
const sendResponse = (res, statusCode, success, message, data = null) => {
  const payload = { success, message };
  if (data !== null) payload.data = data;
  return res.status(statusCode).json(payload);
};

// ─── GET /api/products ────────────────────────────────────────────────────────
// Menampilkan seluruh produk
const getAllProduk = async (req, res) => {
  try {
    const produk = await produkModel.getAllProduk();
    return sendResponse(res, 200, true, 'Data produk berhasil diambil', produk);
  } catch (error) {
    console.error('[GET ALL]', error.message);
    return sendResponse(res, 500, false, 'Terjadi kesalahan pada server');
  }
};

// ─── POST /api/products ───────────────────────────────────────────────────────
// Menambahkan produk baru
const createProduk = async (req, res) => {
  try {
    const { nama, harga, stok, kategori } = req.body;

    // ── Validasi input ─────────────────────────────────────────────────────────
    const errors = [];

    if (!nama || typeof nama !== 'string' || nama.trim() === '') {
      errors.push('Field "nama" wajib diisi dan harus berupa teks.');
    }
    if (harga === undefined || harga === null || harga === '') {
      errors.push('Field "harga" wajib diisi.');
    } else if (!Number.isInteger(Number(harga)) || Number(harga) < 0) {
      errors.push('Field "harga" harus berupa bilangan bulat non-negatif.');
    }
    if (stok === undefined || stok === null || stok === '') {
      errors.push('Field "stok" wajib diisi.');
    } else if (!Number.isInteger(Number(stok)) || Number(stok) < 0) {
      errors.push('Field "stok" harus berupa bilangan bulat non-negatif.');
    }
    if (!kategori || typeof kategori !== 'string' || kategori.trim() === '') {
      errors.push('Field "kategori" wajib diisi dan harus berupa teks.');
    }

    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Validasi input gagal',
        errors,
      });
    }
    // ──────────────────────────────────────────────────────────────────────────

    const produkBaru = await produkModel.createProduk({
      nama: nama.trim(),
      harga: parseInt(harga),
      stok: parseInt(stok),
      kategori: kategori.trim(),
    });

    return sendResponse(res, 201, true, 'Produk berhasil ditambahkan', produkBaru);
  } catch (error) {
    console.error('[CREATE]', error.message);
    return sendResponse(res, 500, false, 'Terjadi kesalahan pada server');
  }
};

// ─── PUT /api/products/:id ────────────────────────────────────────────────────
// Mengupdate harga dan stok produk berdasarkan ID
const updateProduk = async (req, res) => {
  try {
    const { id } = req.params;

    // Pastikan id valid (integer positif)
    if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
      return sendResponse(res, 400, false, 'ID produk tidak valid');
    }

    // Cek apakah produk dengan id tersebut ada
    const produkLama = await produkModel.getProdukById(id);
    if (!produkLama) {
      return sendResponse(res, 404, false, `Produk dengan ID ${id} tidak ditemukan`);
    }

    const { harga, stok } = req.body;

    // ── Validasi input ─────────────────────────────────────────────────────────
    const errors = [];

    if (harga === undefined || harga === null || harga === '') {
      errors.push('Field "harga" wajib diisi.');
    } else if (!Number.isInteger(Number(harga)) || Number(harga) < 0) {
      errors.push('Field "harga" harus berupa bilangan bulat non-negatif.');
    }
    if (stok === undefined || stok === null || stok === '') {
      errors.push('Field "stok" wajib diisi.');
    } else if (!Number.isInteger(Number(stok)) || Number(stok) < 0) {
      errors.push('Field "stok" harus berupa bilangan bulat non-negatif.');
    }

    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Validasi input gagal',
        errors,
      });
    }
    // ──────────────────────────────────────────────────────────────────────────

    const produkUpdate = await produkModel.updateProduk(id, {
      harga: parseInt(harga),
      stok: parseInt(stok),
    });

    return sendResponse(res, 200, true, 'Produk berhasil diupdate', produkUpdate);
  } catch (error) {
    console.error('[UPDATE]', error.message);
    return sendResponse(res, 500, false, 'Terjadi kesalahan pada server');
  }
};

// ─── DELETE /api/products/:id ─────────────────────────────────────────────────
// Menghapus produk berdasarkan ID
const deleteProduk = async (req, res) => {
  try {
    const { id } = req.params;

    // Pastikan id valid (integer positif)
    if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
      return sendResponse(res, 400, false, 'ID produk tidak valid');
    }

    // Cek apakah produk ada sebelum dihapus
    const produk = await produkModel.getProdukById(id);
    if (!produk) {
      return sendResponse(res, 404, false, `Produk dengan ID ${id} tidak ditemukan`);
    }

    await produkModel.deleteProduk(id);

    return sendResponse(res, 200, true, `Produk dengan ID ${id} berhasil dihapus`);
  } catch (error) {
    console.error('[DELETE]', error.message);
    return sendResponse(res, 500, false, 'Terjadi kesalahan pada server');
  }
};

module.exports = {
  getAllProduk,
  createProduk,
  updateProduk,
  deleteProduk,
};
