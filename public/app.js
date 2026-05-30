// public/app.js — Frontend logic untuk Dashboard Produk

const API = '/api/products';
let allProduk = [];
let deleteTargetId = null;

// ─── UTILS ────────────────────────────────────────────────────────────────────
const rupiah = (n) =>
  'Rp ' + Number(n).toLocaleString('id-ID');

const showToast = (msg, type = 'success') => {
  const t = document.getElementById('toast');
  t.textContent = (type === 'success' ? '✅ ' : type === 'error' ? '❌ ' : 'ℹ️ ') + msg;
  t.className = `toast ${type} show`;
  setTimeout(() => { t.className = 'toast'; }, 3000);
};

const openModal  = (id) => document.getElementById(id).classList.add('active');
const closeModal = (id) => document.getElementById(id).classList.remove('active');

// Close modal when clicking overlay
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.classList.remove('active');
  });
});

// ─── STATS ────────────────────────────────────────────────────────────────────
const updateStats = (data) => {
  document.getElementById('statTotal').textContent = data.length;
  const totalStok = data.reduce((s, p) => s + p.stok, 0);
  const avgHarga  = data.length ? Math.round(data.reduce((s, p) => s + p.harga, 0) / data.length) : 0;
  const kategoriSet = new Set(data.map(p => p.kategori));
  document.getElementById('statStok').textContent = totalStok;
  document.getElementById('statHarga').textContent = rupiah(avgHarga);
  document.getElementById('statKategori').textContent = kategoriSet.size;
};

// ─── FILTER KATEGORI DROPDOWN ─────────────────────────────────────────────────
const updateKategoriFilter = (data) => {
  const sel = document.getElementById('filterKategori');
  const current = sel.value;
  const set = new Set(data.map(p => p.kategori));
  sel.innerHTML = '<option value="">Semua Kategori</option>';
  set.forEach(k => {
    const o = document.createElement('option');
    o.value = k; o.textContent = k;
    if (k === current) o.selected = true;
    sel.appendChild(o);
  });
};

// ─── RENDER TABLE ─────────────────────────────────────────────────────────────
const renderTable = (data) => {
  const tbody  = document.getElementById('tbodyProduk');
  const empty  = document.getElementById('emptyState');
  const tbl    = document.getElementById('tblProduk');

  if (!data.length) {
    tbody.innerHTML = '';
    tbl.style.display   = 'none';
    empty.style.display = 'block';
    return;
  }

  tbl.style.display   = '';
  empty.style.display = 'none';

  tbody.innerHTML = data.map(p => `
    <tr>
      <td><span style="color:var(--text-3);font-size:12px">#</span>${p.id}</td>
      <td><strong>${escHtml(p.nama)}</strong></td>
      <td style="font-weight:600;color:var(--success)">${rupiah(p.harga)}</td>
      <td>
        <span class="${p.stok <= 5 ? 'stok-low' : 'stok-ok'}">
          ${p.stok <= 5 ? '⚠️ ' : ''}${p.stok}
        </span>
      </td>
      <td><span class="badge-kategori">${escHtml(p.kategori)}</span></td>
      <td>
        <button class="btn-tbl btn-edit"   onclick="openEdit(${p.id})">✏️ Edit</button>
        <button class="btn-tbl btn-delete" onclick="openDelete(${p.id}, '${escHtml(p.nama)}')">🗑️ Hapus</button>
      </td>
    </tr>
  `).join('');
};

const escHtml = (s) => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

// ─── FILTER & SEARCH ──────────────────────────────────────────────────────────
const applyFilter = () => {
  const q   = document.getElementById('searchInput').value.toLowerCase();
  const kat = document.getElementById('filterKategori').value;
  const filtered = allProduk.filter(p =>
    (!q   || p.nama.toLowerCase().includes(q) || p.kategori.toLowerCase().includes(q)) &&
    (!kat || p.kategori === kat)
  );
  renderTable(filtered);
};

document.getElementById('searchInput').addEventListener('input', applyFilter);
document.getElementById('filterKategori').addEventListener('change', applyFilter);

