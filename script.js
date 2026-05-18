/* =====================================================
   ZAVIRA HARAMAIN — script.js
   
   Fungsi yang ada:
   1. Navbar scroll effect & hamburger menu
   2. Smooth scroll untuk link navigasi
   3. Animasi reveal saat section discroll
   4. Penanganan gambar gagal dimuat
===================================================== */

// =====================================================
// 1. NAVBAR — efek shadow saat scroll & hamburger menu
// =====================================================
const navbar    = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu   = document.getElementById('navMenu');

// Tambah class "scrolled" saat halaman discroll ke bawah
window.addEventListener('scroll', function () {
  if (window.scrollY > 30) {
    navbar && navbar.classList.add('scrolled');
  } else {
    navbar && navbar.classList.remove('scrolled');
  }
});

// Toggle hamburger menu (buka/tutup menu di mobile)
if (hamburger && navMenu) {
  hamburger.addEventListener('click', function () {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('open');
  });

  // Tutup menu ketika salah satu link diklik
  navMenu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      hamburger.classList.remove('active');
      navMenu.classList.remove('open');
    });
  });
}

// =====================================================
// 2. SMOOTH SCROLL untuk link anchor (#section)
// =====================================================
document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;         // Abaikan link "#" kosong

    const target = document.querySelector(targetId);
    if (!target) return;                  // Abaikan jika target tidak ditemukan

    e.preventDefault();

    // Hitung offset supaya tidak tertutup navbar
    const navbarHeight = navbar ? navbar.offsetHeight : 0;
    const targetTop    = target.getBoundingClientRect().top + window.scrollY - navbarHeight - 16;

    window.scrollTo({
      top:      targetTop,
      behavior: 'smooth'
    });
  });
});

// =====================================================
// 3. ANIMASI REVEAL — muncul saat discroll ke bawah
// =====================================================
// Ambil semua elemen yang punya class "reveal"
const revealElements = document.querySelectorAll('.reveal');

// Gunakan IntersectionObserver agar performa lebih baik
const revealObserver = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      // Jika elemen sudah masuk viewport, tambahkan class "visible"
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Berhenti mengamati elemen ini setelah animasi berjalan
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12,     // Elemen mulai terlihat saat 12% masuk viewport
    rootMargin: '0px 0px -40px 0px'
  }
);

// Mulai amati setiap elemen reveal
revealElements.forEach(function (el) {
  revealObserver.observe(el);
});

// =====================================================
// 4. PENANGANAN GAMBAR GAGAL DIMUAT (fallback)
// =====================================================
document.querySelectorAll('img').forEach(function (img) {
  // Jika gambar gagal dimuat, tampilkan fallback sederhana
  img.addEventListener('error', function () {
    // Sembunyikan gambar yang rusak
    this.style.display = 'none';

    // Tambahkan class fallback ke wrapper-nya (jika ada)
    const wrapper = this.closest('.tim-photo-wrap, .hero-img-wrapper, .solusi-img-wrapper');
    if (wrapper) {
      wrapper.classList.add('img-fallback');
    }
  });
});

/* =====================================================
   LMS (belajar.html) — JavaScript navigasi sidebar
===================================================== */

// Inisialisasi navigasi LMS
// Fungsi ini dipanggil dari belajar.html setelah DOM siap

function initLMS() {

  // --- Toggle bab (accordion di sidebar) ---
  document.querySelectorAll('.bab-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const isOpen    = this.classList.contains('open');
      const subbabList = this.nextElementSibling;

      // Tutup semua bab lain (opsional)
      // document.querySelectorAll('.bab-btn.open').forEach(b => b.classList.remove('open'));
      // document.querySelectorAll('.subbab-list.open').forEach(s => s.classList.remove('open'));

      // Toggle bab yang diklik
      this.classList.toggle('open', !isOpen);
      if (subbabList && subbabList.classList.contains('subbab-list')) {
        subbabList.classList.toggle('open', !isOpen);
      }
    });
  });

  // --- Toggle sidebar di mobile ---
  const sidebarToggle = document.getElementById('sidebarToggle');
  const babNav        = document.getElementById('babNav');

  if (sidebarToggle && babNav) {
    sidebarToggle.addEventListener('click', function () {
      this.classList.toggle('open');
      babNav.classList.toggle('mobile-open');
    });
  }

  // --- Klik subbab: tampilkan konten yang sesuai ---
  document.querySelectorAll('.subbab-link').forEach(function (link) {
    link.addEventListener('click', function () {
      const targetId = this.getAttribute('data-target');

      // Tandai subbab aktif
      document.querySelectorAll('.subbab-link').forEach(function (el) {
        el.classList.remove('active');
      });
      this.classList.add('active');

      // Sembunyikan semua panel konten
      document.querySelectorAll('.content-panel').forEach(function (panel) {
        panel.style.display = 'none';
      });

      // Tampilkan panel yang dipilih
      const targetPanel = document.getElementById(targetId);
      if (targetPanel) {
        targetPanel.style.display = 'block';

        // Scroll ke atas konten
        const contentArea = document.querySelector('.lms-content');
        if (contentArea) contentArea.scrollTo({ top: 0, behavior: 'smooth' });
      }

      // Tutup sidebar di mobile setelah pilih subbab
      if (window.innerWidth <= 768) {
        sidebarToggle && sidebarToggle.classList.remove('open');
        babNav && babNav.classList.remove('mobile-open');
      }

      // Update progress bar sederhana
      updateProgress();
    });
  });

  // Tampilkan panel pertama secara default
  const firstPanel = document.querySelector('.content-panel');
  if (firstPanel) firstPanel.style.display = 'block';

  // Tandai subbab pertama sebagai aktif
  const firstSubbab = document.querySelector('.subbab-link');
  if (firstSubbab) firstSubbab.classList.add('active');

  // Buka bab pertama secara default
  const firstBabBtn     = document.querySelector('.bab-btn');
  const firstSubbabList = document.querySelector('.subbab-list');
  if (firstBabBtn)     firstBabBtn.classList.add('open');
  if (firstSubbabList) firstSubbabList.classList.add('open');
}

// Hitung dan update progress bar LMS
function updateProgress() {
  const total   = document.querySelectorAll('.subbab-link').length;
  const visited = document.querySelectorAll('.subbab-link.active').length;
  const percent = total > 0 ? Math.round((visited / total) * 100) : 0;

  const fill = document.getElementById('progressFill');
  const text = document.getElementById('progressText');
  if (fill) fill.style.width = percent + '%';
  if (text) text.textContent  = percent + '%';
}

// Jalankan initLMS() jika halaman adalah belajar.html
// (Halaman belajar.html memanggil initLMS() di bagian bawah scriptnya)