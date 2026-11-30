/**
 * LMS POLTEK CWE - Global Theme (Dark/Light), Elevated Shadows,
 * Harmonized Alert Styling & Smooth Page Transitions
 */
(function () {
  // 0. Terapkan tema tersimpan secepat mungkin sebelum render agar anti-kedip
  const savedTheme = localStorage.getItem('lms_theme') || 'light';
  if (savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  }

  // 1. Suntikkan CSS global untuk Shadow di Semua Halaman, Perbaikan Banner Peringatan & Dark Mode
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
    body:not(.is-loading) .alert-banner {
      animation: lmsCardPopIn 0.52s cubic-bezier(0.16, 1, 0.3, 1) both;
      animation-delay: var(--stagger-delay, 0ms);
    }

    /* =====================================================================
       B. PERBAIKAN WARNA BANNER PERINGATAN AGAR SENADA DENGAN TEMA NAVY-BIRU
       ===================================================================== */
    .alert-banner {
      background: linear-gradient(135deg, #ffffff 0%, #eff6ff 100%) !important;
      border: 1px solid #bfdbfe !important;
      border-left: 4px solid #1d4ed8 !important;
      border-radius: 16px !important;
      box-shadow: 0 10px 26px -6px rgba(11, 31, 58, 0.08), 0 4px 10px -2px rgba(29, 78, 216, 0.06) !important;
    }
    .alert-banner .alert-icon,
    .alert-icon {
      background: #dbeafe !important;
      color: #1d4ed8 !important;
      border: 1px solid #bfdbfe !important;
      box-shadow: 0 4px 10px rgba(29, 78, 216, 0.12) !important;
    }
    .alert-banner small,
    .alert-banner .alert-label,
    .alert-text small {
      color: #1d4ed8 !important;
      font-weight: 700 !important;
    }
    .alert-banner strong,
    .alert-banner h3,
    .alert-text strong {
      color: #0b1f3a !important;
    }
    .alert-banner p,
    .alert-banner span,
    .alert-text p {
      color: #475569 !important;
    }
    .alert-banner a,
    .alert-banner button,
    .alert-btn {
      background: linear-gradient(135deg, #1d4ed8 0%, #1e40af 100%) !important;
      color: #ffffff !important;
      border: none !important;
      box-shadow: 0 6px 16px rgba(29, 78, 216, 0.25) !important;
      transition: transform 0.2s ease, box-shadow 0.2s ease !important;
    }
    .alert-banner a:hover,
    .alert-banner button:hover,
    .alert-btn:hover {
      transform: translateY(-1px) !important;
      box-shadow: 0 10px 22px rgba(29, 78, 216, 0.34) !important;
    }

    /* =====================================================================
       C. ELEVATED SHADOWS & PEMBATAS TEGAS DI SEMUA HALAMAN (LIGHT MODE)
       ===================================================================== */
    body {
      background-color: #f1f5f9 !important;
    }
    .sidebar {
      border-right: 1px solid #cbd5e1 !important;
      box-shadow: 6px 0 28px rgba(11, 31, 58, 0.05) !important;
    }
    .topbar {
      border-bottom: 1px solid #cbd5e1 !important;
      box-shadow: 0 4px 20px rgba(11, 31, 58, 0.04) !important;
    }
    .user-chip {
      border-color: #cbd5e1 !important;
      box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04) !important;
    }
    .stat-card,
    .panel-card,
    .course-card,
    .task-card,
    .agenda-item,
    .archive-card,
    .setting-card,
    .calendar-card {
      border: 1px solid #dbe4f0 !important;
      box-shadow:
        0 10px 25px -5px rgba(11, 31, 58, 0.06),
        0 4px 10px -3px rgba(15, 23, 42, 0.04) !important;
    }
    .stat-card:hover,
    .panel-card:hover,
    .course-card:hover,
    .task-card:hover,
    .agenda-item:hover {
      border-color: #93c5fd !important;
      box-shadow:
        0 18px 34px -6px rgba(11, 31, 58, 0.11),
        0 6px 14px -3px rgba(29, 78, 216, 0.08) !important;
    }
    .task-card.urgent {
      border-left: 4px solid #1d4ed8 !important;
    }
    .task-card.urgent .task-icon {
      background: #eff6ff !important;
      color: #1d4ed8 !important;
    }
    .status-badge.pending {
      background: #dbeafe !important;
      color: #1e40af !important;
    }

    /* =====================================================================
       D. TOMBOL TOGGLE TEMA GELAP / TERANG DI TOPBAR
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
      box-shadow: 0 2px 8px rgba(15, 23, 42, 0.05);
      transition: all 0.22s ease;
    }
    .lms-theme-toggle:hover {
      background: #eff6ff;
      border-color: #93c5fd;
      color: #1d4ed8;
      transform: translateY(-1px);
    }
    .lms-theme-toggle svg {
      width: 18px;
      height: 18px;
    }

    /* =====================================================================
       E. DARK MODE GLOBAL (BERLAKU DI SEMUA HALAMAN)
       ===================================================================== */
    html[data-theme="dark"] body {
      background-color: #090f1d !important;
      color: #e2e8f0 !important;
    }
    html[data-theme="dark"] .sidebar {
      background-color: #0f172a !important;
      border-right: 1px solid #1e293b !important;
      box-shadow: 8px 0 32px rgba(0, 0, 0, 0.45) !important;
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
    html[data-theme="dark"] .topbar {
      background-color: rgba(15, 23, 42, 0.88) !important;
      border-bottom: 1px solid #1e293b !important;
      box-shadow: 0 6px 24px rgba(0, 0, 0, 0.4) !important;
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
    html[data-theme="dark"] .lms-theme-toggle:hover {
      border-color: #60a5fa !important;
      color: #60a5fa !important;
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
    html[data-theme="dark"] .stat-card,
    html[data-theme="dark"] .panel-card,
    html[data-theme="dark"] .course-card,
    html[data-theme="dark"] .task-card,
    html[data-theme="dark"] .agenda-item,
    html[data-theme="dark"] .archive-card,
    html[data-theme="dark"] .setting-card,
    html[data-theme="dark"] .calendar-card {
      background-color: #111c33 !important;
      border: 1px solid #1e293b !important;
      box-shadow:
        0 14px 30px -6px rgba(0, 0, 0, 0.55),
        0 4px 12px -2px rgba(0, 0, 0, 0.4) !important;
    }
    html[data-theme="dark"] .stat-card:hover,
    html[data-theme="dark"] .panel-card:hover,
    html[data-theme="dark"] .course-card:hover,
    html[data-theme="dark"] .task-card:hover,
    html[data-theme="dark"] .agenda-item:hover {
      border-color: #3b82f6 !important;
      box-shadow:
        0 18px 38px -6px rgba(0, 0, 0, 0.65),
        0 0 0 1px rgba(59, 130, 246, 0.25) !important;
    }
    html[data-theme="dark"] .alert-banner {
      background: linear-gradient(135deg, #111c33 0%, #172554 100%) !important;
      border: 1px solid #1d4ed8 !important;
      border-left: 4px solid #3b82f6 !important;
      box-shadow: 0 14px 30px -6px rgba(0, 0, 0, 0.55) !important;
    }
    html[data-theme="dark"] .alert-banner .alert-icon,
    html[data-theme="dark"] .alert-icon,
    html[data-theme="dark"] .task-icon {
      background: rgba(59, 130, 246, 0.18) !important;
      border-color: rgba(59, 130, 246, 0.35) !important;
      color: #60a5fa !important;
    }
    html[data-theme="dark"] .alert-banner small,
    html[data-theme="dark"] .alert-text small {
      color: #60a5fa !important;
    }
    html[data-theme="dark"] .alert-banner strong,
    html[data-theme="dark"] .alert-text strong {
      color: #f8fafc !important;
    }
    html[data-theme="dark"] .alert-banner p,
    html[data-theme="dark"] .alert-text p {
      color: #cbd5e1 !important;
    }
    html[data-theme="dark"] .course-footer,
    html[data-theme="dark"] .task-right {
      border-color: #1e293b !important;
    }
    html[data-theme="dark"] .skel-box {
      background: linear-gradient(90deg, #1e293b 0%, #334155 45%, #1e3a8a 55%, #1e293b 100%) !important;
      background-size: 250% 100% !important;
    }
  `;
  document.head.appendChild(style);

  // 2. Top Progress Bar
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

  // 3. Staggered Card Reveal
  function applyCardStagger() {
    const cards = document.querySelectorAll(
      '.real-content .stat-card, .real-content .course-card, .real-content .task-card, .real-content .agenda-item, .real-content.panel-card, .real-content .panel-card, .real-content.alert-banner, .real-content .alert-banner'
    );
    cards.forEach((card, index) => {
      card.style.setProperty('--stagger-delay', `${Math.min(index * 60, 450)}ms`);
    });
  }

  // 4. Tombol Toggle Gelap / Terang di Topbar Semua Halaman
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
      applyCardStagger();
      finishTopLoader();
    }
  });

  document.addEventListener('DOMContentLoaded', () => {
    injectThemeToggle();
    observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });
    if (!document.body.classList.contains('is-loading')) {
      applyCardStagger();
      finishTopLoader();
    }

    // Smooth exit saat klik link internal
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
