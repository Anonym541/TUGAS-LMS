   const CUSTOM_CLASSES_KEY = 'lms_custom_classes_v1';
    const HIDDEN_CLASSES_KEY = 'lms_hidden_classes_v1';
    const CLASS_ITEMS_KEY = 'lms_class_items_v1';

    const DEFAULT_CLASSES = [
      {
        id: 'mk-pemrograman-dasar',
        name: 'Pemrograman Dasar',
        code: 'TRPL 2024 A',
        courseCode: 'TRPL-101 · 3 SKS',
        students: 34,
        teacher: 'Erwin Pebriansyah'
      },
      {
        id: 'mk-keamanan-sistem',
        name: 'Keamanan Sistem Informasi',
        code: 'TRPL 2024 A',
        courseCode: 'TRPL-304 · 3 SKS',
        students: 32,
        teacher: 'Erwin Pebriansyah'
      },
      {
        id: 'mk-pbo-java',
        name: 'Pemrograman Berorientasi Objek',
        code: 'TRPL 2024 B',
        courseCode: 'TRPL-208 · 3 SKS',
        students: 31,
        teacher: 'Erwin Pebriansyah'
      },
      {
        id: 'mk-iot-esp32',
        name: 'Internet of Things (IoT)',
        code: 'TRPL 2024 B',
        courseCode: 'TRPL-312 · 2 SKS',
        students: 31,
        teacher: 'Erwin Pebriansyah'
      }
    ];

    function readArr(key) {
      try {
        const d = JSON.parse(localStorage.getItem(key) || '[]');
        return Array.isArray(d) ? d : [];
      } catch (_) {
        return [];
      }
    }

    function readObj(key) {
      try {
        const d = JSON.parse(localStorage.getItem(key) || '{}');
        return d && typeof d === 'object' ? d : {};
      } catch (_) {
        return {};
      }
    }

    function formatIndonesianDate(isoVal) {
      if (!isoVal) return 'Tanpa batas waktu';
      const dt = new Date(isoVal);
      if (Number.isNaN(dt.getTime())) return isoVal;
      const bulan = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
      const tgl = String(dt.getDate()).padStart(2, '0');
      const bln = bulan[dt.getMonth()];
      const thn = dt.getFullYear();
      const jam = String(dt.getHours()).padStart(2, '0');
      const mnt = String(dt.getMinutes()).padStart(2, '0');
      return `Berakhir: ${tgl} ${bln} ${thn}, ${jam}:${mnt} WIB`;
    }

    function getAllClasses() {
      const custom = readArr(CUSTOM_CLASSES_KEY);
      const hidden = new Set(readArr(HIDDEN_CLASSES_KEY).map(String));
      const customMap = new Map(custom.map((c) => [String(c.id), c]));

      const defaults = DEFAULT_CLASSES
        .filter((d) => !hidden.has(String(d.id)))
        .map((d) => (customMap.has(String(d.id)) ? { ...d, ...customMap.get(String(d.id)) } : d));

      const defIds = new Set(DEFAULT_CLASSES.map((d) => String(d.id)));
      const onlyCustom = custom.filter((c) => !defIds.has(String(c.id)));
      return [...onlyCustom, ...defaults];
    }

    function findClassByParam(kelasId, mkSlug) {
      const all = getAllClasses();
      if (kelasId) {
        const found = all.find((c) => String(c.id) === String(kelasId));
        if (found) return found;
      }
      if (mkSlug) {
        const foundByMk = all.find((c) => String(c.id).includes(mkSlug) || String(c.name).toLowerCase().includes(mkSlug.replace(/-/g, ' ')));
        if (foundByMk) return foundByMk;
      }
      return null;
    }

    function closeAllDropdowns() {
      document.querySelectorAll('.kebab-dropdown.open').forEach((menu) => menu.classList.remove('open'));
    }

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.kebab-wrap')) {
        closeAllDropdowns();
      }
    });

    // State Pembuat Soal Quiz & Lampiran File
    let currentAttachment = null;
    let quizQuestionsState = [];

    function createDefaultQuestion() {
      return {
        id: 'q-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
        question: '',
        qType: 'multiple_choice',
        options: ['Opsi 1', 'Opsi 2'],
        correctOptionIndex: 0,
        essayAnswerKey: '',
        points: 10,
        required: true,
        imageDataUrl: ''
      };
    }

    function updateQuizSummary() {
      const pill = document.getElementById('qbSummaryPill');
      if (!pill) return;
      const totalPts = quizQuestionsState.reduce((sum, q) => sum + (parseInt(q.points, 10) || 0), 0);
      pill.textContent = `${quizQuestionsState.length} Soal · Total ${totalPts} Poin`;
    }

    function renderQuizBuilder() {
      const listEl = document.getElementById('qbQuestionsList');
      if (!listEl) return;

      listEl.innerHTML = quizQuestionsState.map((q, idx) => {
        const isMC = q.qType === 'multiple_choice';
        return `
          <div class="q-card" data-q-index="${idx}">
            <div class="q-card-grip">⋮⋮</div>
            <div class="q-card-top">
              <input type="text" class="q-question-input" placeholder="Pertanyaan ${idx + 1}" value="${(q.question || '').replace(/"/g, '&quot;')}">

              <label class="q-img-btn" title="Sisipkan Gambar Soal">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                <input type="file" accept="image/*" class="q-img-file-input" style="display:none;">
              </label>

              <select class="q-type-select">
                <option value="multiple_choice" ${isMC ? 'selected' : ''}>Pilihan Ganda</option>
                <option value="essay" ${!isMC ? 'selected' : ''}>Esai</option>
              </select>
            </div>

            ${q.imageDataUrl ? `
              <div class="q-image-preview-wrap">
                <img src="${q.imageDataUrl}" alt="Lampiran Soal" class="q-image-preview">
                <button type="button" class="q-remove-img">Hapus Gambar</button>
              </div>
            ` : ''}

            ${isMC ? `
              <div class="q-options-list">
                ${q.options.map((opt, oIdx) => `
                  <div class="q-option-row">
                    <input type="radio" name="correct_q_${idx}" class="q-option-radio" ${q.correctOptionIndex === oIdx ? 'checked' : ''} title="Tandai sebagai jawaban benar">
                    <input type="text" class="q-option-text" data-opt-index="${oIdx}" value="${(opt || '').replace(/"/g, '&quot;')}" placeholder="Opsi ${oIdx + 1}">
                    ${q.correctOptionIndex === oIdx ? '<span class="q-correct-tag">Kunci Benar</span>' : ''}
                    ${q.options.length > 1 ? `<button type="button" class="q-del-opt-btn" data-opt-index="${oIdx}" title="Hapus opsi">×</button>` : ''}
                  </div>
                `).join('')}
              </div>
              <div class="q-add-opt-row">
                <span style="width:18px;height:18px;border:2px solid #cbd5e1;border-radius:50%;display:inline-block;"></span>
                <button type="button" class="btn-add-option">+ Tambah opsi</button>
              </div>
            ` : `
              <div class="q-essay-box">
                <small>Jawaban Esai Panjang (Mahasiswa akan mengetik jawaban esai pada kolom jawaban)</small>
                <textarea class="q-essay-key" placeholder="Kunci jawaban / pedoman penilaian esai (opsional)...">${q.essayAnswerKey || ''}</textarea>
              </div>
            `}

            <div class="q-card-footer">
              <div class="q-points-wrap">
                <span>Poin:</span>
                <input type="number" class="q-points-input" min="0" value="${q.points || 0}">
              </div>

              <div class="q-tools-right">
                <button type="button" class="q-icon-action btn-dup-q" title="Duplikat Soal">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                </button>
                <button type="button" class="q-icon-action danger btn-del-q" title="Hapus Soal">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>
                </button>
                <div class="q-divider-v"></div>
                <label class="q-required-label">
                  <span>Wajib diisi</span>
                  <input type="checkbox" class="q-required-toggle" ${q.required ? 'checked' : ''}>
                </label>
              </div>
            </div>
          </div>
        `;
      }).join('');

      // Bind event listeners setiap kartu soal
      listEl.querySelectorAll('.q-card').forEach((cardEl) => {
        const idx = parseInt(cardEl.getAttribute('data-q-index'), 10);
        const qObj = quizQuestionsState[idx];

        cardEl.querySelector('.q-question-input')?.addEventListener('input', (e) => {
          qObj.question = e.target.value;
        });

        cardEl.querySelector('.q-type-select')?.addEventListener('change', (e) => {
          qObj.qType = e.target.value;
          renderQuizBuilder();
        });

        cardEl.querySelector('.q-img-file-input')?.addEventListener('change', (e) => {
          const file = e.target.files && e.target.files[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = () => {
            qObj.imageDataUrl = reader.result;
            renderQuizBuilder();
          };
          reader.readAsDataURL(file);
        });

        cardEl.querySelector('.q-remove-img')?.addEventListener('click', () => {
          qObj.imageDataUrl = '';
          renderQuizBuilder();
        });

        cardEl.querySelectorAll('.q-option-radio').forEach((radio, oIdx) => {
          radio.addEventListener('change', () => {
            qObj.correctOptionIndex = oIdx;
            renderQuizBuilder();
          });
        });

        cardEl.querySelectorAll('.q-option-text').forEach((optInput) => {
          optInput.addEventListener('input', (e) => {
            const oIdx = parseInt(e.target.getAttribute('data-opt-index'), 10);
            qObj.options[oIdx] = e.target.value;
          });
        });

        cardEl.querySelectorAll('.q-del-opt-btn').forEach((delOptBtn) => {
          delOptBtn.addEventListener('click', () => {
            const oIdx = parseInt(delOptBtn.getAttribute('data-opt-index'), 10);
            qObj.options.splice(oIdx, 1);
            if (qObj.correctOptionIndex >= qObj.options.length) {
              qObj.correctOptionIndex = Math.max(0, qObj.options.length - 1);
            }
            renderQuizBuilder();
          });
        });

        cardEl.querySelector('.btn-add-option')?.addEventListener('click', () => {
          qObj.options.push(`Opsi ${qObj.options.length + 1}`);
          renderQuizBuilder();
        });

        cardEl.querySelector('.q-essay-key')?.addEventListener('input', (e) => {
          qObj.essayAnswerKey = e.target.value;
        });

        cardEl.querySelector('.q-points-input')?.addEventListener('input', (e) => {
          qObj.points = parseInt(e.target.value, 10) || 0;
          updateQuizSummary();
        });

        cardEl.querySelector('.btn-dup-q')?.addEventListener('click', () => {
          const clone = JSON.parse(JSON.stringify(qObj));
          clone.id = 'q-' + Date.now();
          quizQuestionsState.splice(idx + 1, 0, clone);
          renderQuizBuilder();
        });

        cardEl.querySelector('.btn-del-q')?.addEventListener('click', () => {
          if (quizQuestionsState.length <= 1) {
            alert('Minimal harus ada 1 pertanyaan dalam Quiz.');
            return;
          }
          quizQuestionsState.splice(idx, 1);
          renderQuizBuilder();
        });

        cardEl.querySelector('.q-required-toggle')?.addEventListener('change', (e) => {
          qObj.required = e.target.checked;
        });
      });

      updateQuizSummary();
    }

    function syncModalSplitLayout() {
      const typeVal = document.getElementById('itemType')?.value || 'Modul';
      const splitContainer = document.getElementById('modalSplitContainer');
      if (!splitContainer) return;

      if (typeVal === 'Quiz') {
        splitContainer.classList.add('quiz-mode');
        if (!quizQuestionsState.length) {
          quizQuestionsState = [createDefaultQuestion()];
        }
        renderQuizBuilder();
      } else {
        splitContainer.classList.remove('quiz-mode');
      }
    }

    document.addEventListener('DOMContentLoaded', () => {
      const savedTheme = localStorage.getItem('lms_theme');
      if (savedTheme === 'dark') document.documentElement.setAttribute('data-theme', 'dark');

      document.getElementById('themeToggleBtn')?.addEventListener('click', () => {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        if (!isDark) {
          document.documentElement.setAttribute('data-theme', 'dark');
          localStorage.setItem('lms_theme', 'dark');
        } else {
          document.documentElement.removeAttribute('data-theme');
          localStorage.setItem('lms_theme', 'light');
        }
      });

      document.getElementById('menuToggleBtn')?.addEventListener('click', () => {
        document.getElementById('sidebar')?.classList.toggle('open');
      });

      document.getElementById('logoutBtn')?.addEventListener('click', () => {
        localStorage.removeItem('lms_role');
        localStorage.removeItem('lms_user');
        localStorage.removeItem('user');
        window.location.href = '../../index.html';
      });

      const savedName = localStorage.getItem('lms_user') || 'Erwin Pebriansyah';
      document.getElementById('userDisplayName').textContent = savedName;
      document.getElementById('userInitial').textContent = savedName.charAt(0).toUpperCase();

      const allClasses = getAllClasses();
      const sidebarList = document.getElementById('sidebarClassList');
      if (sidebarList) {
        sidebarList.innerHTML = allClasses.map((c) => `
          <a href="c-mengajar.html?kelasId=${encodeURIComponent(c.id)}" class="course-nav-item">
            <div class="course-avatar">${String(c.name || 'K').charAt(0).toUpperCase()}</div>
            <div class="course-nav-meta">
              <b>${c.name}</b>
              <small>${c.code || 'TRPL 2024'}</small>
            </div>
          </a>
        `).join('');
      }

      // Event Modal Split & Upload File
      document.getElementById('itemType')?.addEventListener('change', syncModalSplitLayout);

      document.getElementById('addQuestionBtn')?.addEventListener('click', () => {
        quizQuestionsState.push(createDefaultQuestion());
        renderQuizBuilder();
      });

      const fileInput = document.getElementById('itemFileInput');
      const fileNameLabel = document.getElementById('itemFileNameLabel');
      const clearFileBtn = document.getElementById('clearFileBtn');

      fileInput?.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;

        const sizeKb = Math.max(1, Math.round(file.size / 1024));
        fileNameLabel.textContent = `${file.name} (${sizeKb} KB)`;
        clearFileBtn.style.display = 'inline-block';

        if (file.size <= 1.5 * 1024 * 1024) {
          const reader = new FileReader();
          reader.onload = () => {
            currentAttachment = {
              name: file.name,
              sizeKb,
              type: file.type,
              dataUrl: reader.result
            };
          };
          reader.readAsDataURL(file);
        } else {
          currentAttachment = {
            name: file.name,
            sizeKb,
            type: file.type,
            dataUrl: ''
          };
        }
      });

      clearFileBtn?.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        currentAttachment = null;
        if (fileInput) fileInput.value = '';
        fileNameLabel.textContent = 'Pilih file jika ada (PDF, DOCX, PPT, ZIP, Gambar)...';
        clearFileBtn.style.display = 'none';
      });

      const params = new URLSearchParams(window.location.search);
      const kelasId = params.get('kelasId');
      const mkSlug = params.get('mk');
      const activeClass = findClassByParam(kelasId, mkSlug);
      const mainContent = document.getElementById('mainContent');

      if (!activeClass) {
        document.getElementById('breadcrumbClassName').textContent = 'Daftar Kelas';
        mainContent.innerHTML = `
          <div style="margin-bottom:18px;">
            <h1 style="font-family:'Plus Jakarta Sans',sans-serif;font-size:24px;font-weight:800;color:var(--navy);">Kelas & Mata Kuliah Diampu</h1>
            <p style="font-size:13.5px;color:var(--text-muted);">Pilih kelas untuk masuk ke ruang kelas dan mengelola konten perkuliahan.</p>
          </div>
          <div class="all-classes-grid">
            ${allClasses.map((c) => `
              <div class="mini-class-card">
                <div class="mini-class-head">
                  <h3>${c.name}</h3>
                  <span>${c.courseCode || 'MK'} · ${c.code || 'TRPL 2024'}</span>
                </div>
                <div class="mini-class-body">
                  <span style="font-size:12.5px;color:var(--text-muted);">${c.students || 0} Mahasiswa</span>
                  <a href="c-mengajar.html?kelasId=${encodeURIComponent(c.id)}" style="font-size:12.5px;font-weight:700;color:var(--blue-primary);text-decoration:none;">MASUK KELAS →</a>
                </div>
              </div>
            `).join('')}
          </div>
        `;
        return;
      }

      document.getElementById('breadcrumbClassName').textContent = activeClass.name;
      document.title = `${activeClass.name} | Ruang Kelas Dosen`;

      let currentFilter = 'Semua';

      const getClassItemsList = () => {
        const store = readObj(CLASS_ITEMS_KEY);
        if (!Array.isArray(store[activeClass.id])) {
          store[activeClass.id] = [
            {
              id: 'itm-init-1',
              type: 'Modul',
              title: 'Pertemuan 1 — Pengenalan Modul, Silabus & Kontrak Kuliah',
              description: 'Silakan pelajari silabus dan panduan praktikum kelas sebelum pertemuan berikutnya.',
              deadlineRaw: '',
              note: 'Tanpa batas waktu'
            }
          ];
          localStorage.setItem(CLASS_ITEMS_KEY, JSON.stringify(store));
        }
        return store[activeClass.id];
      };

      const renderWorkspace = () => {
        const items = getClassItemsList();
        const filtered = currentFilter === 'Semua'
          ? items
          : items.filter((it) => String(it.type).toLowerCase() === currentFilter.toLowerCase());

        mainContent.innerHTML = `
          <div class="back-row">
            <a href="a-dashboard.html" class="back-link">← Kembali ke Dashboard Dosen</a>
            <div class="class-action-bar">
              <button type="button" class="btn-add-plus" id="openAddItemBtn" title="Tambah Konten Baru" aria-label="Tambah Konten Baru">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
              </button>

              <div class="kebab-wrap">
                <button type="button" class="btn-kebab" id="classMenuBtn" title="Opsi Kelas" aria-label="Opsi Kelas">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <circle cx="12" cy="5" r="2"></circle>
                    <circle cx="12" cy="12" r="2"></circle>
                    <circle cx="12" cy="19" r="2"></circle>
                  </svg>
                </button>
                <div class="kebab-dropdown" id="classMenuDropdown">
                  <button type="button" class="kebab-item" id="openEditClassBtn">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                    <span>Edit Kelas</span>
                  </button>
                  <button type="button" class="kebab-item danger" id="deleteThisClassBtn">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>
                    <span>Hapus Kelas</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <section class="class-hero-banner">
            <div>
              <span class="class-hero-badge">${activeClass.code || 'TRPL 2024'} · ${activeClass.courseCode || 'KELAS AKTIF'}</span>
              <h1 class="class-hero-title">${activeClass.name}</h1>
              <p class="class-hero-desc">Kelola modul, quiz, keterlambatan, dan diskusi untuk kelas ${activeClass.name}.</p>
            </div>
            <div class="class-hero-meta">
              <small>Dosen Pengampu</small>
              <strong>${activeClass.teacher || savedName}</strong>
              <small>${activeClass.students || 0} Mahasiswa Terdaftar</small>
            </div>
          </section>

          <div class="filter-toolbar">
            <div>
              <select class="filter-select" id="typeFilterSelect">
                <option value="Semua" ${currentFilter === 'Semua' ? 'selected' : ''}>Filter: Semua (${items.length})</option>
                <option value="Modul" ${currentFilter === 'Modul' ? 'selected' : ''}>Modul</option>
                <option value="Quiz" ${currentFilter === 'Quiz' ? 'selected' : ''}>Quiz</option>
                <option value="Keterlambatan" ${currentFilter === 'Keterlambatan' ? 'selected' : ''}>Keterlambatan</option>
                <option value="Diskusi" ${currentFilter === 'Diskusi' ? 'selected' : ''}>Diskusi</option>
              </select>
            </div>
            <span class="filter-count">Menampilkan ${filtered.length} daftar</span>
          </div>

          <div class="stream-list">
            ${filtered.map((it) => {
              const typeNormalized = String(it.type || 'Modul');
              const lower = typeNormalized.toLowerCase();
              const pillClass = lower === 'quiz'
                ? 'quiz'
                : lower === 'keterlambatan'
                  ? 'keterlambatan'
                  : lower === 'diskusi'
                    ? 'diskusi'
                    : 'modul';
              const deadlineDisplay = it.deadlineRaw
                ? formatIndonesianDate(it.deadlineRaw)
                : (it.note || 'Tanpa batas waktu');

              const quizInfo = it.quizConfig
                ? `<span class="quiz-meta-badge">${(it.quizConfig.questions || []).length} Soal · ${it.quizConfig.durationMinutes > 0 ? it.quizConfig.durationMinutes + ' Menit' : 'Tanpa Timer'} · ${it.quizConfig.showScoreAfter === 'show' ? 'Nilai Langsung Keluar' : 'Nilai Disembunyikan'}</span>`
                : '';

              const fileInfo = it.attachment && it.attachment.name
                ? (it.attachment.dataUrl
                    ? `<a href="${it.attachment.dataUrl}" download="${it.attachment.name}" class="file-badge">📎 ${it.attachment.name}</a>`
                    : `<span class="file-badge">📎 ${it.attachment.name}</span>`)
                : '';

              return `
                <article class="stream-item">
                  <div class="stream-main">
                    <span class="type-pill ${pillClass}">${typeNormalized}</span>
                    <div>
                      <div class="stream-title">${it.title}</div>
                      ${it.description ? `<div class="stream-desc">${it.description}</div>` : ''}
                      <div class="stream-meta">
                        <span class="${it.deadlineRaw ? 'deadline-text' : ''}">${deadlineDisplay}</span>
                        ${quizInfo}
                        ${fileInfo}
                      </div>
                    </div>
                  </div>
                  <div class="stream-right">
                    <div class="kebab-wrap">
                      <button type="button" class="btn-kebab item-kebab-btn" title="Opsi Item" aria-label="Opsi Item">
                        <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                          <circle cx="12" cy="5" r="2"></circle>
                          <circle cx="12" cy="12" r="2"></circle>
                          <circle cx="12" cy="19" r="2"></circle>
                        </svg>
                      </button>
                      <div class="kebab-dropdown">
                        <button type="button" class="kebab-item btn-edit-item" data-item-id="${it.id}">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                          <span>Edit</span>
                        </button>
                        <button type="button" class="kebab-item danger btn-delete-item" data-item-id="${it.id}">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>
                          <span>Hapus</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              `;
            }).join('')}
          </div>
        `;

        document.getElementById('typeFilterSelect')?.addEventListener('change', (e) => {
          currentFilter = e.target.value;
          renderWorkspace();
        });

        document.getElementById('classMenuBtn')?.addEventListener('click', (e) => {
          e.stopPropagation();
          const dd = document.getElementById('classMenuDropdown');
          const willOpen = !dd.classList.contains('open');
          closeAllDropdowns();
          if (willOpen) dd.classList.add('open');
        });

        mainContent.querySelectorAll('.item-kebab-btn').forEach((btn) => {
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const dd = btn.nextElementSibling;
            const willOpen = !dd.classList.contains('open');
            closeAllDropdowns();
            if (willOpen) dd.classList.add('open');
          });
        });

        // Buka modal Tambah (+)
        document.getElementById('openAddItemBtn')?.addEventListener('click', () => {
          document.getElementById('itemModalHeading').textContent = 'Tambah Konten Kelas';
          document.getElementById('editingItemId').value = '';
          document.getElementById('itemType').value = 'Modul';
          document.getElementById('itemTitle').value = '';
          document.getElementById('itemDescription').value = '';
          document.getElementById('itemDeadline').value = '';
          document.getElementById('quizDurationMinutes').value = '30';
          document.getElementById('quizShowPoints').value = 'show';
          document.getElementById('quizShowScoreAfter').value = 'show';

          currentAttachment = null;
          if (fileInput) fileInput.value = '';
          fileNameLabel.textContent = 'Pilih file jika ada (PDF, DOCX, PPT, ZIP, Gambar)...';
          clearFileBtn.style.display = 'none';

          quizQuestionsState = [createDefaultQuestion()];
          syncModalSplitLayout();
          document.getElementById('itemModal').classList.add('active');
          document.getElementById('itemTitle')?.focus();
        });

        // Edit Item
        mainContent.querySelectorAll('.btn-edit-item').forEach((btn) => {
          btn.addEventListener('click', () => {
            closeAllDropdowns();
            const itemId = btn.getAttribute('data-item-id');
            const target = getClassItemsList().find((x) => String(x.id) === String(itemId));
            if (!target) return;

            document.getElementById('itemModalHeading').textContent = 'Edit Konten Kelas';
            document.getElementById('editingItemId').value = target.id;
            document.getElementById('itemType').value = ['Modul', 'Quiz', 'Keterlambatan', 'Diskusi'].includes(target.type)
              ? target.type
              : 'Modul';
            document.getElementById('itemTitle').value = target.title || '';
            document.getElementById('itemDescription').value = target.description || '';
            document.getElementById('itemDeadline').value = target.deadlineRaw || '';

            currentAttachment = target.attachment || null;
            if (currentAttachment && currentAttachment.name) {
              fileNameLabel.textContent = `${currentAttachment.name} (${currentAttachment.sizeKb || 0} KB)`;
              clearFileBtn.style.display = 'inline-block';
            } else {
              fileNameLabel.textContent = 'Pilih file jika ada (PDF, DOCX, PPT, ZIP, Gambar)...';
              clearFileBtn.style.display = 'none';
            }

            if (target.quizConfig) {
              document.getElementById('quizDurationMinutes').value = target.quizConfig.durationMinutes ?? 30;
              document.getElementById('quizShowPoints').value = target.quizConfig.showPoints || 'show';
              document.getElementById('quizShowScoreAfter').value = target.quizConfig.showScoreAfter || 'show';
              quizQuestionsState = Array.isArray(target.quizConfig.questions) && target.quizConfig.questions.length
                ? JSON.parse(JSON.stringify(target.quizConfig.questions))
                : [createDefaultQuestion()];
            } else {
              document.getElementById('quizDurationMinutes').value = '30';
              document.getElementById('quizShowPoints').value = 'show';
              document.getElementById('quizShowScoreAfter').value = 'show';
              quizQuestionsState = [createDefaultQuestion()];
            }

            syncModalSplitLayout();
            document.getElementById('itemModal').classList.add('active');
          });
        });

        // Hapus Item
        mainContent.querySelectorAll('.btn-delete-item').forEach((btn) => {
          btn.addEventListener('click', () => {
            closeAllDropdowns();
            const itemId = btn.getAttribute('data-item-id');
            const store = readObj(CLASS_ITEMS_KEY);
            store[activeClass.id] = getClassItemsList().filter((x) => String(x.id) !== String(itemId));
            localStorage.setItem(CLASS_ITEMS_KEY, JSON.stringify(store));
            renderWorkspace();
          });
        });

        // Edit Kelas
        document.getElementById('openEditClassBtn')?.addEventListener('click', () => {
          closeAllDropdowns();
          document.getElementById('editName').value = activeClass.name || '';
          document.getElementById('editCourseCode').value = activeClass.courseCode || '';
          document.getElementById('editCode').value = activeClass.code || '';
          document.getElementById('editStudents').value = activeClass.students || 0;
          document.getElementById('editModal').classList.add('active');
        });

        // Hapus Kelas
        document.getElementById('deleteThisClassBtn')?.addEventListener('click', () => {
          closeAllDropdowns();
          if (!confirm(`Hapus kelas "${activeClass.name}"?`)) return;

          const hidden = readArr(HIDDEN_CLASSES_KEY);
          if (!hidden.map(String).includes(String(activeClass.id))) {
            hidden.push(String(activeClass.id));
            localStorage.setItem(HIDDEN_CLASSES_KEY, JSON.stringify(hidden));
          }

          const nextCustom = readArr(CUSTOM_CLASSES_KEY).filter((c) => String(c.id) !== String(activeClass.id));
          localStorage.setItem(CUSTOM_CLASSES_KEY, JSON.stringify(nextCustom));
          window.location.href = 'a-dashboard.html';
        });
      };

      document.getElementById('closeItemModal')?.addEventListener('click', () => {
        document.getElementById('itemModal').classList.remove('active');
      });

      document.getElementById('saveItemBtn')?.addEventListener('click', () => {
        const editingId = document.getElementById('editingItemId').value;
        const type = document.getElementById('itemType').value;
        const title = document.getElementById('itemTitle').value.trim();
        const description = document.getElementById('itemDescription').value.trim();
        const deadlineRaw = document.getElementById('itemDeadline').value;

        if (!title) {
          alert('Judul wajib diisi.');
          return;
        }

        let quizConfig = null;
        if (type === 'Quiz') {
          const validQuestions = quizQuestionsState.filter((q) => (q.question || '').trim() !== '');
          if (!validQuestions.length) {
            alert('Isi minimal 1 pertanyaan pada panel Quiz di sebelah kanan.');
            return;
          }
          quizConfig = {
            durationMinutes: parseInt(document.getElementById('quizDurationMinutes').value, 10) || 0,
            showPoints: document.getElementById('quizShowPoints').value,
            showScoreAfter: document.getElementById('quizShowScoreAfter').value,
            questions: validQuestions
          };
        }

        const formattedDeadline = deadlineRaw ? formatIndonesianDate(deadlineRaw) : 'Tanpa batas waktu';
        const store = readObj(CLASS_ITEMS_KEY);
        const list = getClassItemsList();

        const payload = {
          type,
          title,
          description,
          attachment: currentAttachment,
          deadlineRaw,
          note: formattedDeadline,
          quizConfig
        };

        if (editingId) {
          store[activeClass.id] = list.map((it) =>
            String(it.id) === String(editingId) ? { ...it, ...payload } : it
          );
        } else {
          store[activeClass.id] = [
            { id: 'itm-' + Date.now(), ...payload },
            ...list
          ];
        }

        localStorage.setItem(CLASS_ITEMS_KEY, JSON.stringify(store));
        document.getElementById('itemModal').classList.remove('active');
        renderWorkspace();
      });

      document.getElementById('closeEditModal')?.addEventListener('click', () => {
        document.getElementById('editModal').classList.remove('active');
      });

      document.getElementById('saveEditBtn')?.addEventListener('click', () => {
        const name = document.getElementById('editName').value.trim();
        const courseCode = document.getElementById('editCourseCode').value.trim();
        const code = document.getElementById('editCode').value.trim();
        const students = parseInt(document.getElementById('editStudents').value, 10) || 0;

        if (!name) {
          alert('Nama kelas tidak boleh kosong.');
          return;
        }

        activeClass.name = name;
        activeClass.courseCode = courseCode;
        activeClass.code = code;
        activeClass.students = students;

        const custom = readArr(CUSTOM_CLASSES_KEY);
        const idx = custom.findIndex((c) => String(c.id) === String(activeClass.id));
        if (idx >= 0) {
          custom[idx] = { ...custom[idx], ...activeClass };
        } else {
          custom.unshift(activeClass);
        }
        localStorage.setItem(CUSTOM_CLASSES_KEY, JSON.stringify(custom));
        document.getElementById('editModal').classList.remove('active');
        renderWorkspace();
      });

      renderWorkspace();
    });