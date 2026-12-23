// Pencarian, filter, dan reset
const cari = document.querySelector('#cari');
const tombol = document.querySelectorAll('[data-filter]');
const kartu = document.querySelectorAll('.kartu');
const kosong = document.querySelector('#kosong');
let kategori = 'Semua';

function saring() {
  const kata = cari.value.trim().toLowerCase();
  let jumlah = 0;
  kartu.forEach((k) => {
    const cocok = k.textContent.toLowerCase().includes(kata) &&
      (kategori === 'Semua' || k.dataset.kategori === kategori);
    k.hidden = !cocok;
    if (cocok) jumlah++;
  });
  kosong.hidden = jumlah > 0;
}

function pilih(nama) {
  kategori = nama;
  tombol.forEach((t) => t.setAttribute('aria-pressed', t.dataset.filter === nama));
  saring();
}

cari.addEventListener('input', saring);
tombol.forEach((t) => t.addEventListener('click', () => pilih(t.dataset.filter)));
document.querySelector('#reset').addEventListener('click', () => {
  cari.value = '';
  pilih('Semua');
});

// Garis bawah menu aktif
const menu = document.querySelectorAll('nav a');
menu.forEach((a) => a.addEventListener('click', () => {
  menu.forEach((m) => m.classList.toggle('aktif', m === a));
}));

// Validasi formulir
const form = document.querySelector('#form');
const sukses = document.querySelector('#sukses');
const aturan = {
  nama: (v) => v.length >= 3 ? '' : 'Isi nama minimal 3 karakter.',
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Isi email yang valid.',
  topik: (v) => v ? '' : 'Pilih salah satu topik.',
  pesan: (v) => v.length >= 10 ? '' : 'Isi pesan minimal 10 karakter.'
};

form.addEventListener('submit', (e) => {
  e.preventDefault();
  sukses.textContent = '';
  let pertamaSalah = null;

  for (const nama in aturan) {
    const input = form.elements[nama];
    const galat = aturan[nama](input.value.trim());
    const elemen = nama === 'topik' ? input[0] : input;
    document.querySelector('#e-' + nama).textContent = galat;
    elemen.setAttribute('aria-invalid', galat !== '');
    if (galat && !pertamaSalah) pertamaSalah = elemen;
  }

  if (pertamaSalah) {
    pertamaSalah.focus();
    return;
  }
  form.reset();
  sukses.textContent = 'Permintaan berhasil divalidasi. (Simulasi, data tidak dikirim.)';
});