// config/database.js
// Konfigurasi koneksi ke database MySQL menggunakan mysql2
// Menggunakan connection pool agar efisien dan tidak membuat koneksi baru setiap request

const mysql = require('mysql2');
require('dotenv').config();

// Membuat pool koneksi database
const pool = mysql.createPool({
  host    : process.env.DB_HOST     || 'localhost',
  port    : process.env.DB_PORT     || 3306,
  user    : process.env.DB_USER     || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME     || 'db_produk',
  waitForConnections: true,
  connectionLimit   : 10,  // Maks 10 koneksi paralel
  queueLimit        : 0,
});

// Mengekspor pool dalam bentuk Promise agar bisa menggunakan async/await
const db = pool.promise();

module.exports = db;