// ─── FETCH ALL ────────────────────────────────────────────────────────────────
const fetchProduk = async () => {
  try {
    const res  = await fetch(API);
    const json = await res.json();
    allProduk  = json.data || [];
    updateStats(allProduk);
    updateKategoriFilter(allProduk);
    applyFilter();
  } catch (err) {
    document.getElementById('tbodyProduk').innerHTML =
      '<tr><td colspan="6" class="loading-row" style="color:var(--danger)">⚠️ Gagal memuat data — pastikan server & database aktif</td></tr>';
  }
};

// ─── ADD PRODUK ───────────────────────────────────────────────────────────────
document.getElementById('btnOpenAdd').addEventListener('click', () => {
  document.getElementById('formAdd').reset();
  document.getElementById('addError').style.display = 'none';
  openModal('modalAdd');
});

document.getElementById('formAdd').addEventListener('submit', async (e) => {
  e.preventDefault();
  const errEl = document.getElementById('addError');
  errEl.style.display = 'none';

  const body = {
    nama    : document.getElementById('addNama').value.trim(),
    harga   : document.getElementById('addHarga').value,
    stok    : document.getElementById('addStok').value,
    kategori: document.getElementById('addKategori').value.trim(),
  };

  try {
    const res  = await fetch(API, { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(body) });
    const json = await res.json();
    if (!res.ok) {
      errEl.textContent = json.errors ? json.errors.join('\n') : json.message;
      errEl.style.display = 'block';
      return;
    }
    closeModal('modalAdd');
    showToast(`Produk "${body.nama}" berhasil ditambahkan!`);
    fetchProduk();
  } catch { showToast('Gagal terhubung ke server', 'error'); }
});

// ─── EDIT PRODUK ──────────────────────────────────────────────────────────────
const openEdit = (id) => {
  const p = allProduk.find(x => x.id === id);
  if (!p) return;
  document.getElementById('editId').value    = p.id;
  document.getElementById('editHarga').value = p.harga;
  document.getElementById('editStok').value  = p.stok;
  document.getElementById('editNamaInfo').textContent = `📦 Mengedit: ${p.nama} — Kategori: ${p.kategori}`;
  document.getElementById('editError').style.display = 'none';
  openModal('modalEdit');
};

document.getElementById('formEdit').addEventListener('submit', async (e) => {
  e.preventDefault();
  const errEl = document.getElementById('editError');
  errEl.style.display = 'none';

  const id   = document.getElementById('editId').value;
  const body = {
    harga: document.getElementById('editHarga').value,
    stok : document.getElementById('editStok').value,
  };

  try {
    const res  = await fetch(`${API}/${id}`, { method: 'PUT', headers: {'Content-Type':'application/json'}, body: JSON.stringify(body) });
    const json = await res.json();
    if (!res.ok) {
      errEl.textContent = json.errors ? json.errors.join('\n') : json.message;
      errEl.style.display = 'block';
      return;
    }
    closeModal('modalEdit');
    showToast('Produk berhasil diupdate!');
    fetchProduk();
  } catch { showToast('Gagal terhubung ke server', 'error'); }
});

// ─── DELETE PRODUK ────────────────────────────────────────────────────────────
const openDelete = (id, nama) => {
  deleteTargetId = id;
  document.getElementById('deleteMsg').textContent =
    `Apakah Anda yakin ingin menghapus produk "${nama}"?`;
  openModal('modalDelete');
};

document.getElementById('btnConfirmDelete').addEventListener('click', async () => {
  if (!deleteTargetId) return;
  try {
    const res  = await fetch(`${API}/${deleteTargetId}`, { method: 'DELETE' });
    const json = await res.json();
    if (!res.ok) { showToast(json.message, 'error'); return; }
    closeModal('modalDelete');
    showToast('Produk berhasil dihapus!', 'info');
    deleteTargetId = null;
    fetchProduk();
  } catch { showToast('Gagal terhubung ke server', 'error'); }
});

// ─── INIT ─────────────────────────────────────────────────────────────────────
fetchProduk();
