-- ============================================================
-- Script SQL: 3 Tabel (produk, kategori, supplier)
-- Relasi: produk.kategori merujuk nama dari tabel kategori
-- ============================================================

CREATE DATABASE IF NOT EXISTS db_produk
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE db_produk;

-- ─── 1. TABEL KATEGORI ────────────────────────────────────────
-- Menyimpan daftar kategori produk yang tersedia
CREATE TABLE IF NOT EXISTS kategori (
  id            INT          NOT NULL AUTO_INCREMENT,
  nama_kategori VARCHAR(100) NOT NULL,
  deskripsi     TEXT,
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ─── 2. TABEL SUPPLIER ────────────────────────────────────────
-- Menyimpan data supplier/pemasok produk
CREATE TABLE IF NOT EXISTS supplier (
  id            INT          NOT NULL AUTO_INCREMENT,
  nama_supplier VARCHAR(255) NOT NULL,
  email         VARCHAR(150),
  telepon       VARCHAR(20),
  alamat        TEXT,
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ─── 3. TABEL PRODUK ──────────────────────────────────────────
-- Menyimpan data produk utama
CREATE TABLE IF NOT EXISTS produk (
  id       INT          NOT NULL AUTO_INCREMENT,
  nama     VARCHAR(255) NOT NULL,
  harga    INT          NOT NULL,
  stok     INT          NOT NULL DEFAULT 0,
  kategori VARCHAR(100) NOT NULL,
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ─── DATA AWAL: KATEGORI ──────────────────────────────────────
INSERT INTO kategori (nama_kategori, deskripsi) VALUES
  ('Elektronik', 'Perangkat elektronik dan gadget'),
  ('Aksesori',   'Aksesori komputer dan gadget'),
  ('Komponen',   'Komponen hardware komputer'),
  ('Fashion',    'Tas, pakaian, dan aksesori fashion');

-- ─── DATA AWAL: SUPPLIER ──────────────────────────────────────
INSERT INTO supplier (nama_supplier, email, telepon, alamat) VALUES
  ('PT Asus Indonesia',      'sales@asus.co.id',      '021-55123456', 'Jl. Jend. Sudirman No.1, Jakarta'),
  ('CV Logitech Distributor','info@logitech-dist.id', '022-87654321', 'Jl. Asia Afrika No.10, Bandung'),
  ('PT Samsung Electronics', 'partner@samsung.co.id', '021-77889900', 'Jl. MH Thamrin No.28, Jakarta');

-- ─── DATA AWAL: PRODUK ────────────────────────────────────────
INSERT INTO produk (nama, harga, stok, kategori) VALUES
  ('Laptop ASUS VivoBook',     8500000, 15, 'Elektronik'),
  ('Mouse Wireless Logitech',   250000, 50, 'Aksesori'),
  ('Keyboard Mechanical',       650000, 30, 'Aksesori'),
  ('Monitor 24 inch FHD',     2400000, 10, 'Elektronik'),
  ('SSD Samsung 1TB',         1200000, 25, 'Komponen'),
  ('Tas Ransel Laptop',         350000, 40, 'Fashion');
