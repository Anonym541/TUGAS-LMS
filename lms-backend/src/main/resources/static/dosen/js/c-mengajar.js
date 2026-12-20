    const CUSTOM_CLASSES_KEY = 'lms_custom_classes_v1';
    const HIDDEN_CLASSES_KEY = 'lms_hidden_classes_v1';
    const CLASS_ITEMS_KEY = 'lms_class_items_v1';
    const API_BASE_URL = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
      ? 'http://localhost:8080'
      : 'https://special-fiesta-7v5grpjv7rpx3pp54-8080.app.github.dev';

    // Daftar akun mahasiswa asli dari database TiDB & cache kiriman tugas dari backend
    let REAL_STUDENTS_ROSTER = [];
    let BACKEND_SUBMISSIONS_CACHE = [];

    const DEFAULT_CLASSES = [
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

    function extractYouTubeId(url) {
      const m = String(url || '').match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/i);
      return m ? m[1] : null;
    }

    function formatDescriptionWithLinks(rawText) {
      const safe = escapeHtml(rawText || 'Tidak ada deskripsi tambahan.');
      const urlRegex = /(https?:\/\/[^\s<]+)/gi;
      const ytIds = [];

      const linkedText = safe.replace(urlRegex, (rawUrl) => {
        const cleanUrl = rawUrl.replace(/[.,);!?]+$/, '');
        const trailing = rawUrl.slice(cleanUrl.length);
        const ytId = extractYouTubeId(cleanUrl);
        if (ytId && !ytIds.includes(ytId)) ytIds.push(ytId);
        return `<a href="${cleanUrl}" target="_blank" rel="noopener noreferrer" style="color:#2563eb;font-weight:600;text-decoration:underline;word-break:break-all;">${cleanUrl}</a>${trailing}`;
      });
      

      const ytEmbedsHtml = ytIds.map((id) => `
        <div style="margin-top:14px;width:100%;border-radius:12px;overflow:hidden;border:1px solid #dbe4f0;box-shadow:0 4px 14px rgba(15,23,42,0.08);background:#000;">
          <div style="position:relative;padding-bottom:56.25%;height:0;">
            <iframe
              src="https://www.youtube.com/embed/${id}"
              title="YouTube Video"
              style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen>
            </iframe>
          </div>
        </div>
      `).join('');

      return `${linkedText}${ytEmbedsHtml}`;
    }

    function renderFileIcon(typeOrName) {
      const raw = String(typeOrName || '').toUpperCase();
      const ext = raw.includes('.') ? raw.split('.').pop() : raw;

      if (ext.includes('PDF')) {
        return `<span style="display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:7px;background:#fef2f2;border:1px solid #fecaca;flex-shrink:0;" title="PDF">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" fill="#ef4444" stroke="#b91c1c" stroke-width="1.2"/>
            <polyline points="14 2 14 8 20 8" fill="#fca5a5"/>
            <text x="12" y="17.2" text-anchor="middle" fill="#ffffff" font-size="6.2" font-weight="800" font-family="Arial,sans-serif">PDF</text>
          </svg>
        </span>`;
      }
      if (['JPG', 'JPEG', 'PNG', 'WEBP', 'GIF'].some((t) => ext.includes(t))) {
        return `<span style="display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:7px;background:#ecfdf5;border:1px solid #a7f3d0;flex-shrink:0;" title="Gambar">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="4" width="18" height="16" rx="2.5" fill="#10b981" stroke="#047857" stroke-width="1.2"/>
            <circle cx="8.5" cy="9" r="1.8" fill="#fef08a"/>
            <path d="M21 15l-5-5-9 10h12a2 2 0 0 0 2-2v-3z" fill="#047857"/>
          </svg>
        </span>`;
      }
      if (['DOC', 'DOCX'].some((t) => ext.includes(t))) {
        return `<span style="display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:7px;background:#eff6ff;border:1px solid #bfdbfe;flex-shrink:0;" title="Word">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" fill="#2563eb" stroke="#1d4ed8" stroke-width="1.2"/>
            <text x="12" y="17" text-anchor="middle" fill="#ffffff" font-size="7" font-weight="800" font-family="Arial,sans-serif">W</text>
          </svg>
        </span>`;
      }
      if (['XLS', 'XLSX', 'CSV'].some((t) => ext.includes(t))) {
        return `<span style="display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:7px;background:#f0fdf4;border:1px solid #bbf7d0;flex-shrink:0;" title="Spreadsheet">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" fill="#16a34a" stroke="#15803d" stroke-width="1.2"/>
            <text x="12" y="17" text-anchor="middle" fill="#ffffff" font-size="7" font-weight="800" font-family="Arial,sans-serif">X</text>
          </svg>
        </span>`;
      }
      if (['PPT', 'PPTX'].some((t) => ext.includes(t))) {
        return `<span style="display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:7px;background:#fff7ed;border:1px solid #fed7aa;flex-shrink:0;" title="PowerPoint">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" fill="#ea580c" stroke="#c2410c" stroke-width="1.2"/>
            <text x="12" y="17" text-anchor="middle" fill="#ffffff" font-size="7" font-weight="800" font-family="Arial,sans-serif">P</text>
          </svg>
        </span>`;
      }
      if (['ZIP', 'RAR', '7Z'].some((t) => ext.includes(t))) {
        return `<span style="display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:7px;background:#fefce8;border:1px solid #fde68a;flex-shrink:0;" title="Arsip">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" fill="#ca8a04" stroke="#a16207" stroke-width="1.2"/>
            <text x="12" y="17" text-anchor="middle" fill="#ffffff" font-size="5.8" font-weight="800" font-family="Arial,sans-serif">ZIP</text>
          </svg>
        </span>`;
      }
      return `<span style="font-size:10px;font-weight:800;padding:5px 7px;border-radius:6px;background:rgba(37,99,235,0.12);color:#2563eb;flex-shrink:0;">${escapeHtml(raw.slice(0, 4) || 'FILE')}</span>`;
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

    async function loadRealStudentsFromBackend() {
      try {
        const res = await fetch(`${API_BASE_URL}/api/lms/students`);
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data)) {
            REAL_STUDENTS_ROSTER = data.map((s) => ({
              id: s.id,
              name: s.nama || s.email || 'Mahasiswa',
              email: s.email || '-',
              nim: s.nim || ''
            }));
          }
        }
      } catch (err) {
        console.warn('Backend /api/lms/students belum terjangkau:', err);
      }
    }

    async function loadSubmissionsFromBackend(classId, itemId) {
      BACKEND_SUBMISSIONS_CACHE = [];
      try {
        const res = await fetch(
          `${API_BASE_URL}/api/lms/submissions/${encodeURIComponent(classId)}/${encodeURIComponent(itemId)}`
        );
        if (!res.ok) return;

        const rows = await res.json();
        if (!Array.isArray(rows)) return;

        BACKEND_SUBMISSIONS_CACHE = rows.map((row) => {
          let parsedAtts = [];
          try {
            const rawArr = JSON.parse(row.attachmentsJson || '[]');
            if (Array.isArray(rawArr)) {
              parsedAtts = rawArr.map((f) => ({
                title: f.title || f.name || f.url || 'Lampiran',
                url: f.url || f.dataUrl || '#',
                type: String(f.type || 'LINK').toUpperCase()
              }));
            }
          } catch (_) {
            parsedAtts = [];
          }

          return {
            backendId: row.id,
            studentName: row.studentName || row.studentEmail || 'Mahasiswa',
            email: row.studentEmail || '-',
            status: row.status || 'Diserahkan',
            submittedAt: row.submittedAt || 'Baru saja',
            timestamp: row.id || Date.now(),
            answerText: (() => {
              const txt = row.answerText || '';
              if (/quiz selesai/i.test(txt)) {
                const m = txt.match(/(\d+)\s*\/\s*(\d+)/);
                if (m && parseInt(m[2], 10) > 0) {
                  return `Nilai: ${Math.round((parseInt(m[1], 10) / parseInt(m[2], 10)) * 100)} / 100`;
                }
              }
              return txt;
            })(),
            attachments: parsedAtts,
            grade: (() => {
              if (row.grade !== null && row.grade !== undefined && String(row.grade).trim() !== '') {
                return String(row.grade);
              }
              const txt = row.answerText || '';
              const m = txt.match(/(\d+)\s*\/\s*(\d+)/);
              if (/quiz selesai/i.test(txt) && m && parseInt(m[2], 10) > 0) {
                return String(Math.round((parseInt(m[1], 10) / parseInt(m[2], 10)) * 100));
              }
              return '';
            })()
          };

        });
      } catch (err) {
        console.warn('Gagal memuat daftar pengumpulan dari backend:', err);
      }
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

    function collectItemSubmissions(classId, itemId) {
      const results = [];
      const seenSignatures = new Set();
      const ignoreKeys = new Set([CUSTOM_CLASSES_KEY, HIDDEN_CLASSES_KEY, CLASS_ITEMS_KEY, 'lms_theme']);

      const pushNormalized = (rawEntry, storageKey, locator) => {
        if (!rawEntry || typeof rawEntry !== 'object') return;
        const entryItemId = rawEntry.pertemuanId || rawEntry.itemId || rawEntry.taskId || rawEntry.modulId || locator.itemId;
        const entryClassId = rawEntry.kelasId || rawEntry.classId || locator.classId;
        if (!entryItemId || String(entryItemId) !== String(itemId)) return;
        if (entryClassId && String(entryClassId) !== String(classId)) return;

        const attachments = [];
        const rawList = rawEntry.files || rawEntry.attachments || rawEntry.items || rawEntry.lampiran || rawEntry.links;
        if (Array.isArray(rawList)) {
          rawList.forEach((f) => {
            if (!f) return;
            if (typeof f === 'string') {
              attachments.push({ title: f, url: f, type: 'LINK' });
            } else {
              attachments.push({
                title: f.title || f.name || f.label || f.url || 'Lampiran',
                url: f.url || f.dataUrl || f.href || '#',
                type: (f.type || f.kind || 'LINK').toUpperCase()
              });
            }
          });
        }

        if (attachments.length === 0 && (rawEntry.url || rawEntry.link || rawEntry.dataUrl || rawEntry.fileName)) {
          attachments.push({
            title: rawEntry.fileTitle || rawEntry.title || rawEntry.fileName || rawEntry.url || rawEntry.link || 'Lampiran',
            url: rawEntry.url || rawEntry.link || rawEntry.dataUrl || '#',
            type: (rawEntry.fileType || (rawEntry.url || rawEntry.link ? 'LINK' : 'FILE')).toUpperCase()
          });
        }

        const isSubmittedFlag =
          rawEntry.submitted === true ||
          String(rawEntry.status || '').toLowerCase().includes('serah') ||
          String(rawEntry.status || '').toLowerCase().includes('kumpul');
        if (!isSubmittedFlag && attachments.length === 0 && !rawEntry.answerText && !rawEntry.submittedAt) return;

        const fallbackEmail = localStorage.getItem('lms_email') || localStorage.getItem('email') || '';
        const fallbackName = localStorage.getItem('lms_user') || 'Mahasiswa';
        const email = rawEntry.email || rawEntry.studentEmail || rawEntry.userEmail || fallbackEmail || '-';
        const studentName = rawEntry.namaMahasiswa || rawEntry.studentName || rawEntry.mahasiswa || rawEntry.userName || rawEntry.nama || fallbackName;

        const sig = `${email.toLowerCase()}|${studentName.toLowerCase()}|${attachments.map((a) => a.url).join(',')}`;
        if (seenSignatures.has(sig)) return;
        seenSignatures.add(sig);

        results.push({
          storageKey,
          locator,
          studentName,
          email,
          nim: rawEntry.nim || rawEntry.studentNim || '',
          status: 'Sudah Kumpul',
          submittedAt: rawEntry.submittedAt || rawEntry.updatedAt || rawEntry.waktu || 'Hari ini',
          timestamp: rawEntry.timestamp || Date.now(),
          answerText: rawEntry.answerText || rawEntry.catatan || rawEntry.jawaban || '',
          attachments,
          grade: rawEntry.grade ?? rawEntry.nilai ?? ''
        });
      };

      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (!key || ignoreKeys.has(key)) continue;

        let parsed;
        try {
          parsed = JSON.parse(localStorage.getItem(key) || 'null');
        } catch (_) {
          continue;
        }
        if (!parsed || typeof parsed !== 'object') continue;

        if (Array.isArray(parsed)) {
          parsed.forEach((entry, idx) => pushNormalized(entry, key, { mode: 'array', index: idx }));
        } else {
          Object.entries(parsed).forEach(([k1, v1]) => {
            if (!v1 || typeof v1 !== 'object') return;
            if (String(k1) === String(itemId) || k1.endsWith(`_${itemId}`) || k1.endsWith(`:${itemId}`)) {
              if (Array.isArray(v1)) {
                v1.forEach((sub, idx) => pushNormalized(sub, key, { mode: 'nested-array', k1, index: idx, itemId }));
              } else {
                pushNormalized(v1, key, { mode: 'map-1', k1, itemId });
              }
            } else if (String(k1) === String(classId) && !Array.isArray(v1)) {
              Object.entries(v1).forEach(([k2, v2]) => {
                if ((String(k2) === String(itemId) || k2.endsWith(`_${itemId}`)) && v2 && typeof v2 === 'object') {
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

    async function saveSubmissionGrade(subRecord, newGrade) {
      // 1. Jika sudah ada di database (punya backendId), update nilainya langsung
      if (subRecord.backendId) {
        try {
          const res = await fetch(`${API_BASE_URL}/api/lms/submissions/${subRecord.backendId}/grade`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ grade: newGrade })
          });
          if (res.ok) {
            subRecord.grade = newGrade;
            return true;
          }
        } catch (err) {
          console.warn('Gagal menyimpan nilai ke backend:', err);
        }
      }

      // 2. Jika belum punya backendId (mahasiswa dinilai manual / data belum masuk DB),
      //    buat record submission baru di backend sekalian dengan nilainya
      if (typeof activeClass !== 'undefined' && activeClass && typeof activeItemId !== 'undefined' && activeItemId) {
        try {
          const res = await fetch(`${API_BASE_URL}/api/lms/submissions`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              classId: String(activeClass.id),
              itemId: String(activeItemId),
              studentName: subRecord.studentName || 'Mahasiswa',
              studentEmail: subRecord.email || '',
              status: subRecord.status && subRecord.status !== 'Belum Kumpul' ? subRecord.status : 'Diserahkan',
              submittedAt: subRecord.submittedAt || new Date().toLocaleString('id-ID'),
              answerText: subRecord.answerText || '',
              attachmentsJson: JSON.stringify(subRecord.attachments || []),
              grade: String(newGrade)
            })
          });
          if (res.ok) {
            const saved = await res.json();
            if (saved && saved.id) subRecord.backendId = saved.id;
            subRecord.grade = String(newGrade);
            return true;
          }
        } catch (err) {
          console.warn('Gagal membuat submission & nilai di backend:', err);
        }
      }

      // 3. Fallback localStorage jika backend benar-benar offline
      const { storageKey, locator } = subRecord;
      if (!storageKey || !locator) return false;
      try {
        const parsed = JSON.parse(localStorage.getItem(storageKey) || 'null');
        if (!parsed) return false;
        if (locator.mode === 'array' && Array.isArray(parsed) && parsed[locator.index]) {
          parsed[locator.index].grade = newGrade;
          localStorage.setItem(storageKey, JSON.stringify(parsed));
          return true;
        }
        if (locator.mode === 'object') {
          parsed.grade = newGrade;
          localStorage.setItem(storageKey, JSON.stringify(parsed));
          return true;
        }
        return false;
      } catch (_) {
        return false;
      }
    }


    function buildMergedStudentList(classObj, itemId) {
      const localSubs = collectItemSubmissions(classObj.id, itemId);
      const allSubmissions = [...BACKEND_SUBMISSIONS_CACHE];

      localSubs.forEach((loc) => {
        const alreadyInBackend = allSubmissions.some(
          (b) => b.email && loc.email && b.email.trim().toLowerCase() === loc.email.trim().toLowerCase()
        );
        if (!alreadyInBackend) allSubmissions.push(loc);
      });

      const merged = [];
      const matchedSubIndexes = new Set();

      REAL_STUDENTS_ROSTER.forEach((student) => {
        const subIdx = allSubmissions.findIndex((s, idx) =>
          !matchedSubIndexes.has(idx) &&
          (
            (s.email && student.email && s.email.trim().toLowerCase() === student.email.trim().toLowerCase()) ||
            String(s.studentName).trim().toLowerCase() === String(student.name).trim().toLowerCase()
          )
        );

        if (subIdx >= 0) {
          matchedSubIndexes.add(subIdx);
          merged.push({
            ...allSubmissions[subIdx],
            studentName: student.name,
            email: student.email,
            isSubmitted: true
          });
        } else {
          merged.push({
            studentName: student.name,
            email: student.email,
            status: 'Belum Kumpul',
            isSubmitted: false,
            submittedAt: '',
            timestamp: 0,
            attachments: [],
            grade: ''
          });
        }
      });

      allSubmissions.forEach((sub, idx) => {
        if (!matchedSubIndexes.has(idx)) {
          merged.unshift({
            ...sub,
            email: sub.email || '-',
            isSubmitted: true
          });
        }
      });

      return merged;
    }

    function closeAllDropdowns() {
      document.querySelectorAll('.kebab-dropdown.open').forEach((menu) => menu.classList.remove('open'));
    }

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.kebab-wrap')) closeAllDropdowns();
    });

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
                <small>Jawaban Esai Panjang</small>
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

        cardEl.querySelector('.q-question-input')?.addEventListener('input', (e) => { qObj.question = e.target.value; });
        cardEl.querySelector('.q-type-select')?.addEventListener('change', (e) => { qObj.qType = e.target.value; renderQuizBuilder(); });
        cardEl.querySelector('.q-img-file-input')?.addEventListener('change', (e) => {
          const file = e.target.files && e.target.files[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = () => { qObj.imageDataUrl = reader.result; renderQuizBuilder(); };
          reader.readAsDataURL(file);
        });
        cardEl.querySelector('.q-remove-img')?.addEventListener('click', () => { qObj.imageDataUrl = ''; renderQuizBuilder(); });
        cardEl.querySelectorAll('.q-option-radio').forEach((radio, oIdx) => {
          radio.addEventListener('change', () => { qObj.correctOptionIndex = oIdx; renderQuizBuilder(); });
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
            if (qObj.correctOptionIndex >= qObj.options.length) qObj.correctOptionIndex = Math.max(0, qObj.options.length - 1);
            renderQuizBuilder();
          });
        });
        cardEl.querySelector('.btn-add-option')?.addEventListener('click', () => { qObj.options.push(`Opsi ${qObj.options.length + 1}`); renderQuizBuilder(); });
        cardEl.querySelector('.q-essay-key')?.addEventListener('input', (e) => { qObj.essayAnswerKey = e.target.value; });
        cardEl.querySelector('.q-points-input')?.addEventListener('input', (e) => { qObj.points = parseInt(e.target.value, 10) || 0; updateQuizSummary(); });
        cardEl.querySelector('.btn-dup-q')?.addEventListener('click', () => {
          const clone = JSON.parse(JSON.stringify(qObj));
          clone.id = 'q-' + Date.now();
          quizQuestionsState.splice(idx + 1, 0, clone);
          renderQuizBuilder();
        });
        cardEl.querySelector('.btn-del-q')?.addEventListener('click', () => {
          if (quizQuestionsState.length <= 1) { alert('Minimal harus ada 1 pertanyaan dalam Quiz.'); return; }
          quizQuestionsState.splice(idx, 1);
          renderQuizBuilder();
        });
        cardEl.querySelector('.q-required-toggle')?.addEventListener('change', (e) => { qObj.required = e.target.checked; });
      });

      updateQuizSummary();
    }

    function syncModalSplitLayout() {
      const typeVal = document.getElementById('itemType')?.value || 'Modul';
      const splitContainer = document.getElementById('modalSplitContainer');
      if (!splitContainer) return;
      if (typeVal === 'Quiz') {
        splitContainer.classList.add('quiz-mode');
        if (!quizQuestionsState.length) quizQuestionsState = [createDefaultQuestion()];
        renderQuizBuilder();
      } else {
        splitContainer.classList.remove('quiz-mode');
      }
    }

    document.addEventListener('DOMContentLoaded', async () => {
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

      const userRaw = localStorage.getItem('user');
      let userObj = null;
      if (userRaw) { try { userObj = JSON.parse(userRaw); } catch (_) {} }
      const savedName = (userObj && userObj.namaLengkap) || localStorage.getItem('lms_user') || 'Erwin Pebriansyah';
      document.getElementById('userDisplayName').textContent = savedName;

      const userInitialEl = document.getElementById('userInitial');
      const avatarUrl = (userObj && (userObj.picture || userObj.foto || userObj.avatarUrl)) || localStorage.getItem('lms_avatar') || '';
      if (userInitialEl) {
        if (avatarUrl) {
          userInitialEl.innerHTML = `<img src="${avatarUrl}" alt="Foto Profil" style="width:100%;height:100%;border-radius:50%;object-fit:cover;display:block;">`;
        } else {
          userInitialEl.textContent = savedName.charAt(0).toUpperCase();
        }
      }


      await loadRealStudentsFromBackend();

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
            currentAttachment = { name: file.name, sizeKb, type: file.type, dataUrl: reader.result };
          };
          reader.readAsDataURL(file);
        } else {
          currentAttachment = { name: file.name, sizeKb, type: file.type, dataUrl: '' };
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
      const pertemuanId = params.get('pertemuan');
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

      // =========================================================================
      // MODE DETAIL PERTEMUAN (ACCORDION PANAH + FORM PENILAIAN)
      // =========================================================================
      const activePertemuan = pertemuanId
        ? getClassItemsList().find((x) => String(x.id) === String(pertemuanId))
        : null;

      if (activePertemuan) {
        await loadSubmissionsFromBackend(activeClass.id, activePertemuan.id);

        document.getElementById('breadcrumbClassName').innerHTML = `
          <a href="c-mengajar.html?kelasId=${encodeURIComponent(activeClass.id)}" style="color:inherit;text-decoration:none;">${escapeHtml(activeClass.name)}</a>
          / ${escapeHtml(activePertemuan.title)}
        `;
        document.title = `${activePertemuan.title} — ${activeClass.name} | Portal Dosen`;

        let subSearchQuery = '';
        let subStatusFilter = 'Semua';
        let subSortBy = 'sudah_dulu';
        const expandedStudents = new Set();
        const editingGradeKeys = new Set();


  window.openFilePreviewModal = function (rawUrl, fileName) {
    const safeName = fileName || 'lampiran';
    let displayUrl = rawUrl || '#';
    const isData = String(rawUrl || '').startsWith('data:');
    const isImage = /^data:image\//i.test(rawUrl) || /\.(png|jpe?g|gif|webp)$/i.test(safeName);
    const isPdf = /^data:application\/pdf/i.test(rawUrl) || /\.pdf$/i.test(safeName);

    if (isData) {
      try {
        const parts = rawUrl.split(',');
        const mimeMatch = parts[0].match(/:(.*?);/);
        const mime = mimeMatch ? mimeMatch[1] : 'application/octet-stream';
        const byteStr = atob(parts[1] || '');
        const u8 = new Uint8Array(byteStr.length);
        for (let i = 0; i < byteStr.length; i++) u8[i] = byteStr.charCodeAt(i);
        const blob = new Blob([u8], { type: mime });
        displayUrl = URL.createObjectURL(blob);
      } catch (_) {}
    }

    const oldModal = document.getElementById('lmsFilePreviewModal');
    if (oldModal) oldModal.remove();

    const modal = document.createElement('div');
    modal.id = 'lmsFilePreviewModal';
    modal.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(15,23,42,0.72);display:flex;align-items:center;justify-content:center;padding:16px;';

    let contentHtml = '';
    if (isImage) {
      contentHtml = `<div style="flex:1;overflow:auto;display:flex;align-items:center;justify-content:center;background:#1e293b;padding:12px;">
        <img src="${displayUrl}" alt="${safeName}" style="max-width:100%;max-height:100%;object-fit:contain;border-radius:6px;">
      </div>`;
    } else if (isPdf) {
      contentHtml = `<iframe src="${displayUrl}" style="flex:1;width:100%;border:0;background:#334155;"></iframe>`;
    } else {
      contentHtml = `<iframe src="${displayUrl}" style="flex:1;width:100%;border:0;background:#fff;"></iframe>`;
    }

    modal.innerHTML = `
      <div id="lmsFilePreviewBox" style="width:100%;max-width:1200px;height:90vh;background:#fff;border-radius:12px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 20px 45px rgba(0,0,0,0.35);transition:all 0.2s ease;">
        <div style="display:flex;align-items:center;justify-content:space-between;padding:12px 18px;border-bottom:1px solid #e2e8f0;background:#fff;gap:12px;">
          <div style="font-size:14px;font-weight:700;color:#0f172a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(safeName)}</div>
          <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
            <button type="button" id="lmsFilePreviewFullscreenBtn" style="padding:7px 14px;border-radius:8px;border:1px solid #cbd5e1;background:#f8fafc;color:#0f172a;font-size:12.5px;font-weight:600;cursor:pointer;">Layar Penuh</button>
            <a href="${displayUrl}" download="${escapeHtml(safeName)}" style="padding:7px 14px;border-radius:8px;background:#2563eb;color:#fff;font-size:12.5px;font-weight:600;text-decoration:none;">Unduh File</a>
            <button type="button" id="lmsFilePreviewCloseBtn" style="padding:7px 14px;border-radius:8px;border:1px solid #cbd5e1;background:#fff;color:#0f172a;font-size:12.5px;font-weight:600;cursor:pointer;">Tutup</button>
          </div>
        </div>
        ${contentHtml}
      </div>
    `;

    document.body.appendChild(modal);

    const previewBox = document.getElementById('lmsFilePreviewBox');
    const fsBtn = document.getElementById('lmsFilePreviewFullscreenBtn');
    const closeBtn = document.getElementById('lmsFilePreviewCloseBtn');

    let isFull = false;
    fsBtn?.addEventListener('click', () => {
      isFull = !isFull;
      if (isFull) {
        modal.style.padding = '0';
        previewBox.style.maxWidth = '100vw';
        previewBox.style.width = '100vw';
        previewBox.style.height = '100vh';
        previewBox.style.borderRadius = '0';
        fsBtn.textContent = 'Keluar Layar Penuh';
      } else {
        modal.style.padding = '16px';
        previewBox.style.maxWidth = '1200px';
        previewBox.style.width = '100%';
        previewBox.style.height = '90vh';
        previewBox.style.borderRadius = '12px';
        fsBtn.textContent = 'Layar Penuh';
      }
    });

    closeBtn?.addEventListener('click', () => modal.remove());
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.remove();
    });


    document.body.appendChild(modal);
    const closeModal = (e) => {
      if (e) { e.preventDefault(); e.stopPropagation(); }
      modal.remove();
    };
    modal.querySelector('#closeLmsPreviewBtn').addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(e); });
  };
        function getExtMapKey(itemId) {
          return `lms_ext_${activeClass.id}_${itemId}`;
        }
        function loadExtensionsMap(itemId) {
          const item = (activePertemuan && String(activePertemuan.id) === String(itemId)) ? activePertemuan : null;
          if (item && item.quizConfigJson) {
            try {
              const parsed = JSON.parse(item.quizConfigJson);
              if (parsed && parsed._extensions && typeof parsed._extensions === 'object') {
                return parsed._extensions;
              }
            } catch (_) {}
          }
          try { return JSON.parse(localStorage.getItem(getExtMapKey(itemId)) || '{}'); } catch (_) { return {}; }
        }

        async function saveExtensionsMap(itemId, mapObj) {
          localStorage.setItem(getExtMapKey(itemId), JSON.stringify(mapObj));
          if (!activePertemuan || String(activePertemuan.id) !== String(itemId)) return;

          let qConfig = {};
          try {
            if (activePertemuan.quizConfigJson) qConfig = JSON.parse(activePertemuan.quizConfigJson);
          } catch (_) { qConfig = {}; }
          qConfig._extensions = mapObj;
          const updatedQuizConfigJson = JSON.stringify(qConfig);
          activePertemuan.quizConfigJson = updatedQuizConfigJson;

          // Update juga cache lokal class items
          const store = JSON.parse(localStorage.getItem(CLASS_ITEMS_KEY) || '{}');
          if (Array.isArray(store[activeClass.id])) {
            const idx = store[activeClass.id].findIndex((x) => String(x.id) === String(itemId));
            if (idx !== -1) {
              store[activeClass.id][idx].quizConfigJson = updatedQuizConfigJson;
              localStorage.setItem(CLASS_ITEMS_KEY, JSON.stringify(store));
            }
          }

          // Kirim ke backend TiDB agar langsung terbaca di HP mahasiswa
          try {
            await fetch(`${API_BASE_URL}/api/lms/class-items`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                id: String(activePertemuan.id),
                classId: String(activeClass.id),
                type: activePertemuan.type || 'Modul',
                title: activePertemuan.title || '',
                description: activePertemuan.description || '',
                deadlineRaw: activePertemuan.deadlineRaw || '',
                note: activePertemuan.note || 'Tanpa batas waktu',
                attachmentJson: activePertemuan.attachment ? JSON.stringify(activePertemuan.attachment) : (activePertemuan.attachmentJson || ''),
                quizConfigJson: updatedQuizConfigJson
              })
            });
          } catch (err) {
            console.error('Gagal sinkron perpanjangan ke backend:', err);
          }
        }

                const renderRekapNilai = () => {
          const allItems = getClassItemsList() || [];
          // Ambil semua item (Tugas, Modul, Quiz, Diskusi)
          const gradedItems = allItems.filter((it) => {
            const t = String(it.type || '').toLowerCase();
            return t.includes('tugas') || t.includes('quiz') || t.includes('modul') || t.includes('diskusi') || t !== '';
          });

          // Kumpulkan daftar mahasiswa unik dari roster + semua kiriman
          const studentMap = new Map();
          gradedItems.forEach((it) => {
            const list = buildMergedStudentList(activeClass, it.id);
            list.forEach((mhs) => {
              const key = String(mhs.email || mhs.name || '').trim().toLowerCase();
              if (!key) return;
              if (!studentMap.has(key)) {
                studentMap.set(key, {
                  name: mhs.name || mhs.email || 'Mahasiswa',
                  email: mhs.email || '',
                  grades: {}
                });
              }
              const entry = studentMap.get(key);
              const val = (mhs.grade !== '' && mhs.grade !== null && mhs.grade !== undefined)
                ? Number(mhs.grade)
                : null;
              entry.grades[it.id] = {
                grade: Number.isFinite(val) ? val : null,
                isSubmitted: Boolean(mhs.isSubmitted)
              };
            });
          });

          const rows = Array.from(studentMap.values()).sort((a, b) => a.name.localeCompare(b.name));

          const headerCols = gradedItems.map((it) => `
            <th style="padding:10px 12px;text-align:center;font-size:12px;font-weight:700;color:#1e293b;border-bottom:2px solid #cbd5e1;white-space:nowrap;">
              ${escapeHtml(it.title || it.type || 'Item')}
              <div style="font-size:10px;font-weight:500;color:#64748b;">${escapeHtml(it.type || '')}</div>
            </th>
          `).join('');

          const bodyRows = rows.length === 0
            ? `<tr><td colspan="${gradedItems.length + 3}" style="padding:20px;text-align:center;color:#64748b;">Belum ada data mahasiswa atau nilai di kelas ini.</td></tr>`
            : rows.map((r, i) => {
                let sum = 0;
                let count = 0;
                const cells = gradedItems.map((it) => {
                  const info = r.grades[it.id] || { grade: null, isSubmitted: false };
                  if (info.grade !== null) {
                    sum += info.grade;
                    count++;
                    return `<td style="padding:10px 12px;text-align:center;font-weight:700;color:#0f172a;border-bottom:1px solid #e2e8f0;">${info.grade}</td>`;
                  }
                  if (info.isSubmitted) {
                    return `<td style="padding:10px 12px;text-align:center;font-size:11px;color:#d97706;border-bottom:1px solid #e2e8f0;">Belum dinilai</td>`;
                  }
                  return `<td style="padding:10px 12px;text-align:center;color:#94a3b8;border-bottom:1px solid #e2e8f0;">-</td>`;
                }).join('');
                const avg = count > 0 ? (sum / count).toFixed(1) : '-';
                return `
                  <tr style="background:${i % 2 === 0 ? '#ffffff' : '#f8fafc'};">
                    <td style="padding:10px 12px;font-weight:600;color:#0f172a;border-bottom:1px solid #e2e8f0;white-space:nowrap;">${escapeHtml(r.name)}</td>
                    <td style="padding:10px 12px;font-size:12px;color:#64748b;border-bottom:1px solid #e2e8f0;white-space:nowrap;">${escapeHtml(r.email)}</td>
                    ${cells}
                    <td style="padding:10px 12px;text-align:center;font-weight:800;color:#2563eb;border-bottom:1px solid #e2e8f0;">${avg}</td>
                  </tr>
                `;
              }).join('');

          mainContent.innerHTML = `
            <div style="background:#fff;border-radius:16px;padding:20px;box-shadow:0 4px 16px rgba(15,23,42,0.06);">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:16px;">
                <div>
                  <h2 style="margin:0;font-size:20px;color:#0f172a;">Rekap Nilai — ${escapeHtml(activeClass.name || activeClass.title || '')}</h2>
                  <p style="margin:4px 0 0;font-size:13px;color:#64748b;">Semua nilai tugas, quiz, dan aktivitas mahasiswa dalam satu tabel.</p>
                </div>
                <div style="display:flex;gap:8px;">
                  <button type="button" id="btnBackFromRekap" style="padding:8px 14px;border-radius:8px;border:1px solid #cbd5e1;background:#fff;font-weight:600;cursor:pointer;">← Kembali</button>
                  <button type="button" id="btnExportRekapCsv" style="padding:8px 14px;border-radius:8px;border:none;background:#16a34a;color:#fff;font-weight:600;cursor:pointer;">Export CSV</button>
                </div>
              </div>
              <div style="overflow-x:auto;">
                <table style="width:100%;border-collapse:collapse;font-size:13px;">
                  <thead>
                    <tr style="background:#f1f5f9;">
                      <th style="padding:10px 12px;text-align:left;font-size:12px;font-weight:700;color:#1e293b;border-bottom:2px solid #cbd5e1;">Nama Mahasiswa</th>
                      <th style="padding:10px 12px;text-align:left;font-size:12px;font-weight:700;color:#1e293b;border-bottom:2px solid #cbd5e1;">Email</th>
                      ${headerCols}
                      <th style="padding:10px 12px;text-align:center;font-size:12px;font-weight:700;color:#2563eb;border-bottom:2px solid #cbd5e1;">Rata-rata</th>
                    </tr>
                  </thead>
                  <tbody>${bodyRows}</tbody>
                </table>
              </div>
            </div>
          `;

          document.getElementById('btnBackFromRekap')?.addEventListener('click', () => {
            renderWorkspace();
          });

          document.getElementById('btnExportRekapCsv')?.addEventListener('click', () => {
            const headers = ['Nama Mahasiswa', 'Email', ...gradedItems.map((it) => it.title || it.type || 'Item'), 'Rata-rata'];
            const csvLines = [headers.map((h) => `"${String(h).replace(/"/g, '""')}"`).join(',')];
            rows.forEach((r) => {
              let sum = 0; let count = 0;
              const vals = gradedItems.map((it) => {
                const info = r.grades[it.id] || { grade: null };
                if (info.grade !== null) { sum += info.grade; count++; return info.grade; }
                return '';
              });
              const avg = count > 0 ? (sum / count).toFixed(1) : '';
              csvLines.push([r.name, r.email, ...vals, avg].map((v) => `"${String(v).replace(/"/g, '""')}"`).join(','));
            });
            const blob = new Blob([csvLines.join('\n')], { type: 'text/csv;charset=utf-8;' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `rekap-nilai-${activeClass.id}.csv`;
            a.click();
            URL.revokeObjectURL(url);
          });
        };

        const renderRekapNilai = () => {
          const allItems = getClassItemsList() || [];
          const gradedItems = allItems.filter((it) => {
            const t = String(it.type || '').toLowerCase();
            return t.includes('tugas') || t.includes('quiz') || t.includes('modul') || t.includes('diskusi') || t !== '';
          });

          const studentMap = new Map();
          gradedItems.forEach((it) => {
            const list = buildMergedStudentList(activeClass, it.id);
            list.forEach((mhs) => {
              const key = String(mhs.email || mhs.name || '').trim().toLowerCase();
              if (!key) return;
              if (!studentMap.has(key)) {
                studentMap.set(key, {
                  name: mhs.name || mhs.email || 'Mahasiswa',
                  email: mhs.email || '',
                  grades: {}
                });
              }
              const entry = studentMap.get(key);
              const val = (mhs.grade !== '' && mhs.grade !== null && mhs.grade !== undefined)
                ? Number(mhs.grade)
                : null;
              entry.grades[it.id] = {
                grade: Number.isFinite(val) ? val : null,
                isSubmitted: Boolean(mhs.isSubmitted)
              };
            });
          });

          const rows = Array.from(studentMap.values()).sort((a, b) => a.name.localeCompare(b.name));

          const headerCols = gradedItems.map((it) => `
            <th style="padding:10px 12px;text-align:center;font-size:12px;font-weight:700;color:#1e293b;border-bottom:2px solid #cbd5e1;white-space:nowrap;">
              ${escapeHtml(it.title || it.type || 'Item')}
              <div style="font-size:10px;font-weight:500;color:#64748b;">${escapeHtml(it.type || '')}</div>
            </th>
          `).join('');

          const bodyRows = rows.length === 0
            ? `<tr><td colspan="${gradedItems.length + 3}" style="padding:20px;text-align:center;color:#64748b;">Belum ada data mahasiswa atau nilai di kelas ini.</td></tr>`
            : rows.map((r, i) => {
                let sum = 0;
                let count = 0;
                const cells = gradedItems.map((it) => {
                  const info = r.grades[it.id] || { grade: null, isSubmitted: false };
                  if (info.grade !== null) {
                    sum += info.grade;
                    count++;
                    return `<td style="padding:10px 12px;text-align:center;font-weight:700;color:#0f172a;border-bottom:1px solid #e2e8f0;">${info.grade}</td>`;
                  }
                  if (info.isSubmitted) {
                    return `<td style="padding:10px 12px;text-align:center;font-size:11px;color:#d97706;border-bottom:1px solid #e2e8f0;">Belum dinilai</td>`;
                  }
                  return `<td style="padding:10px 12px;text-align:center;color:#94a3b8;border-bottom:1px solid #e2e8f0;">-</td>`;
                }).join('');
                const avg = count > 0 ? (sum / count).toFixed(1) : '-';
                return `
                  <tr style="background:${i % 2 === 0 ? '#ffffff' : '#f8fafc'};">
                    <td style="padding:10px 12px;font-weight:600;color:#0f172a;border-bottom:1px solid #e2e8f0;white-space:nowrap;">${escapeHtml(r.name)}</td>
                    <td style="padding:10px 12px;font-size:12px;color:#64748b;border-bottom:1px solid #e2e8f0;white-space:nowrap;">${escapeHtml(r.email)}</td>
                    ${cells}
                    <td style="padding:10px 12px;text-align:center;font-weight:800;color:#2563eb;border-bottom:1px solid #e2e8f0;">${avg}</td>
                  </tr>
                `;
              }).join('');

          mainContent.innerHTML = `
            <div style="background:#fff;border-radius:16px;padding:20px;box-shadow:0 4px 16px rgba(15,23,42,0.06);">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:16px;">
                <div>
                  <h2 style="margin:0;font-size:20px;color:#0f172a;">Rekap Nilai — ${escapeHtml(activeClass.name || activeClass.title || '')}</h2>
                  <p style="margin:4px 0 0;font-size:13px;color:#64748b;">Semua nilai tugas, quiz, dan aktivitas mahasiswa dalam satu tabel.</p>
                </div>
                <div style="display:flex;gap:8px;">
                  <button type="button" id="btnBackFromRekap" style="padding:8px 14px;border-radius:8px;border:1px solid #cbd5e1;background:#fff;font-weight:600;cursor:pointer;">← Kembali</button>
                  <button type="button" id="btnExportRekapCsv" style="padding:8px 14px;border-radius:8px;border:none;background:#16a34a;color:#fff;font-weight:600;cursor:pointer;">Export CSV</button>
                </div>
              </div>
              <div style="overflow-x:auto;">
                <table style="width:100%;border-collapse:collapse;font-size:13px;">
                  <thead>
                    <tr style="background:#f1f5f9;">
                      <th style="padding:10px 12px;text-align:left;font-size:12px;font-weight:700;color:#1e293b;border-bottom:2px solid #cbd5e1;">Nama Mahasiswa</th>
                      <th style="padding:10px 12px;text-align:left;font-size:12px;font-weight:700;color:#1e293b;border-bottom:2px solid #cbd5e1;">Email</th>
                      ${headerCols}
                      <th style="padding:10px 12px;text-align:center;font-size:12px;font-weight:700;color:#2563eb;border-bottom:2px solid #cbd5e1;">Rata-rata</th>
                    </tr>
                  </thead>
                  <tbody>${bodyRows}</tbody>
                </table>
              </div>
            </div>
          `;

          document.getElementById('btnBackFromRekap')?.addEventListener('click', () => {
            renderWorkspace();
          });

          document.getElementById('btnExportRekapCsv')?.addEventListener('click', () => {
            const headers = ['Nama Mahasiswa', 'Email', ...gradedItems.map((it) => it.title || it.type || 'Item'), 'Rata-rata'];
            const csvLines = [headers.map((h) => `"${String(h).replace(/"/g, '""')}"`).join(',')];
            rows.forEach((r) => {
              let sum = 0; let count = 0;
              const vals = gradedItems.map((it) => {
                const info = r.grades[it.id] || { grade: null };
                if (info.grade !== null) { sum += info.grade; count++; return info.grade; }
                return '';
              });
              const avg = count > 0 ? (sum / count).toFixed(1) : '';
              csvLines.push([r.name, r.email, ...vals, avg].map((v) => `"${String(v).replace(/"/g, '""')}"`).join(','));
            });
            const blob = new Blob([csvLines.join('\n')], { type: 'text/csv;charset=utf-8;' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `rekap-nilai-${activeClass.id}.csv`;
            a.click();
            URL.revokeObjectURL(url);
          });
        };

        const renderPertemuanDetail = () => {
          const typeNormalized = String(activePertemuan.type || 'Modul');
          const lower = typeNormalized.toLowerCase();
          const pillClass = lower === 'quiz' ? 'quiz' : lower === 'keterlambatan' ? 'keterlambatan' : lower === 'diskusi' ? 'diskusi' : 'modul';
          const deadlineDisplay = activePertemuan.deadlineRaw
            ? formatIndonesianDate(activePertemuan.deadlineRaw)
            : (activePertemuan.note || 'Tanpa batas waktu');

          const fileInfo = activePertemuan.attachment && activePertemuan.attachment.name
            ? (activePertemuan.attachment.dataUrl
                ? `<a href="${activePertemuan.attachment.dataUrl}" download="${escapeHtml(activePertemuan.attachment.name)}" class="file-badge" style="margin-top:14px;display:inline-flex;">📎 ${escapeHtml(activePertemuan.attachment.name)}</a>`
                : `<span class="file-badge" style="margin-top:14px;display:inline-flex;">📎 ${escapeHtml(activePertemuan.attachment.name)}</span>`)
            : '';

          const allStudents = buildMergedStudentList(activeClass, activePertemuan.id);
          const totalSudah = allStudents.filter((s) => s.isSubmitted).length;
          const totalBelum = allStudents.filter((s) => !s.isSubmitted).length;

          let displayed = allStudents.filter((s) => {
            const matchSearch = !subSearchQuery ||
              s.studentName.toLowerCase().includes(subSearchQuery) ||
              String(s.email || '').toLowerCase().includes(subSearchQuery);
            const matchStatus =
              subStatusFilter === 'Semua' ||
              (subStatusFilter === 'Sudah Kumpul' && s.isSubmitted) ||
              (subStatusFilter === 'Belum Kumpul' && !s.isSubmitted);
            return matchSearch && matchStatus;
          });

          displayed.sort((a, b) => {
            if (subSortBy === 'sudah_dulu') {
              if (a.isSubmitted !== b.isSubmitted) return a.isSubmitted ? -1 : 1;
              return a.studentName.localeCompare(b.studentName);
            }
            if (subSortBy === 'belum_dulu') {
              if (a.isSubmitted !== b.isSubmitted) return a.isSubmitted ? 1 : -1;
              return a.studentName.localeCompare(b.studentName);
            }
            if (subSortBy === 'terbaru') {
              return (b.timestamp || 0) - (a.timestamp || 0);
            }
            return a.studentName.localeCompare(b.studentName);
          });

          mainContent.innerHTML = `
            <style>
              .detail-split-grid {
                display: grid;
                grid-template-columns: 1.35fr 1fr;
                gap: 20px;
                align-items: start;
                margin-top: 16px;
              }
              @media (max-width: 960px) {
                .detail-split-grid { grid-template-columns: 1fr; }
              }
              .detail-card-box {
                background: var(--card-bg, #ffffff);
                border: 1px solid var(--border-color, rgba(148,163,184,0.25));
                border-radius: 16px;
                padding: 22px;
                box-shadow: 0 4px 16px rgba(15, 23, 42, 0.04);
              }
              .detail-left-accent { border-left: 4px solid var(--blue-primary, #2563eb); }
              .sub-toolbar { display: flex; flex-direction: column; gap: 10px; margin: 14px 0; }
              .sub-search-input {
                width: 100%; padding: 9px 12px; border-radius: 10px;
                border: 1px solid var(--border-color, rgba(148,163,184,0.35));
                background: var(--bg-soft, rgba(148,163,184,0.08));
                color: inherit; font-size: 13px; outline: none;
              }
              .sub-search-input:focus { border-color: var(--blue-primary, #2563eb); }
              .sub-filter-row { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; justify-content: space-between; }
              .sub-select {
                padding: 7px 10px; border-radius: 8px;
                border: 1px solid var(--border-color, rgba(148,163,184,0.35));
                background: var(--card-bg, #ffffff); color: inherit;
                font-size: 12.5px; font-weight: 600; cursor: pointer;
              }
              .student-sub-card {
                border: 1px solid var(--border-color, rgba(148,163,184,0.26));
                border-radius: 12px;
                overflow: hidden;
                transition: border-color 0.15s ease;
              }
              .student-sub-card:hover { border-color: var(--blue-primary, #2563eb); }
              .student-acc-header {
                width: 100%;
                display: flex;
                justify-content: space-between;
                align-items: center;
                gap: 8px;
                padding: 12px 14px;
                background: transparent;
                border: none;
                cursor: pointer;
                text-align: left;
                color: inherit;
              }
              .student-acc-header:hover { background: rgba(37, 99, 235, 0.04); }
              .acc-chevron {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                width: 24px;
                height: 24px;
                border-radius: 6px;
                color: var(--text-muted, #64748b);
                transition: transform 0.2s ease;
                flex-shrink: 0;
              }
              .student-sub-card.is-open .acc-chevron {
                transform: rotate(180deg);
                color: var(--blue-primary, #2563eb);
              }
              .student-acc-body {
                display: none;
                padding: 0 14px 14px 14px;
                border-top: 1px solid var(--border-color, rgba(148,163,184,0.18));
                flex-direction: column;
                gap: 9px;
                padding-top: 12px;
              }
              .student-sub-card.is-open .student-acc-body { display: flex; }
              .grade-row-box {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 8px;
                padding: 9px 10px;
                border-radius: 10px;
                background: rgba(37, 99, 235, 0.05);
                border: 1px solid rgba(37, 99, 235, 0.16);
                margin-top: 2px;
              }
            </style>

            <section class="class-hero-banner">
              <div>
                <span class="class-hero-badge">${escapeHtml(activeClass.name).toUpperCase()} · ${typeNormalized.toUpperCase()}</span>
                <h1 class="class-hero-title">${escapeHtml(activePertemuan.title)}</h1>
                <p class="class-hero-desc">Diupload Hari ini · ${escapeHtml(deadlineDisplay)}</p>
              </div>
              <div class="class-hero-meta">
                <small>Dosen Pengampu</small>
                <strong>${escapeHtml(activeClass.teacher || savedName)}</strong>
                <small>${allStudents.length || activeClass.students || 0} Mahasiswa Terdaftar</small>
              </div>
            </section>

            <div class="back-row" style="margin-top:16px;">
              <a href="c-mengajar.html?kelasId=${encodeURIComponent(activeClass.id)}" class="btn-secondary" style="text-decoration:none;display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border-radius:10px;font-weight:600;font-size:13px;">
                ← Kembali ke Daftar
              </a>
            </div>

            <div class="detail-split-grid">
              <!-- KOLOM KIRI: DETAIL PERTEMUAN / MODUL -->
              <div class="detail-card-box detail-left-accent">
                <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;">
                  <div>
                    <h2 style="margin:0;font-size:18px;font-weight:700;color:var(--navy);">${typeNormalized} — ${escapeHtml(activePertemuan.title)}</h2>
                    <div style="font-size:12.5px;color:var(--text-muted);margin-top:4px;">
                      Diposting oleh ${escapeHtml(activeClass.teacher || savedName)} · ${escapeHtml(deadlineDisplay)}
                    </div>
                  </div>
                  <span class="type-pill ${pillClass}">${typeNormalized}</span>
                </div>

                <div style="margin-top:16px;font-size:14px;line-height:1.6;white-space:pre-line;">
                  ${formatDescriptionWithLinks(activePertemuan.description)}
                </div>

                ${fileInfo}
              </div>

              <!-- KOLOM KANAN: PENGUMPULAN MAHASISWA (ACCORDION + FORM NILAI) -->
              <div class="detail-card-box">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                  <h3 style="margin:0;font-size:17px;font-weight:700;color:var(--navy);">Pengumpulan Mahasiswa</h3>
                  <div style="display:flex;gap:6px;font-size:11.5px;font-weight:700;">
                    <span style="padding:3px 9px;border-radius:999px;background:rgba(22,163,74,0.14);color:#16a34a;">
                      ${totalSudah} Sudah
                    </span>
                    <span style="padding:3px 9px;border-radius:999px;background:rgba(234,88,12,0.14);color:#ea580c;">
                      ${totalBelum} Belum
                    </span>
                  </div>
                </div>

                <div class="sub-toolbar">
                  <input type="text" id="subSearchInput" class="sub-search-input"
                         placeholder="Cari nama atau email mahasiswa..."
                         value="${escapeHtml(subSearchQuery)}">

                  <div class="sub-filter-row">
                    <select id="subStatusFilter" class="sub-select" title="Filter Status Pengumpulan">
                      <option value="Semua" ${subStatusFilter === 'Semua' ? 'selected' : ''}>Status: Semua (${allStudents.length})</option>
                      <option value="Sudah Kumpul" ${subStatusFilter === 'Sudah Kumpul' ? 'selected' : ''}>Sudah Kumpul (${totalSudah})</option>
                      <option value="Belum Kumpul" ${subStatusFilter === 'Belum Kumpul' ? 'selected' : ''}>Belum Kumpul (${totalBelum})</option>
                    </select>

                    <select id="subSortSelect" class="sub-select" title="Urutkan Daftar">
                      <option value="sudah_dulu" ${subSortBy === 'sudah_dulu' ? 'selected' : ''}>Sortir: Sudah Kumpul Dulu</option>
                      <option value="belum_dulu" ${subSortBy === 'belum_dulu' ? 'selected' : ''}>Sortir: Belum Kumpul Dulu</option>
                      <option value="nama_asc" ${subSortBy === 'nama_asc' ? 'selected' : ''}>Sortir: Nama (A–Z)</option>
                      <option value="terbaru" ${subSortBy === 'terbaru' ? 'selected' : ''}>Sortir: Terbaru Mengumpulkan</option>
                    </select>
                  </div>
                </div>

                <div style="display:flex;flex-direction:column;gap:10px;max-height:560px;overflow-y:auto;padding-right:2px;">
                  ${displayed.length === 0 ? `
                    <div style="text-align:center;padding:24px 12px;color:var(--text-muted);font-size:13px;border:1px dashed rgba(148,163,184,0.35);border-radius:12px;">
                      ${allStudents.length === 0
                        ? 'Belum ada akun mahasiswa yang terdaftar atau mengumpulkan pada item ini.'
                        : 'Tidak ada mahasiswa yang cocok dengan pencarian / filter.'}
                    </div>
                  ` : displayed.map((mhs, idx) => {
                    const studentKey = `${mhs.email}|${mhs.studentName}`;
                    const isOpen = expandedStudents.has(studentKey);
                    const badgeStyle = mhs.isSubmitted
                      ? 'background:rgba(22,163,74,0.14);color:#16a34a;'
                      : 'background:rgba(234,88,12,0.14);color:#ea580c;';

                        const attHtml = mhs.attachments.length > 0
                      ? mhs.attachments.map((att) => {
                          const rawUrl = String(att.url || '').trim();
                          const isValidData = rawUrl.startsWith('data:');
                          const isValidHttp = rawUrl.startsWith('http://') || rawUrl.startsWith('https://');
                          const safeHref = isValidData || isValidHttp ? escapeHtml(rawUrl) : '#';
                          const clickAttr = isValidData
                            ? `onclick="event.preventDefault();window.openFilePreviewModal(this.getAttribute('href'), '${String(att.title || 'lampiran').replace(/'/g, '')}');"`
                            : isValidHttp
                              ? 'target="_blank" rel="noopener noreferrer"'
                              : `onclick="event.preventDefault();alert('Isi file belum tersimpan di server. Minta mahasiswa mengunggah ulang file.');"`;
                          return `
                          <a href="${safeHref}" ${clickAttr}
                             style="display:flex;align-items:center;gap:9px;padding:8px 10px;border:1px solid rgba(148,163,184,0.3);border-radius:10px;text-decoration:none;color:inherit;background:rgba(37,99,235,0.03);">
                            ${renderFileIcon(att.title || att.type)}

                            <div style="min-width:0;flex:1;">
                              <div style="font-size:12.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(att.title)}</div>
                              <div style="font-size:11px;color:var(--text-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">Klik untuk membuka lampiran</div>
                            </div>
                          </a>                        
                          `;
                        }).join('')

                      : '';

                    return `
                      <div class="student-sub-card ${isOpen ? 'is-open' : ''}" data-student-key="${escapeHtml(studentKey)}">
                        <button type="button" class="student-acc-header" data-toggle-key="${escapeHtml(studentKey)}">
                          <div style="min-width:0;flex:1;">
                            <div style="font-size:13.5px;font-weight:700;display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                              <span>${escapeHtml(mhs.studentName)}</span>
                              ${mhs.grade ? `<span style="font-size:10.5px;font-weight:700;padding:2px 7px;border-radius:999px;background:rgba(37,99,235,0.12);color:#2563eb;">Nilai: ${escapeHtml(mhs.grade)}</span>` : ''}
                            </div>
                            <div style="font-size:11.5px;color:var(--text-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                              ${escapeHtml(mhs.email || '-')}${mhs.submittedAt ? ` · ${escapeHtml(mhs.submittedAt)}` : ''}
                            </div>
                          </div>
                          <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
                            <span style="font-size:11px;font-weight:700;padding:3px 9px;border-radius:999px;white-space:nowrap;${
                              (() => {
                                const extMap = loadExtensionsMap(activePertemuan.id);
                                const hasExt = !!extMap[String(mhs.email || '').trim().toLowerCase()];
                                if (mhs.isSubmitted && hasExt) return 'background:#fef3c7;color:#92400e;border:1px solid #fcd34d;';
                                if (!mhs.isSubmitted && hasExt) return 'background:#ffedd5;color:#9a3412;border:1px solid #fdba74;';
                                return badgeStyle;
                              })()
                            }">
                              ${
                                (() => {
                                  const extMap = loadExtensionsMap(activePertemuan.id);
                                  const hasExt = !!extMap[String(mhs.email || '').trim().toLowerCase()];
                                  if (mhs.isSubmitted && hasExt) return 'Terlambat (Diperpanjang)';
                                  if (mhs.isSubmitted) return 'Diserahkan';
                                  if (hasExt) return 'Diperpanjang';
                                  return 'Belum Kumpul';
                                })()
                              }
                            </span>
                            <span class="acc-chevron" title="Lihat detail pengumpulan & penilaian">
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
                            </span>
                          </div>
                        </button>

                        <div class="student-acc-body">
                          ${mhs.isSubmitted ? `
                            ${mhs.answerText ? `<div style="font-size:12.5px;padding:7px 9px;border-radius:8px;background:rgba(148,163,184,0.1);">${escapeHtml(mhs.answerText)}</div>` : ''}
                            ${attHtml || `<div style="font-size:12px;color:var(--text-muted);font-style:italic;">Ditandai selesai tanpa file lampiran.</div>`}
                          ` : `
                            <div style="font-size:12px;color:var(--text-muted);font-style:italic;">
                              Mahasiswa belum mengunggah file atau tautan.
                            </div>

                            <div style="margin-top:8px;padding:8px 10px;border-radius:8px;background:#fff7ed;border:1px solid #fed7aa;display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
                              <span style="font-size:11.5px;font-weight:700;color:#9a3412;">Perpanjang Khusus:</span>
                              <input type="datetime-local" class="input-ext-deadline" data-email="${escapeHtml(String(mhs.email || '').trim().toLowerCase())}"
                                     value="${escapeHtml((loadExtensionsMap(activePertemuan.id)[String(mhs.email || '').trim().toLowerCase()]) || '')}"
                                     style="padding:4px 8px;border-radius:6px;border:1px solid #fdba74;font-size:12px;">
                              <button type="button" class="btn-save-ext" data-email="${escapeHtml(String(mhs.email || '').trim().toLowerCase())}"
                                      style="padding:5px 10px;border-radius:6px;border:none;background:#ea580c;color:#fff;font-size:11.5px;font-weight:700;cursor:pointer;">
                                Simpan Perpanjangan
                              </button>
                            </div>

                          `}

                                                    <div class="grade-row-box" style="${mhs.grade && !editingGradeKeys.has(studentKey) ? 'background:#f1f5f9;border-color:#cbd5e1;' : ''}">
                            <span style="font-size:12px;font-weight:700;color:${mhs.grade && !editingGradeKeys.has(studentKey) ? '#475569' : 'var(--navy)'};">
                              ${mhs.grade && !editingGradeKeys.has(studentKey) ? 'Nilai Tersimpan' : 'Form Penilaian'}
                            </span>
                            <div style="display:flex;align-items:center;gap:6px;">
                              ${mhs.grade && !editingGradeKeys.has(studentKey) ? `
                                <input type="number" value="${escapeHtml(mhs.grade)}" disabled
                                       style="width:70px;padding:6px 8px;border-radius:8px;border:1px solid #cbd5e1;background:#e2e8f0;color:#475569;font-size:12.5px;font-weight:700;cursor:not-allowed;">
                                <button type="button" class="btn-secondary btn-edit-detail-grade" data-key="${escapeHtml(studentKey)}"
                                        style="padding:6px 12px;font-size:12px;font-weight:600;border-radius:8px;background:#ffffff;border:1px solid #cbd5e1;color:#334155;cursor:pointer;">
                                  Edit
                                </button>
                              ` : `
                                <input type="number" min="0" max="100" value="${escapeHtml(mhs.grade)}" placeholder="0-100"
                                       class="detail-grade-input" data-idx="${idx}"
                                       style="width:70px;padding:6px 8px;border-radius:8px;border:1px solid rgba(148,163,184,0.45);background:#ffffff;font-size:12.5px;font-weight:600;">
                                <button type="button" class="btn-primary btn-save-detail-grade" data-idx="${idx}" data-key="${escapeHtml(studentKey)}"
                                        style="padding:6px 12px;font-size:12px;font-weight:600;border-radius:8px;cursor:pointer;">
                                  Simpan
                                </button>
                              `}
                            </div>
                          </div>

                        </div>
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            </div>
          `;
          const searchEl = document.getElementById('subSearchInput');
          searchEl?.addEventListener('input', (e) => {
            subSearchQuery = e.target.value.trim().toLowerCase();
            const pos = e.target.selectionStart;
            renderPertemuanDetail();
            const nextInput = document.getElementById('subSearchInput');
            if (nextInput) {
              nextInput.focus();
              nextInput.setSelectionRange(pos, pos);
            }
          });

          document.getElementById('subStatusFilter')?.addEventListener('change', (e) => {
            subStatusFilter = e.target.value;
            renderPertemuanDetail();
          });

          document.getElementById('subSortSelect')?.addEventListener('change', (e) => {
            subSortBy = e.target.value;
            renderPertemuanDetail();
          });

                    mainContent.querySelectorAll('.btn-save-detail-grade').forEach((btn) => {
            btn.addEventListener('click', async () => {
              const idx = parseInt(btn.getAttribute('data-idx'), 10);
              const key = btn.getAttribute('data-key');
              const targetMhs = displayed[idx];
              const inputEl = mainContent.querySelector(`.detail-grade-input[data-idx="${idx}"]`);
              const gradeVal = inputEl ? inputEl.value.trim() : '';

              if (!gradeVal) return;

              btn.disabled = true;
              btn.textContent = 'Menyimpan...';

              if (targetMhs && await saveSubmissionGrade(targetMhs, gradeVal)) {
                targetMhs.grade = gradeVal;
                if (key) editingGradeKeys.delete(key);
                renderPertemuanDetail();
              } else {
                btn.disabled = false;
                btn.textContent = 'Simpan';
              }
            });
          });

          mainContent.querySelectorAll('.btn-edit-detail-grade').forEach((btn) => {
            btn.addEventListener('click', () => {
              const key = btn.getAttribute('data-key');
              if (key) editingGradeKeys.add(key);
              renderPertemuanDetail();
            });
          });

                    // 1. Buka/Tutup Accordion Mahasiswa
          mainContent.querySelectorAll('.student-acc-header').forEach((header) => {
            header.addEventListener('click', () => {
              const card = header.closest('.student-sub-card');
              if (card) card.classList.toggle('is-open');
            });
          });
          // 2. Simpan Perpanjangan Tenggat Khusus per Mahasiswa
          mainContent.querySelectorAll('.btn-save-ext').forEach((btn) => {
            btn.addEventListener('click', async () => {
              const email = btn.getAttribute('data-email');
              const input = btn.parentElement.querySelector('.input-ext-deadline');
              if (!email || !input) return;
              const extMap = loadExtensionsMap(activePertemuan.id);
              if (input.value) {
                extMap[email] = input.value;
              } else {
                delete extMap[email];
              }
              btn.disabled = true;
              btn.textContent = 'Menyimpan...';
              await saveExtensionsMap(activePertemuan.id, extMap);
              alert(`Tenggat untuk ${email} berhasil diperpanjang!`);
              renderPertemuanDetail();
            });
          });

        };

        renderPertemuanDetail();
        return;
      }

      // =========================================================================
      // MODE DAFTAR PERTEMUAN DALAM KELAS
      // =========================================================================
      const renderWorkspace = () => {
        const items = getClassItemsList();
        const filtered = currentFilter === 'Semua'
          ? items
          : items.filter((it) => String(it.type).toLowerCase() === currentFilter.toLowerCase());

        mainContent.innerHTML = `
          <div class="back-row">
            <a href="a-dashboard.html" class="back-link">← Kembali ke Dashboard Dosen</a>
            <div class="class-action-bar">
              <button type="button" id="openRekapNilaiBtn" title="Rekap Nilai Mahasiswa"
                  style="padding:8px 14px;border-radius:10px;border:1px solid #cbd5e1;background:#ffffff;color:#0f172a;font-size:13px;font-weight:700;cursor:pointer;margin-right:8px;">
                📊 Rekap Nilai
              </button>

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
              <small>${REAL_STUDENTS_ROSTER.length || activeClass.students || 0} Mahasiswa Terdaftar</small>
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
              const pillClass = lower === 'quiz' ? 'quiz' : lower === 'keterlambatan' ? 'keterlambatan' : lower === 'diskusi' ? 'diskusi' : 'modul';
              const deadlineDisplay = it.deadlineRaw ? formatIndonesianDate(it.deadlineRaw) : (it.note || 'Tanpa batas waktu');
              const quizInfo = it.quizConfig
                ? `<span class="quiz-meta-badge">${(it.quizConfig.questions || []).length} Soal · ${it.quizConfig.durationMinutes > 0 ? it.quizConfig.durationMinutes + ' Menit' : 'Tanpa Timer'} · ${it.quizConfig.showScoreAfter === 'show' ? 'Nilai Langsung Keluar' : 'Nilai Disembunyikan'}</span>`
                : '';
              const fileInfo = it.attachment && it.attachment.name
                ? (it.attachment.dataUrl
                    ? `<a href="${it.attachment.dataUrl}" download="${it.attachment.name}" class="file-badge">📎 ${it.attachment.name}</a>`
                    : `<span class="file-badge">📎 ${it.attachment.name}</span>`)
                : '';
              const detailUrl = `c-mengajar.html?kelasId=${encodeURIComponent(activeClass.id)}&pertemuan=${encodeURIComponent(it.id)}`;

              return `
                <article class="stream-item clickable-stream-item" data-detail-url="${detailUrl}" style="cursor:pointer;">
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
                    <a href="${detailUrl}" class="btn-secondary" style="padding:6px 12px;font-size:12px;font-weight:600;border-radius:8px;text-decoration:none;white-space:nowrap;">
                      Pengumpulan
                    </a>
                    <div class="kebab-wrap">
                      <button type="button" class="btn-kebab item-kebab-btn" title="Opsi Item" aria-label="Opsi Item">
                        <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                          <circle cx="12" cy="5" r="2"></circle>
                          <circle cx="12" cy="12" r="2"></circle>
                          <circle cx="12" cy="19" r="2"></circle>
                        </svg>
                      </button>
                      <div class="kebab-dropdown">
                        <a href="${detailUrl}" class="kebab-item" style="text-decoration:none;">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                          <span>Lihat Pengumpulan</span>
                        </a>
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

        mainContent.querySelectorAll('.clickable-stream-item').forEach((card) => {
          card.addEventListener('click', (e) => {
            if (e.target.closest('.kebab-wrap') || e.target.closest('a') || e.target.closest('button')) return;
            const url = card.getAttribute('data-detail-url');
            if (url) window.location.href = url;
          });
        });

        document.getElementById('typeFilterSelect')?.addEventListener('change', (e) => { currentFilter = e.target.value; renderWorkspace(); });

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

          document.getElementById('openRekapNilaiBtn')?.addEventListener('click', () => {
          renderRekapNilai();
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

        mainContent.querySelectorAll('.btn-edit-item').forEach((btn) => {
          btn.addEventListener('click', () => {
            closeAllDropdowns();
            const itemId = btn.getAttribute('data-item-id');
            const target = getClassItemsList().find((x) => String(x.id) === String(itemId));
            if (!target) return;
            document.getElementById('itemModalHeading').textContent = 'Edit Konten Kelas';
            document.getElementById('editingItemId').value = target.id;
            document.getElementById('itemType').value = ['Modul', 'Quiz', 'Keterlambatan', 'Diskusi'].includes(target.type) ? target.type : 'Modul';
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

        mainContent.querySelectorAll('.btn-delete-item').forEach((btn) => {
          btn.addEventListener('click', () => {
            closeAllDropdowns();
            const itemId = btn.getAttribute('data-item-id');
            const store = readObj(CLASS_ITEMS_KEY);
            store[activeClass.id] = getClassItemsList().filter((x) => String(x.id) !== String(itemId));
            localStorage.setItem(CLASS_ITEMS_KEY, JSON.stringify(store));

            // Hapus juga dari database backend agar hilang di HP & browser mahasiswa
            fetch(`${API_BASE_URL}/api/lms/class-items/${encodeURIComponent(itemId)}`, {
              method: 'DELETE'
            }).catch(() => {});

            renderWorkspace();
          });
        });


        document.getElementById('openEditClassBtn')?.addEventListener('click', () => {
          closeAllDropdowns();
          document.getElementById('editName').value = activeClass.name || '';
          document.getElementById('editCourseCode').value = activeClass.courseCode || '';
          document.getElementById('editCode').value = activeClass.code || '';
          document.getElementById('editStudents').value = activeClass.students || 0;
          document.getElementById('editModal').classList.add('active');
        });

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

      document.getElementById('closeItemModal')?.addEventListener('click', () => { document.getElementById('itemModal').classList.remove('active'); });

      document.getElementById('saveItemBtn')?.addEventListener('click', () => {
        const editingId = document.getElementById('editingItemId').value;
        const type = document.getElementById('itemType').value;
        const title = document.getElementById('itemTitle').value.trim();
        const description = document.getElementById('itemDescription').value.trim();
        const deadlineRaw = document.getElementById('itemDeadline').value;
        if (!title) { alert('Judul wajib diisi.'); return; }

        let quizConfig = null;
        if (type === 'Quiz') {
          const validQuestions = quizQuestionsState.filter((q) => (q.question || '').trim() !== '');
          if (!validQuestions.length) { alert('Isi minimal 1 pertanyaan pada panel Quiz di sebelah kanan.'); return; }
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
        const payload = { type, title, description, attachment: currentAttachment, deadlineRaw, note: formattedDeadline, quizConfig };

        const newItem = editingId
          ? { ...list.find((it) => String(it.id) === String(editingId)), ...payload, id: editingId }
          : { id: 'itm-' + Date.now(), ...payload };

        if (editingId) {
          store[activeClass.id] = list.map((it) => String(it.id) === String(editingId) ? newItem : it);
        } else {
          store[activeClass.id] = [newItem, ...list];
        }

        localStorage.setItem(CLASS_ITEMS_KEY, JSON.stringify(store));

                // Sinkronkan juga ke database backend agar muncul di HP & browser mahasiswa
        fetch(`${API_BASE_URL}/api/lms/class-items`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            id: String(newItem.id),
            classId: String(activeClass.id),
            type: newItem.type || 'Modul',
            title: newItem.title || '',
            description: newItem.description || '',
            deadlineRaw: newItem.deadlineRaw || '',
            note: newItem.note || 'Tanpa batas waktu',
            attachmentJson: newItem.attachment ? JSON.stringify(newItem.attachment) : '',
            quizConfigJson: newItem.quizConfig ? JSON.stringify(newItem.quizConfig) : ''
          })
        }).catch(() => {});


        document.getElementById('itemModal').classList.remove('active');
        renderWorkspace();

      });

      document.getElementById('closeEditModal')?.addEventListener('click', () => { document.getElementById('editModal').classList.remove('active'); });

      document.getElementById('saveEditBtn')?.addEventListener('click', () => {
        const name = document.getElementById('editName').value.trim();
        const courseCode = document.getElementById('editCourseCode').value.trim();
        const code = document.getElementById('editCode').value.trim();
        const students = parseInt(document.getElementById('editStudents').value, 10) || 0;
        if (!name) { alert('Nama kelas tidak boleh kosong.'); return; }

        activeClass.name = name;
        activeClass.courseCode = courseCode;
        activeClass.code = code;
        activeClass.students = students;

        const custom = readArr(CUSTOM_CLASSES_KEY);
        const idx = custom.findIndex((c) => String(c.id) === String(activeClass.id));
        if (idx >= 0) custom[idx] = { ...custom[idx], ...activeClass };
        else custom.unshift(activeClass);
        localStorage.setItem(CUSTOM_CLASSES_KEY, JSON.stringify(custom));
        document.getElementById('editModal').classList.remove('active');
        renderWorkspace();
      });

      renderWorkspace();
    });
