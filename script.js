// ====== DAFTAR SERTIFIKAT ======
// Tambah/ubah sertifikat di sini. Letakkan gambarnya di folder assets/sertifikat/
const sertifikat = [
  { nama: 'Sertifikat Kompetensi Pemrogram Web Yunior', penerbit: 'Lembaga Sertifikasi Profesi Telematika Profesional Indonesia, 2026', file: 'sertifikat-1.jpeg' },
  { nama: 'Sertifikat Wisudawan Predikat Kelulusan Cumlaude', penerbit: 'Program Studi Teknik Informatika Universitas Duta Bangsa Surakarta, 2026', file: 'sertifikat-2.jpeg' },
  { nama: 'Solo Techno On Ramadhan 2.0', penerbit: 'Solo Techno Incubator, 2026', file: 'sertifikat-3.jpg' },
  { nama: 'Codelab Studio Indonesia Machine Learning Workshop', penerbit: 'Codelab Studio Indonesia, 2026', file: 'sertifikat-4.png' },
  { nama: 'Surat Keterangan Magang Riset, Inkubator Bisnis dan Teknologi', penerbit: 'UPTD Kawasan Sains dan Teknologi Solo Technopark, 2025', file: 'sertifikat-5.jpeg' },
  { nama: 'Pelatihan Cyber Security Awareness', penerbit: 'Solo Technopark, 2025', file: 'sertifikat-6.jpeg' },
  { nama: 'Panitia Pelatihan Wirausaha Berdampak', penerbit: 'Divisi Riset Inkubator Bisnis dan Teknologi Solo Technopark, 2025', file: 'sertifikat-7.png' },
  { nama: 'Administrasi Program EDUBLOX 2025', penerbit: 'UPTD Kawasan Sains dan Teknologi Solo Technopark, 2025', file: 'sertifikat-8.jpeg' },
  { nama: 'Webinar Informatika "AI Untuk Programmer: Menulis Kode Dalam Sekejap"', penerbit: 'Fakultas Ilmu Komputer Universitas Duta Bangsa Surakarta, 2025', file: 'sertifikat-9.jpeg' },
  { nama: 'International Entrepreneurship Seminar "Information Technology Based Entrepreneurship and Global Competitive Halal Products"', penerbit: 'Universitas Duta Bangsa Surakarta, 2025', file: 'sertifikat-10.jpg' },
  { nama: 'Pemakalah Seminar Nasional Teknologi Informasi dan Bisnis (SENATIB)', penerbit: 'Fakultas Ilmu Komputer Universitas Duta Bangsa Surakarta, 2025', file: 'sertifikat-11.jpg' },
  { nama: 'AI Ignition Training: From Basic to Breakthrough in AI', penerbit: 'KUMPUL.ID, 2025', file: 'sertifikat-12.jpg' },
  { nama: 'Visiting Lecture "The Effect of Computer Science in Sustainability Development"', penerbit: 'Universitas Duta Bangsa Surakarta, 2025', file: 'sertifikat-13.jpg' },
  { nama: 'Seminar Nasional Hybrid "Secure The Future: Strategi Keamanan di Era Inovasi Digital"', penerbit: 'HMPTI Universitas Duta Bangsa Surakarta, 2025', file: 'sertifikat-14.jpg' },
  { nama: 'Sertifikat Penghargaan Volunteer Pekan Paralimpiade Nasional PEPARNAS XVII', penerbit: 'Panitia Besar PEPARNAS XVII, 2024', file: 'sertifikat-15.jpeg' },
  { nama: 'Seminar Nasional AMIKOM Surakarta (SEMNASA)', penerbit: 'STMIK AMIKOM Surakarta, 2024', file: 'sertifikat-16.jpg' },
  { nama: 'Seminar Nasional Teknologi Informasi dan Bisnis (SENATIB)', penerbit: 'Universitas Duta Bangsa Surakarta, 2024', file: 'sertifikat-17.jpeg' },
  { nama: 'Kuliah Pakar "Smart City: Menghubungkan Kota untuk Masa Depan yang Lebih Baik"', penerbit: 'Program Studi Teknik Informatika Universitas Duta Bangsa Surakarta, 2023', file: 'sertifikat-18.jpg' },
  { nama: 'Sertifikat Kepengurusan Sekretaris OSIS 2019/2020', penerbit: 'SMA Warga Surakarta, 2020', file: 'sertifikat-19.jpeg' }
];

const grid = document.getElementById('cert-grid');
const lb = document.getElementById('lightbox');
const lbImg = document.getElementById('lb-img');
const lbCap = document.getElementById('lb-cap');
sertifikat.forEach(s => {
  const b = document.createElement('button');
  b.className = 'cert';
  b.type = 'button';
  b.innerHTML = '<div class="cert-img">Tambahkan gambar<img loading="lazy"></div><div class="cert-info"><b></b><span></span></div>';
  const img = b.querySelector('img');
  img.alt = 'Sertifikat ' + s.nama;
  img.src = 'img/' + s.file;
  img.onerror = () => img.remove();
  b.querySelector('b').textContent = s.nama;
  b.querySelector('span').textContent = s.penerbit;
  b.addEventListener('click', () => {
    if (!b.querySelector('img')) return;
    lbImg.src = img.src; lbImg.alt = img.alt; lbCap.textContent = s.nama;
    lb.showModal();
  });
  grid.appendChild(b);
});
document.getElementById('lb-close').addEventListener('click', () => lb.close());
lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });

// Tahun footer
document.getElementById('year').textContent = new Date().getFullYear();

// Navbar: solid saat di-scroll + menu mobile
const nav = document.getElementById('nav');
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
const onScroll = () => nav.classList.toggle('solid', window.scrollY > 30);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });
burger.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  menu.classList.remove('open');
  burger.setAttribute('aria-expanded', 'false');
}));

// Munculkan elemen saat masuk layar
const items = document.querySelectorAll('.exp, .proj, .pub, .edu-item, .org-card, .about-grid, .tools');
items.forEach(el => el.classList.add('rv'));
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
items.forEach(el => io.observe(el));

// Hitung naik untuk angka ringkasan
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const counters = document.querySelectorAll('[data-count]');
const co = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    co.unobserve(e.target);
    const el = e.target, end = parseFloat(el.dataset.count), dec = +(el.dataset.dec || 0);
    if (reduce) { el.textContent = end.toFixed(dec); return; }
    const t0 = performance.now(), dur = 1200;
    const step = t => {
      const p = Math.min((t - t0) / dur, 1), ease = 1 - Math.pow(1 - p, 3);
      el.textContent = (end * ease).toFixed(dec);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}, { threshold: 0.6 });
counters.forEach(c => co.observe(c));

// ====== PERBESAR GAMBAR (galeri, proyek, publikasi) ======
const zoomSelector = '.gallery img, .proj-img img, .pub-img img, .honor-img img';

// agar bisa dibuka lewat keyboard
document.querySelectorAll(zoomSelector).forEach(img => {
  img.tabIndex = 0;
  img.setAttribute('role', 'button');
});

function zoom(img) {
  lbImg.src = img.currentSrc || img.src;
  lbImg.alt = img.alt;
  lbCap.textContent = img.alt;
  lb.showModal();
}

document.addEventListener('click', e => {
  const img = e.target.closest(zoomSelector);
  if (img) zoom(img);
});

document.addEventListener('keydown', e => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches(zoomSelector)) {
    e.preventDefault();
    zoom(e.target);
  }
});
