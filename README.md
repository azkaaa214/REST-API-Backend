# REST API CRUD Produk

REST API sederhana menggunakan **Express.js** dan **MySQL** untuk manajemen data produk.

## Struktur Folder

```
backend_tugas/
├── config/
│   └── database.js          # Koneksi MySQL (connection pool)
├── controllers/
│   └── produkController.js  # Logika bisnis & validasi
├── models/
│   └── produkModel.js       # Query SQL CRUD
├── routes/
│   └── produkRoutes.js      # Definisi endpoint
├── .env                     # Konfigurasi environment
├── database.sql             # Script buat database & tabel
├── server.js                # Entry point aplikasi
└── package.json
```

## Prasyarat

- Node.js v16+
- XAMPP (MySQL aktif)

## Instalasi & Menjalankan

```bash
# 1. Install dependensi
npm install

# 2. Jalankan script SQL di phpMyAdmin
#    Import / salin isi file database.sql → jalankan

# 3. Sesuaikan .env jika perlu (default sudah untuk XAMPP)

# 4. Jalankan server
npm run dev        # development (auto-restart)
npm start          # production
```

Server berjalan di: **http://localhost:3000**

## Endpoint API

| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| GET | `/api/products` | Ambil semua produk |
| POST | `/api/products` | Tambah produk baru |
| PUT | `/api/products/:id` | Update harga & stok |
| DELETE | `/api/products/:id` | Hapus produk |

## Contoh Request Body

**POST /api/products**
```json
{
  "nama"    : "Laptop ASUS",
  "harga"   : 8500000,
  "stok"    : 10,
  "kategori": "Elektronik"
}
```

**PUT /api/products/:id**
```json
{
  "harga": 8000000,
  "stok" : 8
}
```
