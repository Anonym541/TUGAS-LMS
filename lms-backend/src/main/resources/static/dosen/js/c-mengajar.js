    const CUSTOM_CLASSES_KEY = 'lms_custom_classes_v1';
    const HIDDEN_CLASSES_KEY = 'lms_hidden_classes_v1';
    const CLASS_ITEMS_KEY = 'lms_class_items_v1';
    const SUBMISSIONS_FALLBACK_KEY = 'lms_submissions_v1';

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

    function escapeHtml(str) {
      return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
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

    // Membaca data pengumpulan mahasiswa dari berbagai kemungkinan key localStorage di f-kelas.js
    function collectItemSubmissions(classId, itemId) {
      const results = [];
      const seenSignatures = new Set();

      const pushNormalized = (rawEntry, storageKey, locator) => {
        if (!rawEntry || typeof rawEntry !== 'object') return;
        const entryItemId = rawEntry.pertemuanId || rawEntry.itemId || rawEntry.taskId || rawEntry.modulId || locator.itemId;
        const entryClassId = rawEntry.kelasId || rawEntry.classId || locator.classId;

        if (entryItemId && String(entryItemId) !== String(itemId)) return;
        if (entryClassId && String(entryClassId) !== String(classId)) return;

        // Kumpulkan lampiran (bisa berupa array files/attachments/links atau single link/url/file)
        const attachments = [];
        const rawList = rawEntry.files || rawEntry.attachments || rawEntry.items || rawEntry.lampiran;
        if (Array.isArray(rawList)) {
          rawList.forEach((f) => {
            if (!f) return;
            if (typeof f === 'string') {
              attachments.push({ title: f, url: f, type: 'LINK' });
            } else {
              attachments.push({
                title: f.title || f.name || f.label || f.url || 'Lampiran',
                url: f.url || f.dataUrl || f.href || '#',
                type: f.type || f.kind || 'FILE'
              });
            }
          });
        }
        if (attachments.length === 0 && (rawEntry.url || rawEntry.link || rawEntry.dataUrl || rawEntry.fileName)) {
          attachments.push({
            title: rawEntry.fileTitle || rawEntry.title || rawEntry.fileName || rawEntry.url || rawEntry.link || 'Lampiran',
            url: rawEntry.url || rawEntry.link || rawEntry.dataUrl || '#',
            type: rawEntry.fileType || (rawEntry.url || rawEntry.link ? 'LINK' : 'FILE')
          });
        }

        const studentName = rawEntry.namaMahasiswa || rawEntry.studentName || rawEntry.mahasiswa || rawEntry.userName || 'Mahasiswa';
        const status = rawEntry.status || (attachments.length > 0 || rawEntry.submittedAt || rawEntry.answerText ? 'Diserahkan' : '');
        if (!status && attachments.length === 0 && !rawEntry.answerText) return;

        const sig = `${studentName}|${rawEntry.submittedAt || ''}|${attachments.map((a) => a.url).join(',')}`;
        if (seenSignatures.has(sig)) return;
        seenSignatures.add(sig);

        results.push({
          storageKey,
          locator,
          raw: rawEntry,
          studentName,
          nim: rawEntry.nim || rawEntry.studentNim || '',
          status: status || 'Diserahkan',
          submittedAt: rawEntry.submittedAt || rawEntry.updatedAt || rawEntry.waktu || '',
          answerText: rawEntry.answerText || rawEntry.catatan || rawEntry.jawaban || '',
          attachments,
          grade: rawEntry.grade ?? rawEntry.nilai ?? ''
        });
      };

      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (!key) continue;
        if (!/(submi|tugas|serah|kumpul|jawaban|quiz_attempt)/i.test(key)) continue;

        let parsed;
        try {
          parsed = JSON.parse(localStorage.getItem(key) || 'null');
        } catch (_) {
          continue;
        }
        if (!parsed) continue;

        if (Array.isArray(parsed)) {
          parsed.forEach((entry, idx) => {
            pushNormalized(entry, key, { mode: 'array', index: idx });
          });
        } else if (typeof parsed === 'object') {
          // Format 1: { "itm-123": { ... } } atau { "cls-123_itm-456": { ... } }
          Object.entries(parsed).forEach(([k1, v1]) => {
            if (!v1 || typeof v1 !== 'object') return;
            if (String(k1) === String(itemId) || k1.endsWith(`_${itemId}`) || k1.endsWith(`:${itemId}`)) {
              if (Array.isArray(v1)) {
                v1.forEach((sub, idx) => pushNormalized(sub, key, { mode: 'nested-array', k1, index: idx, itemId }));
              } else {
                pushNormalized(v1, key, { mode: 'map-1', k1, itemId });
              }
            } else if (String(k1) === String(classId) && !Array.isArray(v1)) {
              // Format 2: { "cls-123": { "itm-456": { ... } } }
              Object.entries(v1).forEach(([k2, v2]) => {
                if (String(k2) === String(itemId) && v2 && typeof v2 === 'object') {
                  if (Array.isArray(v2)) {
                    v2.forEach((sub, idx) => pushNormalized(sub, key, { mode: 'nested-2-array', k1, k2, index: idx, classId, itemId }));
                  } else {
                    pushNormalized(v2, key, { mode: 'map-2', k1, k2, classId, itemId });
                  }
                }
              });
            }
          });
        }
      }

      return results;
    }

    function saveSubmissionGrade(subRecord, newGrade) {
      const { storageKey, locator } = subRecord;
      try {
        const parsed = JSON.parse(localStorage.getItem(storageKey) || 'null');
        if (!parsed) return false;

        if (locator.mode === 'array' && Array.isArray(parsed) && parsed[locator.index]) {
          parsed[locator.index].nilai = newGrade;
          parsed[locator.index].grade = newGrade;
        } else if (locator.mode === 'nested-array' && Array.isArray(parsed[locator.k1])) {
          parsed[locator.k1][locator.index].nilai = newGrade;
          parsed[locator.k1][locator.index].grade = newGrade;
        } else if (locator.mode === 'map-1' && parsed[locator.k1]) {
          parsed[locator.k1].nilai = newGrade;
          parsed[locator.k1].grade = newGrade;
        } else if (locator.mode === 'nested-2-array' && parsed[locator.k1] && Array.isArray(parsed[locator.k1][locator.k2])) {
          parsed[locator.k1][locator.k2][locator.index].nilai = newGrade;
          parsed[locator.k1][locator.k2][locator.index].grade = newGrade;
        } else if (locator.mode === 'map-2' && parsed[locator.k1] && parsed[locator.k1][locator.k2]) {
          parsed[locator.k1][locator.k2].nilai = newGrade;
          parsed[locator.k1][locator.k2].grade = newGrade;
        }

        localStorage.setItem(storageKey, JSON.stringify(parsed));
        return true;
      } catch (_) {
        return false;
      }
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

      // Modal Lihat Pengumpulan & Input Nilai
      const openSubmissionModal = (itemObj) => {
        const modal = document.getElementById('submissionModal');
        const titleEl = document.getElementById('submissionModalTitle');
        const listEl = document.getElementById('submissionListContainer');
        if (!modal || !titleEl || !listEl) return;

        titleEl.textContent = `${itemObj.type || 'Konten'} — ${itemObj.title}`;
        const submissions = collectItemSubmissions(activeClass.id, itemObj.id);

        if (submissions.length === 0) {
          listEl.innerHTML = `
            <div style="text-align:center;padding:28px 16px;border:1px dashed rgba(148,163,184,0.4);border-radius:12px;color:var(--text-muted);font-size:13.5px;">
              Belum ada mahasiswa yang menyerahkan tugas/lampiran pada item ini.
            </div>
          `;
        } else {
          listEl.innerHTML = submissions.map((sub, idx) => {
            const linksHtml = sub.attachments.length > 0
              ? sub.attachments.map((att) => `
                  <a href="${escapeHtml(att.url)}" target="_blank" rel="noopener noreferrer"
                     style="display:inline-flex;align-items:center;gap:6px;padding:6px 11px;border-radius:8px;background:rgba(37,99,235,0.1);color:var(--blue-primary);font-size:12.5px;font-weight:600;text-decoration:none;word-break:break-all;">
                    <span>${att.type === 'LINK' ? '🔗' : '📎'}</span>
                    <span>${escapeHtml(att.title)}</span>
                  </a>
                `).join('')
              : '<span style="font-size:12px;color:var(--text-muted);">Tidak ada file/link terlampir.</span>';

            return `
              <div style="border:1px solid rgba(148,163,184,0.28);border-radius:12px;padding:14px;display:flex;justify-content:space-between;align-items:flex-start;gap:14px;flex-wrap:wrap;">
                <div style="flex:1;min-width:220px;">
                  <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                    <strong style="font-size:14px;">${escapeHtml(sub.studentName)}</strong>
                    ${sub.nim ? `<span style="font-size:11.5px;color:var(--text-muted);">(${escapeHtml(sub.nim)})</span>` : ''}
                    <span style="font-size:11px;font-weight:700;padding:2px 8px;border-radius:999px;background:rgba(22,163,74,0.14);color:#16a34a;">
                      ${escapeHtml(sub.status)}
                    </span>
                  </div>
                  ${sub.submittedAt ? `<div style="font-size:11.5px;color:var(--text-muted);margin-top:3px;">Dikirim: ${escapeHtml(sub.submittedAt)}</div>` : ''}
                  ${sub.answerText ? `<p style="font-size:13px;margin:8px 0 0;padding:8px 10px;border-radius:8px;background:rgba(148,163,184,0.1);">${escapeHtml(sub.answerText)}</p>` : ''}
                  <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;">
                    ${linksHtml}
                  </div>
                </div>

                <div style="display:flex;align-items:center;gap:8px;">
                  <input type="number" min="0" max="100" value="${escapeHtml(sub.grade)}" placeholder="Nilai"
                         class="sub-grade-input" data-sub-idx="${idx}"
                         style="width:76px;padding:7px 9px;border:1px solid rgba(148,163,184,0.4);border-radius:8px;font-size:13px;">
                  <button type="button" class="btn-primary btn-save-sub-grade" data-sub-idx="${idx}" style="padding:7px 12px;font-size:12.5px;">
                    Nilai
                  </button>
                </div>
              </div>
            `;
          }).join('');

          listEl.querySelectorAll('.btn-save-sub-grade').forEach((btn) => {
            btn.addEventListener('click', () => {
              const idx = parseInt(btn.getAttribute('data-sub-idx'), 10);
              const input = listEl.querySelector(`.sub-grade-input[data-sub-idx="${idx}"]`);
              const val = input ? input.value.trim() : '';
              if (saveSubmissionGrade(submissions[idx], val)) {
                btn.textContent = 'Tersimpan ✓';
                setTimeout(() => { btn.textContent = 'Nilai'; }, 1500);
                renderWorkspace();
              } else {
                alert('Gagal menyimpan nilai ke penyimpanan lokal.');
              }
            });
          });
        }

        modal.classList.add('active');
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

              const subCount = collectItemSubmissions(activeClass.id, it.id).length;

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
                  <div class="stream-right" style="display:flex;align-items:center;gap:8px;">
                    <button type="button" class="btn-secondary btn-view-submissions" data-item-id="${it.id}"
                            style="padding:6px 11px;font-size:12px;font-weight:600;border-radius:8px;white-space:nowrap;">
                      Pengumpulan (${subCount})
                    </button>

                    <div class="kebab-wrap">
                      <button type="button" class="btn-kebab item-kebab-btn" title="Opsi Item" aria-label="Opsi Item">
                        <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                          <circle cx="12" cy="5" r="2"></circle>
                          <circle cx="12" cy="12" r="2"></circle>
                          <circle cx="12" cy="19" r="2"></circle>
                        </svg>
                      </button>
                      <div class="kebab-dropdown">
                        <button type="button" class="kebab-item btn-view-submissions" data-item-id="${it.id}">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                          <span>Lihat Pengumpulan</span>
                        </button>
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

        // Lihat Pengumpulan Mahasiswa
        mainContent.querySelectorAll('.btn-view-submissions').forEach((btn) => {
          btn.addEventListener('click', () => {
            closeAllDropdowns();
            const itemId = btn.getAttribute('data-item-id');
            const target = getClassItemsList().find((x) => String(x.id) === String(itemId));
            if (target) openSubmissionModal(target);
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

      document.getElementById('closeSubmissionModal')?.addEventListener('click', () => {
        document.getElementById('submissionModal').classList.remove('active');
      });

      document.getElementById('closeSubmissionModalTop')?.addEventListener('click', () => {
        document.getElementById('submissionModal').classList.remove('active');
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
