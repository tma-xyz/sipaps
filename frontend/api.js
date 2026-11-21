// Deteksi otomatis URL API backend:
// - Saat Live Server (port 5500, 5501, 127.0.0.1, atau buka file langsung), arahkan ke server backend lokal: http://localhost:3000
// - Saat di Vercel / domain produksi, gunakan relative path: '' (sehingga menjadi /api/...)
const API_BASE = (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') && window.location.port !== '3000' && window.location.port !== ''
  ? 'http://localhost:3000'
  : (window.location.protocol === 'file:' ? 'http://localhost:3000' : '');

const API_STATS = API_BASE + '/api/stats';
const API_ALAT = API_BASE + '/api/alat';
const API_PEMINJAMAN = API_BASE + '/api/peminjaman';
const API_KATEGORI_ALAT = API_BASE + '/api/kategori_alat';
