/**
 * LMS POLTEK CWE - Global Theme (Dark/Light), Elevated Nav Shadows,
 * Harmonized Blue Alert Banner & Smooth Page Transitions
 */
(function () {
  const savedTheme = localStorage.getItem('lms_theme') || 'light';
  if (savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  }

  const style = document.createElement('style');
  style.textContent = `
    /* =====================================================================
       A. TOP LOADING PROGRESS BAR & TRANSISI HALAMAN
       ===================================================================== */
    #lms-top-loader {
      position: fixed;
      top: 0; left: 0;
      height: 3.5px; width: 0%;
      background: linear-gradient(90deg, #1d4ed8 0%, #38bdf8 50%, #0b1f3a 100%);
      box-shadow: 0 0 12px rgba(29, 78, 216, 0.55);
      z-index: 99999;
      pointer-events: none;
      opacity: 0;
      transition: width 0.35s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.25s ease;
    }
    #lms-top-loader.active { opacity: 1; }

    .content-area {
      transition: opacity 0.24s ease, transform 0.24s cubic-bezier(0.16, 1, 0.3, 1);
    }
    body.is-leaving .content-area {
      opacity: 0 !important;
      transform: translateY(10px) scale(0.992) !important;
      pointer-events: none;
    }

    @keyframes lmsCardPopIn {
      0% { opacity: 0; transform: translateY(18px) scale(0.975); }
      100% { opacity: 1; transform: translateY(0) scale(1); }
    }

    body:not(.is-loading) .stat-card,
    body:not(.is-loading) .course-card,
    body:not(.is-loading) .task-card,
    body:not(.is-loading) .agenda-item,
    body:not(.is-loading) .panel-card,
    body:not(.is-loading) .lms-harmonized-alert {
      animation: lmsCardPopIn 0.52s cubic-bezier(0.16, 1, 0.3, 1) both;
      animation-delay: var(--stagger-delay, 0ms);
    }

    /* =====================================================================
       B. NAVIGASI SAMPING (SIDEBAR) & ATAS (TOPBAR) DENGAN BAYANGAN TEGAS
       ===================================================================== */
    body .sidebar,
    body aside.sidebar {
      background: #ffffff !important;
      border-right: 1px solid #cbd5e1 !important;
      box-shadow:
        8px 0 30px -4px rgba(11, 31, 58, 0.11),
        3px 0 12px -2px rgba(15, 23, 42, 0.06) !important;
      z-index: 55 !important;
    }

    body .topbar,
    body header.topbar {
      background: rgba(255, 255, 255, 0.96) !important;
      backdrop-filter: blur(12px) !important;
      border-bottom: 1px solid #cbd5e1 !important;
      box-shadow:
        0 8px 26px -4px rgba(11, 31, 58, 0.09),
        0 3px 10px -2px rgba(15, 23, 42, 0.05) !important;
      z-index: 45 !important;
    }

    body .user-chip {
      border-color: #cbd5e1 !important;
      box-shadow: 0 3px 10px rgba(15, 23, 42, 0.05) !important;
    }

    /* =====================================================================
       C. KARTU & PANEL DENGAN BAYANGAN DI SEMUA HALAMAN
       ===================================================================== */
    body {
      background-color: #f1f5f9 !important;
    }
    body .stat-card,
    body .panel-card,
    body .course-card,
    body .task-card,
    body .agenda-item,
    body .archive-card,
    body .setting-card,
    body .calendar-card {
      border: 1px solid #dbe4f0 !important;
      box-shadow:
        0 10px 25px -5px rgba(11, 31, 58, 0.07),
        0 4px 10px -3px rgba(15, 23, 42, 0.04) !important;
    }
    body .stat-card:hover,
    body .panel-card:hover,
    body .course-card:hover,
    body .task-card:hover,
    body .agenda-item:hover {
      border-color: #93c5fd !important;
      box-shadow:
        0 18px 34px -6px rgba(11, 31, 58, 0.12),
        0 6px 14px -3px rgba(29, 78, 216, 0.09) !important;
    }

    /* Hilangkan warna oranye di kartu tugas/badge agar seragam biru-navy */
    body .task-card.urgent {
      border-left: 4px solid #1d4ed8 !important;
    }
    body .task-card.urgent .task-icon {
      background: #eff6ff !important;
      color: #1d4ed8 !important;
    }
    body .status-badge.pending,
    body .badge-warning,
    body [class*="badge"][style*="fef3c7"],
    body [class*="pill"][style*="fef3c7"] {
      background: #dbeafe !important;
      color: #1e40af !important;
      border: 1px solid #bfdbfe !important;
    }

    /* =====================================================================
       D. BANNER PERINGATAN TUGAS — GANTI ORANYE KE NAVY-ROYAL BLUE
       ===================================================================== */
    body .lms-harmonized-alert,
    body .alert-banner,
    body .reminder-banner,
    body .warning-banner,
    body .task-alert {
      background: linear-gradient(135deg, #ffffff 0%, #eff6ff 100%) !important;
      border: 1px solid #bfdbfe !important;
      border-left: 5px solid #1d4ed8 !important;
      border-radius: 16px !important;
      box-shadow:
        0 12px 28px -6px rgba(11, 31, 58, 0.09),
        0 4px 12px -2px rgba(29, 78, 216, 0.07) !important;
    }

    body .lms-harmonized-alert .lms-alert-icon-box {
      background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%) !important;
      color: #1d4ed8 !important;
      border: 1px solid #93c5fd !important;
      box-shadow: 0 4px 12px rgba(29, 78, 216, 0.15) !important;
    }

    body .lms-harmonized-alert .lms-alert-kicker {
      color: #1d4ed8 !important;
      font-weight: 700 !important;
    }

    body .lms-harmonized-alert .lms-alert-title {
      color: #0b1f3a !important;
    }

    body .lms-harmonized-alert .lms-alert-desc {
      color: #475569 !important;
    }

    body .lms-harmonized-alert .lms-alert-cta {
      background: linear-gradient(135deg, #1d4ed8 0%, #0b1f3a 100%) !important;
      color: #ffffff !important;
      border: none !important;
      box-shadow: 0 6px 16px rgba(29, 78, 216, 0.28) !important;
      transition: transform 0.2s ease, box-shadow 0.2s ease !important;
    }

    body .lms-harmonized-alert .lms-alert-cta:hover {
      transform: translateY(-1px) !important;
      box-shadow: 0 10px 22px rgba(29, 78, 216, 0.36) !important;
    }

    /* =====================================================================
       E. TOMBOL TOGGLE TEMA GELAP / TERANG
       ===================================================================== */
    .lms-theme-toggle {
      width: 38px;
      height: 38px;
      border-radius: 10px;
      border: 1px solid #cbd5e1;
      background: #ffffff;
      color: #0b1f3a;
      display: inline-grid;
      place-items: center;
      cursor: pointer;
      flex-shrink: 0;
      box-shadow: 0 3px 10px rgba(15, 23, 42, 0.06);
      transition: all 0.22s ease;
    }
    .lms-theme-toggle:hover {
      background: #eff6ff;
      border-color: #93c5fd;
      color: #1d4ed8;
      transform: translateY(-1px);
    }
    .lms-theme-toggle svg { width: 18px; height: 18px; }

    /* =====================================================================
       F. DARK MODE GLOBAL
       ===================================================================== */
    html[data-theme="dark"] body {
      background-color: #090f1d !important;
      color: #e2e8f0 !important;
    }
    html[data-theme="dark"] body .sidebar,
    html[data-theme="dark"] body aside.sidebar {
      background-color: #0f172a !important;
      border-right: 1px solid #1e293b !important;
      box-shadow: 10px 0 36px rgba(0, 0, 0, 0.6) !important;
    }
    html[data-theme="dark"] body .topbar,
    html[data-theme="dark"] body header.topbar {
      background-color: rgba(15, 23, 42, 0.92) !important;
      border-bottom: 1px solid #1e293b !important;
      box-shadow: 0 8px 30px rgba(0, 0, 0, 0.55) !important;
    }
    html[data-theme="dark"] .sidebar-brand,
    html[data-theme="dark"] .sidebar-footer {
      border-color: #1e293b !important;
    }
    html[data-theme="dark"] .sidebar-brand b,
    html[data-theme="dark"] .page-header h1,
    html[data-theme="dark"] .panel-header h2,
    html[data-theme="dark"] .stat-card h3,
    html[data-theme="dark"] .stat-value,
    html[data-theme="dark"] .course-body h3,
    html[data-theme="dark"] .task-meta h3,
    html[data-theme="dark"] .breadcrumb strong,
    html[data-theme="dark"] .user-chip span,
    html[data-theme="dark"] .course-nav-meta b {
      color: #f8fafc !important;
    }
    html[data-theme="dark"] .sidebar-brand small,
    html[data-theme="dark"] .page-header p,
    html[data-theme="dark"] .panel-header p,
    html[data-theme="dark"] .stat-card small,
    html[data-theme="dark"] .stat-sub,
    html[data-theme="dark"] .course-body p,
    html[data-theme="dark"] .task-meta p,
    html[data-theme="dark"] .breadcrumb,
    html[data-theme="dark"] .course-nav-meta small,
    html[data-theme="dark"] .nav-item,
    html[data-theme="dark"] .logout-btn {
      color: #94a3b8 !important;
    }
    html[data-theme="dark"] .nav-item:hover,
    html[data-theme="dark"] .course-nav-item:hover {
      background-color: #1e293b !important;
      color: #f8fafc !important;
    }
    html[data-theme="dark"] .nav-item.active {
      background-color: rgba(59, 130, 246, 0.16) !important;
      color: #60a5fa !important;
    }
    html[data-theme="dark"] .course-avatar {
      background-color: rgba(59, 130, 246, 0.15) !important;
      border-color: rgba(59, 130, 246, 0.3) !important;
      color: #60a5fa !important;
    }
    html[data-theme="dark"] .menu-toggle,
    html[data-theme="dark"] .user-chip,
    html[data-theme="dark"] .lms-theme-toggle,
    html[data-theme="dark"] .tab-btn,
    html[data-theme="dark"] input,
    html[data-theme="dark"] select,
    html[data-theme="dark"] textarea {
      background-color: #1e293b !important;
      border-color: #334155 !important;
      color: #f1f5f9 !important;
    }
    html[data-theme="dark"] .tab-btn.active {
      background-color: #2563eb !important;
      border-color: #2563eb !important;
      color: #ffffff !important;
    }
    html[data-theme="dark"] .semester-pill {
      background-color: rgba(59, 130, 246, 0.16) !important;
      border-color: rgba(59, 130, 246, 0.32) !important;
      color: #60a5fa !important;
    }
    html[data-theme="dark"] body .stat-card,
    html[data-theme="dark"] body .panel-card,
    html[data-theme="dark"] body .course-card,
    html[data-theme="dark"] body .task-card,
    html[data-theme="dark"] body .agenda-item,
    html[data-theme="dark"] body .archive-card,
    html[data-theme="dark"] body .setting-card,
    html[data-theme="dark"] body .calendar-card {
      background-color: #111c33 !important;
      border: 1px solid #1e293b !important;
      box-shadow:
        0 14px 30px -6px rgba(0, 0, 0, 0.55),
        0 4px 12px -2px rgba(0, 0, 0, 0.4) !important;
    }
    html[data-theme="dark"] body .lms-harmonized-alert {
      background: linear-gradient(135deg, #111c33 0%, #172554 100%) !important;
      border: 1px solid #1d4ed8 !important;
      border-left: 5px solid #3b82f6 !important;
      box-shadow: 0 14px 30px -6px rgba(0, 0, 0, 0.55) !important;
    }
    html[data-theme="dark"] body .lms-harmonized-alert .lms-alert-icon-box {
      background: rgba(59, 130, 246, 0.2) !important;
      border-color: rgba(59, 130, 246, 0.4) !important;
      color: #60a5fa !important;
    }
    html[data-theme="dark"] body .lms-harmonized-alert .lms-alert-kicker { color: #60a5fa !important; }
    html[data-theme="dark"] body .lms-harmonized-alert .lms-alert-title { color: #f8fafc !important; }
    html[data-theme="dark"] body .lms-harmonized-alert .lms-alert-desc { color: #cbd5e1 !important; }
    html[data-theme="dark"] .course-footer,
    html[data-theme="dark"] .task-right { border-color: #1e293b !important; }
    html[data-theme="dark"] .skel-box {
      background: linear-gradient(90deg, #1e293b 0%, #334155 45%, #1e3a8a 55%, #1e293b 100%) !important;
      background-size: 250% 100% !important;
    }
  `;
  document.head.appendChild(style);

  // 2. Deteksi otomatis banner peringatan oranye di dashboard apa pun nama class-nya
  function harmonizeWarningBanners() {
    const candidates = document.querySelectorAll('.content-area > div, .content-area section, .real-content');
    candidates.forEach((el) => {
      const text = (el.textContent || '').toUpperCase();
      if (text.includes('TUGAS BELUM DIKERJAKAN') && el.querySelector('a, button')) {
        el.classList.add('lms-harmonized-alert');

        // Tandai kotak ikon pertama (sebelah kiri)
        const firstChildDiv = el.querySelector('div > div:first-child, svg');
        if (firstChildDiv) {
          const iconBox = firstChildDiv.tagName.toLowerCase() === 'svg' ? firstChildDiv.parentElement : firstChildDiv;
          if (iconBox && iconBox !== el) {
            iconBox.classList.add('lms-alert-icon-box');
          }
        }

        // Tandai teks kecil, judul, dan deskripsi
        el.querySelectorAll('small, span').forEach((s) => {
          if ((s.textContent || '').toUpperCase().includes('BELUM DIKERJAKAN')) {
            s.classList.add('lms-alert-kicker');
          }
        });
        el.querySelectorAll('strong, b, h3, h4').forEach((t) => t.classList.add('lms-alert-title'));
        el.querySelectorAll('p').forEach((p) => p.classList.add('lms-alert-desc'));

        // Tandai tombol CTA kanan ("Buka Kelas Tugas ->")
        const cta = el.querySelector('a[href], button');
        if (cta) cta.classList.add('lms-alert-cta');
      }
    });

    // Ubah badge kuning/oranye kecil di kartu kelas ("1 Tugas") menjadi biru lembut
    document.querySelectorAll('.course-footer span, .course-card span').forEach((badge) => {
      if ((badge.textContent || '').trim().endsWith('Tugas')) {
        badge.style.background = '#dbeafe';
        badge.style.color = '#1e40af';
        badge.style.border = '1px solid #bfdbfe';
      }
    });
  }

  // 3. Top Progress Bar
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

  startTopLoader();

  // 4. Staggered Card Reveal
  function applyCardStagger() {
    const cards = document.querySelectorAll(
      '.real-content .stat-card, .real-content .course-card, .real-content .task-card, .real-content .agenda-item, .real-content.panel-card, .real-content .panel-card, .lms-harmonized-alert'
    );
    cards.forEach((card, index) => {
      card.style.setProperty('--stagger-delay', `${Math.min(index * 60, 450)}ms`);
    });
  }

  // 5. Tombol Toggle Gelap / Terang di Topbar
  function injectThemeToggle() {
    const topbarRight = document.querySelector('.topbar-right');
    if (!topbarRight || document.getElementById('lmsThemeToggleBtn')) return;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'lmsThemeToggleBtn';
    btn.className = 'lms-theme-toggle';

    const sunIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`;
    const moonIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;

    function syncButtonUI() {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      btn.innerHTML = isDark ? sunIcon : moonIcon;
      btn.title = isDark ? 'Ganti ke Mode Terang' : 'Ganti ke Mode Gelap';
      btn.setAttribute('aria-label', btn.title);
    }

    syncButtonUI();

    btn.addEventListener('click', () => {
      const currentlyDark = document.documentElement.getAttribute('data-theme') === 'dark';
      const nextTheme = currentlyDark ? 'light' : 'dark';
      if (nextTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
      } else {
        document.documentElement.removeAttribute('data-theme');
      }
      localStorage.setItem('lms_theme', nextTheme);
      syncButtonUI();
    });

    topbarRight.appendChild(btn);
  }

  const observer = new MutationObserver(() => {
    if (!document.body.classList.contains('is-loading')) {
      harmonizeWarningBanners();
      applyCardStagger();
      finishTopLoader();
    }
  });

  document.addEventListener('DOMContentLoaded', () => {
    injectThemeToggle();
    harmonizeWarningBanners();
    observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });
    if (!document.body.classList.contains('is-loading')) {
      applyCardStagger();
      finishTopLoader();
    }

    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href]');
      if (!link) return;

      const href = link.getAttribute('href');
           if (
        e.defaultPrevented ||
        !href ||
        href.startsWith('#') ||
        href.startsWith('javascript:') ||
        href.startsWith('data:') ||
        href.startsWith('blob:') ||
        link.hasAttribute('download') ||
        link.target === '_blank' ||
        e.ctrlKey || e.metaKey || e.shiftKey
      ) {
        return;
      }


      e.preventDefault();
      if (document.body.classList.contains('is-leaving')) return;

      document.body.classList.add('is-leaving');
      startTopLoader();

      setTimeout(() => {
        window.location.href = href;
      }, 230);
    });
  });

  window.addEventListener('pageshow', (event) => {
    if (event.persisted) {
      document.body.classList.remove('is-leaving', 'is-loading');
      finishTopLoader();
    }
  });
})();
