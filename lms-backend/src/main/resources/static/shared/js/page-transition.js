/**
 * LMS POLTEK CWE - Smooth Page Transition, Top Progress Bar & Staggered Card Reveal
 */
(function () {
  // 1. Suntikkan CSS transisi & animasi kartu secara otomatis ke setiap halaman
  const style = document.createElement('style');
  style.textContent = `
    /* Top Loading Progress Bar */
    #lms-top-loader {
      position: fixed;
      top: 0;
      left: 0;
      height: 3.5px;
      width: 0%;
      background: linear-gradient(90deg, #1d4ed8 0%, #38bdf8 50%, #0b1f3a 100%);
      box-shadow: 0 0 12px rgba(29, 78, 216, 0.55);
      z-index: 99999;
      pointer-events: none;
      opacity: 0;
      transition: width 0.35s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.25s ease;
    }
    #lms-top-loader.active {
      opacity: 1;
    }

    /* Animasi Keluar Halus Saat Pindah Halaman (Anti Nge-Frame) */
    .content-area {
      transition: opacity 0.24s ease, transform 0.24s cubic-bezier(0.16, 1, 0.3, 1);
    }
    body.is-leaving .content-area {
      opacity: 0 !important;
      transform: translateY(10px) scale(0.992) !important;
      pointer-events: none;
    }

    /* Animasi Staggered Card Reveal (Muncul Bertahap Satu per Satu) */
    @keyframes lmsCardPopIn {
      0% {
        opacity: 0;
        transform: translateY(18px) scale(0.975);
      }
      100% {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }

    body:not(.is-loading) .stat-card,
    body:not(.is-loading) .course-card,
    body:not(.is-loading) .task-card,
    body:not(.is-loading) .agenda-item,
    body:not(.is-loading) .panel-card {
      animation: lmsCardPopIn 0.52s cubic-bezier(0.16, 1, 0.3, 1) both;
      animation-delay: var(--stagger-delay, 0ms);
    }
  `;
  document.head.appendChild(style);

  // 2. Buat elemen Top Progress Bar
  const loaderBar = document.createElement('div');
  loaderBar.id = 'lms-top-loader';
  document.documentElement.appendChild(loaderBar);

  function startTopLoader() {
    loaderBar.classList.add('active');
    loaderBar.style.width = '30%';
    setTimeout(() => { loaderBar.style.width = '78%'; }, 90);
  }

  function finishTopLoader() {
    loaderBar.style.width = '100%';
    setTimeout(() => {
      loaderBar.classList.remove('active');
      setTimeout(() => { loaderBar.style.width = '0%'; }, 250);
    }, 280);
  }

  // Mulai progress bar saat halaman baru dibuka
  startTopLoader();

  // 3. Hitung delay berurutan (stagger) untuk setiap kartu saat skeleton selesai
  function applyCardStagger() {
    const cards = document.querySelectorAll(
      '.real-content .stat-card, .real-content .course-card, .real-content .task-card, .real-content .agenda-item, .real-content.panel-card, .real-content .panel-card'
    );
    cards.forEach((card, index) => {
      card.style.setProperty('--stagger-delay', `${Math.min(index * 65, 450)}ms`);
    });
  }

  // Pantau kapan class 'is-loading' dilepas dari body
  const observer = new MutationObserver(() => {
    if (!document.body.classList.contains('is-loading')) {
      applyCardStagger();
      finishTopLoader();
    }
  });

  document.addEventListener('DOMContentLoaded', () => {
    observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });
    if (!document.body.classList.contains('is-loading')) {
      applyCardStagger();
      finishTopLoader();
    }

    // 4. Tangkap semua klik link internal untuk transisi keluar halus
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href]');
      if (!link) return;

      const href = link.getAttribute('href');
      if (
        !href ||
        href.startsWith('#') ||
        href.startsWith('javascript:') ||
        link.target === '_blank' ||
        e.ctrlKey || e.metaKey || e.shiftKey
      ) {
        return;
      }

      // Cegah loncatan mendadak, jalankan animasi fade-out + progress bar
      e.preventDefault();
      if (document.body.classList.contains('is-leaving')) return;

      document.body.classList.add('is-leaving');
      startTopLoader();

      setTimeout(() => {
        window.location.href = href;
      }, 230);
    });
  });

  // Tangani tombol Back/Forward browser (bfcache) agar tidak macet di state leaving
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) {
      document.body.classList.remove('is-leaving', 'is-loading');
      finishTopLoader();
    }
  });
})();
