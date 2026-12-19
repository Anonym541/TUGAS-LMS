const API_BASE_URL = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
  ? 'http://localhost:8080'
  : 'https://special-fiesta-7v5grpjv7rpx3pp54-8080.app.github.dev';

document.addEventListener('DOMContentLoaded', async () => {
  const googleIcons = {
    drive: 'https://ssl.gstatic.com/images/branding/product/1x/drive_2020q4_48dp.png',
    docs: 'https://ssl.gstatic.com/docs/documents/images/kix-favicon7.ico',
    sheets: 'https://ssl.gstatic.com/docs/spreadsheets/favicon3.ico',
    slides: 'https://ssl.gstatic.com/docs/presentations/images/favicon5.ico'
  };

  // DATA DEFAULT MATA KULIAH (DIKOSONGKAN AGAR HANYA MENAMPILKAN KELAS ASLI)
  const coursesData = {};

  const params = new URLSearchParams(window.location.search);
  const kelasId = params.get('kelasId') || '';
  const initialMeetingId = params.get('pertemuan') || null;

  function formatReadableDeadline(isoVal, fallback) {
    if (!isoVal) return fallback || 'Tanpa batas waktu';
    const dt = new Date(isoVal);
    if (Number.isNaN(dt.getTime())) return isoVal;
    const bulan = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    return `${String(dt.getDate()).padStart(2, '0')} ${bulan[dt.getMonth()]} ${dt.getFullYear()}, ${String(dt.getHours()).padStart(2, '0')}:${String(dt.getMinutes()).padStart(2, '0')} WIB`;
  }

  function convertDosenItemToMeeting(it, idx) {
    const typeRaw = String(it.type || 'Modul');
    const lower = typeRaw.toLowerCase();
    let category = 'pertemuan';
    if (lower.includes('quiz')) category = 'quiz';
    else if (lower.includes('diskusi')) category = 'diskusi';
    else if (lower.includes('terlambat') || lower.includes('susulan')) category = 'keterlambatan';

    const attachments = [];
    if (it.attachment && it.attachment.name) {
      attachments.push({
        type: 'drive',
        name: it.attachment.name,
        sub: 'Lampiran Dosen · Klik untuk buka/unduh',
        url: it.attachment.dataUrl || it.attachment.url || '#'
      });
    }

    const meetingObj = {
      id: String(it.id || `dosen_item_${idx}`),
      category,
      badgeLabel: typeRaw,
      title: it.title || 'Materi / Tugas Baru',
      taskTitle: `${typeRaw} — ${it.title || 'Aktivitas Kelas'}`,
      uploadedDate: it.uploadedDate || 'Hari ini',
      uploadedTimestamp: it.createdAtTs || (Date.now() + idx),
      deadline: formatReadableDeadline(it.deadlineRaw, it.note),
      deadlineISO: it.deadlineRaw || '',
      taskDesc: it.description || 'Silakan pelajari instruksi dari dosen dan kumpulkan hasil pekerjaan Anda.',
      attachments,
      hasDiscussionForm: category === 'diskusi'
    };

    if (category === 'quiz') {
      const cfg = it.quizConfig || {};
      const qList = Array.isArray(cfg.questions) ? cfg.questions : [];
      meetingObj.durationMinutes = parseInt(cfg.durationMinutes, 10) || 15;
      meetingObj.questionSlots = qList.map((q, qIdx) => {
        const keys = ['a', 'b', 'c', 'd'];
        const opts = (q.options || []).map((optText, oIdx) => ({
          key: keys[oIdx] || String(oIdx),
          text: optText
        }));
        const correctIdx = parseInt(q.correctOptionIndex, 10) || 0;
        return {
          slotId: `dsn_${meetingObj.id}_q${qIdx}`,
          variants: [
            {
              question: q.question || `Pertanyaan ${qIdx + 1}`,
              options: opts.length ? opts : [{ key: 'a', text: 'Jawaban A' }, { key: 'b', text: 'Jawaban B' }],
              correctKey: keys[correctIdx] || 'a'
            }
          ]
        };
      });
    }

    return meetingObj;
  }

  async function buildActiveCourse() {
    let customClasses = [];
    try {
      const parsed = JSON.parse(localStorage.getItem('lms_custom_classes_v1') || '[]');
      if (Array.isArray(parsed)) customClasses = parsed;
    } catch (_) {}

    let itemsStore = {};
    try {
      const parsed = JSON.parse(localStorage.getItem('lms_class_items_v1') || '{}');
      if (parsed && typeof parsed === 'object') itemsStore = parsed;
    } catch (_) {}

    const matchedCustomClass = customClasses.find((c) => String(c.id) === String(kelasId));
    const baseCourse = coursesData[kelasId]
      ? { ...coursesData[kelasId], meetings: [...coursesData[kelasId].meetings] }
      : {
          name: matchedCustomClass ? matchedCustomClass.name : 'Kelas Perkuliahan',
          lecturer: matchedCustomClass ? (matchedCustomClass.teacher || 'Erwin Pebriansyah') : 'Dosen Pengampu',
          students: `${matchedCustomClass ? (matchedCustomClass.students || 35) : 35} Mahasiswa Terdaftar`,
          meetings: []
        };

    if (matchedCustomClass) {
      baseCourse.name = matchedCustomClass.name || baseCourse.name;
      baseCourse.lecturer = matchedCustomClass.teacher || baseCourse.lecturer;
      if (matchedCustomClass.students) {
        baseCourse.students = `${matchedCustomClass.students} Mahasiswa Terdaftar`;
      }
    }

    const localDosenItems = Array.isArray(itemsStore[kelasId]) ? itemsStore[kelasId] : [];
    if (localDosenItems.length > 0) {
      const converted = localDosenItems.map((it, idx) => convertDosenItemToMeeting(it, idx));
      const existingIds = new Set(baseCourse.meetings.map((m) => String(m.id)));
      converted.forEach((cm) => {
        if (!existingIds.has(String(cm.id))) {
          baseCourse.meetings.unshift(cm);
        }
      });
    }
    // Ambil materi/item kelas berbasis String ID (cls-...) dari backend
    try {
      const resItems = await fetch(`${API_BASE_URL}/api/lms/class-items/${encodeURIComponent(kelasId)}`);
      if (resItems.ok) {
        const dbItems = await resItems.json();
        if (Array.isArray(dbItems) && dbItems.length > 0) {
            const converted = dbItems.map((it, idx) => {
            const parsed = { ...it };
            if (!parsed.quizConfig && parsed.quizConfigJson) {
              try { parsed.quizConfig = JSON.parse(parsed.quizConfigJson); } catch (_) {}
            }
            if (!parsed.attachment && parsed.attachmentJson) {
              try { parsed.attachment = JSON.parse(parsed.attachmentJson); } catch (_) {}
            }
            return convertDosenItemToMeeting(parsed, idx);
          });
          const existingIds = new Set(baseCourse.meetings.map((m) => String(m.id)));
          converted.forEach((cm) => {
            if (!existingIds.has(String(cm.id))) {
              baseCourse.meetings.unshift(cm);
              existingIds.add(String(cm.id));
            }
          });

        }
      }
    } catch (_) {}

    try {
      const res = await fetch(`${API_BASE_URL}/api/lms/classes/${encodeURIComponent(kelasId)}/content`);
      if (res.ok) {
        const apiData = await res.json();
        if (apiData.kelas && apiData.kelas.namaKelas) {
          baseCourse.name = apiData.kelas.namaKelas;
        }
        const existingIds = new Set(baseCourse.meetings.map((m) => String(m.id)));

        (apiData.materi || []).forEach((m) => {
          const mid = `api_mod_${m.id}`;
          if (!existingIds.has(mid)) {
            baseCourse.meetings.unshift({
              id: mid,
              category: 'pertemuan',
              badgeLabel: `Pertemuan ${m.weekNumber || 1}`,
              title: m.judul,
              taskTitle: `Modul — ${m.judul}`,
              uploadedDate: 'Terbaru',
              uploadedTimestamp: Date.now(),
              deadline: 'Sesuai Jadwal Perkuliahan',
              deadlineISO: '',
              taskDesc: m.deskripsiMateri || 'Materi perkuliahan dari dosen.',
              attachments: m.attachmentUrl ? [{ type: 'drive', name: 'Lampiran Materi', sub: m.attachmentUrl, url: m.attachmentUrl }] : []
            });
          }
        });

        (apiData.tugas || []).forEach((t) => {
          const tid = `api_tgs_${t.id}`;
          if (!existingIds.has(tid)) {
            baseCourse.meetings.unshift({
              id: tid,
              category: 'pertemuan',
              badgeLabel: 'Tugas',
              title: t.judul,
              taskTitle: `Tugas — ${t.judul}`,
              uploadedDate: 'Terbaru',
              uploadedTimestamp: Date.now(),
              deadline: formatReadableDeadline(t.deadline, 'Lihat Instruksi'),
              deadlineISO: t.deadline || '',
              taskDesc: t.instruksi || 'Kerjakan dan kumpulkan tugas Anda sebelum batas waktu.',
              attachments: []
            });
          }
        });

        (apiData.diskusi || []).forEach((d) => {
          const did = `api_dsk_${d.id}`;
          if (!existingIds.has(did)) {
            baseCourse.meetings.unshift({
              id: did,
              category: 'diskusi',
              badgeLabel: 'Diskusi',
              title: d.judul,
              taskTitle: `Forum Diskusi — ${d.judul}`,
              uploadedDate: 'Terbaru',
              uploadedTimestamp: Date.now(),
              deadline: 'Forum Terbuka',
              deadlineISO: '',
              taskDesc: d.konten || '',
              attachments: [],
              hasDiscussionForm: true
            });
          }
        });
      }
    } catch (_) {}

    return baseCourse;
  }

  // ISI SIDEBAR SECARA DINAMIS (HANYA KELAS ASLI, BUKAN DEFAULT)
  async function renderDynamicSidebar() {
    const sidebarEl = document.getElementById('sidebarCourses');
    if (!sidebarEl) return;

    let mergedClasses = [];
    try {
      const parsed = JSON.parse(localStorage.getItem('lms_custom_classes_v1') || '[]');
      if (Array.isArray(parsed)) mergedClasses = [...parsed];
    } catch (_) {}

    try {
      const userRaw = localStorage.getItem('user');
      const userObj = userRaw ? JSON.parse(userRaw) : null;
      if (userObj && userObj.id) {
        const res = await fetch(`${API_BASE_URL}/api/lms/classes/mahasiswa/${userObj.id}`);
        if (res.ok) {
          const dbList = await res.json();
          if (Array.isArray(dbList)) {
            const seenIds = new Set(mergedClasses.map((c) => String(c.id)));
            dbList.forEach((item) => {
              if (!seenIds.has(String(item.id))) {
                mergedClasses.push({
                  id: String(item.id),
                  name: item.namaKelas,
                  code: item.semester || 'TRPL 2024'
                });
              }
            });
          }
        }
      }
    } catch (_) {}

    const seenNames = new Set();
    sidebarEl.innerHTML = '';

    mergedClasses.forEach((cls) => {
      const cleanName = String(cls.name || '').trim();
      if (!cleanName || seenNames.has(cleanName.toLowerCase())) return;
      seenNames.add(cleanName.toLowerCase());

      const isActive = String(cls.id) === String(kelasId);
      const navItem = document.createElement('a');
      navItem.href = `f-kelas.html?kelasId=${encodeURIComponent(cls.id)}`;
      navItem.className = `course-nav-item ${isActive ? 'active' : ''}`;
      navItem.innerHTML = `
        <div class="course-avatar">${cleanName.charAt(0).toUpperCase()}</div>
        <div class="course-nav-meta">
          <b>${cleanName}</b>
          <small>${cls.code || 'TRPL 2024'}</small>
        </div>
      `;
      sidebarEl.appendChild(navItem);
    });
  }

  let activeCourse = await buildActiveCourse();
  await renderDynamicSidebar();

  // SIDEBAR & IDENTITAS MAHASISWA
  const sidebar = document.getElementById('sidebar');
  const sidebarOverlay = document.getElementById('sidebarOverlay');
  const menuToggleBtn = document.getElementById('menuToggleBtn');
  const logoutBtn = document.getElementById('logoutBtn');

  const userRaw = localStorage.getItem('user');
  let userObj = null;
  if (userRaw) { try { userObj = JSON.parse(userRaw); } catch (e) {} }
  const savedName = (userObj && userObj.namaLengkap) || localStorage.getItem('lms_user') || 'Mahasiswa POLTEK CWE';
  const savedEmail = (userObj && userObj.email) || localStorage.getItem('lms_email') || localStorage.getItem('email') || '';

  let deviceNonce = localStorage.getItem('lms_device_quiz_nonce');
  if (!deviceNonce) {
    deviceNonce = `${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
    localStorage.setItem('lms_device_quiz_nonce', deviceNonce);
  }

  const rawAccountId = savedEmail || (userObj && (userObj.nim || userObj.id)) || savedName;
  const uniqueStudentSeed = `${rawAccountId}::${deviceNonce}::${navigator.userAgent.slice(0, 32)}`;

  menuToggleBtn?.addEventListener('click', () => { sidebar.classList.toggle('open'); sidebarOverlay.classList.toggle('active'); });
  sidebarOverlay?.addEventListener('click', () => { sidebar.classList.remove('open'); sidebarOverlay.classList.remove('active'); });
  logoutBtn?.addEventListener('click', () => {
    localStorage.removeItem('lms_role'); localStorage.removeItem('lms_user'); localStorage.removeItem('lms_avatar'); localStorage.removeItem('user');
    document.body.classList.add('is-leaving');
    setTimeout(() => { window.location.href = '../../index.html'; }, 230);
  });

  // DOM REFERENCES
  const listWrapper = document.getElementById('pertemuanListWrapper');
  const listView = document.getElementById('pertemuanListView');
  const detailView = document.getElementById('pertemuanDetailView');
  const detailClassGrid = document.getElementById('detailClassGrid');
  const detailFeedStack = document.getElementById('detailFeedStack');
  const detailSubmissionPanel = document.getElementById('detailSubmissionPanel');
  const heroClassBadge = document.getElementById('heroClassBadge');
  const heroCourseTitle = document.getElementById('heroCourseTitle');
  const heroCourseDesc = document.getElementById('heroCourseDesc');
  const heroLecturerName = document.getElementById('heroLecturerName');
  const heroStudentCount = document.getElementById('heroStudentCount');
  const localFileInput = document.getElementById('localFileInput');
  const privacyShieldOverlay = document.getElementById('privacyShieldOverlay');

  const sortTriggerBtn = document.getElementById('sortTriggerBtn');
  const sortDropdownMenu = document.getElementById('sortDropdownMenu');
  const sortActiveLabel = document.getElementById('sortActiveLabel');
  const listCountCaption = document.getElementById('listCountCaption');

  let currentMeetingId = initialMeetingId;
  let activeSortOrder = 'newest';
  let activeCategoryFilter = 'semua';
  let quizCountdownInterval = null;
  let isQuizProtectionActive = false;
  let activeQuizMeetingRef = null;
  let lastViewportHeight = window.innerHeight;
  let lastViolationTs = 0;

  const filterLabelMap = {
    semua: 'Semua',
    pertemuan: 'Pertemuan',
    keterlambatan: 'Keterlambatan',
    diskusi: 'Diskusi',
    quiz: 'Quiz',
    belum: 'Belum Dikerjakan'
  };

  function hashStringSeed(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function mulberry32(a) {
    return function() {
      let t = a += 0x6D2B79F5;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffleUniquePerStudent(array, salt) {
    const copy = [...array];
    const rand = mulberry32(hashStringSeed(`${uniqueStudentSeed}::${salt}`));
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function isDeadlinePassed(meeting) {
    if (!meeting.deadlineISO) return false;
    const ts = new Date(meeting.deadlineISO).getTime();
    if (Number.isNaN(ts)) return false;
    return Date.now() > ts;
  }

  function getSubStorageKey(meetingId) {
    return `lms_sub_${kelasId}_${meetingId}`;
  }
  function getSubmissionState(meetingId) {
    return JSON.parse(localStorage.getItem(getSubStorageKey(meetingId)) || '{"submitted":false,"items":[]}');
  }
  function saveSubmissionState(meetingId, state) {
    localStorage.setItem(getSubStorageKey(meetingId), JSON.stringify(state));
    if (currentMeetingId === meetingId) {
      renderDetailPage(meetingId);
    } else {
      renderListPage();
    }
  }

  // SINKRONISASI PENGUMPULAN KE BACKEND TIDB CLOUD
  async function syncSubmissionToBackend(meetingId, state) {
    try {
      const payload = {
        classId: String(kelasId),
        itemId: String(meetingId),
        studentEmail: savedEmail || rawAccountId,
        studentName: savedName,
        status: state.submitted ? 'Diserahkan' : 'Belum Kumpul',
        submittedAt: new Date().toLocaleString('id-ID', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        }) + ' WIB',
        answerText: '',
        attachmentsJson: JSON.stringify(
          (state.items || []).map((it) => ({
            title: it.name || 'Lampiran',
            url: it.url && !it.url.startsWith('blob:') ? it.url : '#',
            type: String(it.badge || it.type || 'FILE').toUpperCase()
          }))
        )
      };

      const res = await fetch(`${API_BASE_URL}/api/lms/submissions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      return res.ok;
    } catch (err) {
      console.warn('Gagal mengirim pengumpulan ke backend TiDB:', err);
      return false;
    }
  }

        async function pullStudentSubmissionFromBackend(meetingId) {
      const readUser = () => {
        try {
          return JSON.parse(
            localStorage.getItem('lms_user') ||
            localStorage.getItem('user') ||
            sessionStorage.getItem('lms_user') ||
            sessionStorage.getItem('user') ||
            '{}'
          );
        } catch (_) { return {}; }
      };

      const storedUser = readUser();
      const targetEmail = String(
        (typeof userObj !== 'undefined' && userObj && userObj.email) ||
        storedUser.email ||
        localStorage.getItem('lms_email') ||
        localStorage.getItem('email') ||
        sessionStorage.getItem('lms_email') ||
        sessionStorage.getItem('email') ||
        (typeof savedEmail !== 'undefined' ? savedEmail : '') ||
        ''
      ).trim().toLowerCase();

      if (!targetEmail && !(storedUser && storedUser.name)) return null;



    try {
      const res = await fetch(
        `${API_BASE_URL}/api/lms/submissions/${encodeURIComponent(kelasId)}/${encodeURIComponent(meetingId)}`
      );
      if (!res.ok) return;
      const rows = await res.json();
      if (!Array.isArray(rows)) return;

      const targetName = String((userObj && userObj.name) || storedUser.name || '').trim().toLowerCase();
            const emailPrefix = targetEmail.split('@')[0];
      let myRows = rows.filter(
        (r) => String(r.studentEmail || '').trim().toLowerCase() === targetEmail
      );
      if (myRows.length === 0 || !myRows.some((r) => String(r.grade || '').trim() !== '')) {
        const fuzzyRows = rows.filter((r) => {
          const rEmail = String(r.studentEmail || '').trim().toLowerCase();
          const rName = String(r.studentName || '').trim().toLowerCase().replace(/\s+/g, '');
          return (
            (emailPrefix && rEmail.startsWith(emailPrefix)) ||
            (emailPrefix && rName.includes(emailPrefix)) ||
            (targetName && String(r.studentName || '').trim().toLowerCase() === targetName)
          );
        });
        if (fuzzyRows.length > 0) myRows = fuzzyRows;
      }
      if (myRows.length === 0) return null;

      // Prioritaskan baris yang sudah diberi nilai, jika belum ada ambil yang paling baru
      const mine = myRows.find((r) => String(r.grade || '').trim() !== '') || myRows[myRows.length - 1];


         if (mine && (String(mine.status || '').toLowerCase().includes('serah') || mine.grade)) {
     let items = [];
     try {
       const parsed = JSON.parse(mine.attachmentsJson || '[]');
       if (Array.isArray(parsed)) {
         items = parsed.map((f) => ({
           type: String(f.type || 'LINK').toLowerCase(),
           badge: String(f.type || 'FILE').toUpperCase(),
           name: f.title || 'Lampiran',
           subtitle: 'Tersimpan di server',
           url: f.url || '#'
         }));
       }
     } catch (_) {}

     const mergedState = {
       submitted: true,
       grade: mine.grade || '',
       items
     };

     try {
       localStorage.setItem(getSubStorageKey(meetingId), JSON.stringify(mergedState));
     } catch (_) {
       // Abaikan jika QuotaExceededError karena ukuran base64 di HP
     }

     return mergedState;
   }
   return null;

    } catch (err) {
      console.warn('Gagal tarik data dari server:', err);
    }
  }


  function getQuizStorageKey(meetingId) {
    return `lms_quiz_v3_${kelasId}_${meetingId}_${hashStringSeed(uniqueStudentSeed)}`;
  }
  function getQuizState(meetingId) {
    return JSON.parse(localStorage.getItem(getQuizStorageKey(meetingId)) || '{"started":false,"submitted":false,"slotOrder":[],"variantMap":{},"currentPos":0,"answers":{},"skipped":[],"endTime":null,"score":0,"swapAlert":false}');
  }
  function saveQuizState(meetingId, state) {
    localStorage.setItem(getQuizStorageKey(meetingId), JSON.stringify(state));
  }

  function getAnsStorageKey(meetingId) {
    return `lms_ans_${kelasId}_${meetingId}`;
  }
  function getAnswers(meetingId) {
    return JSON.parse(localStorage.getItem(getAnsStorageKey(meetingId)) || '[]');
  }
  function saveAnswers(meetingId, list) {
    localStorage.setItem(getAnsStorageKey(meetingId), JSON.stringify(list));
    renderDetailPage(meetingId);
  }

  // PROTEKSI ANTI-SCREENSHOT & PINDAH TAB SAAT QUIZ
  function triggerPrivacyShieldAndSwapQuestion() {
    if (!isQuizProtectionActive || !activeQuizMeetingRef) return;

    const now = Date.now();
    if (now - lastViolationTs < 700) {
      privacyShieldOverlay?.classList.add('active');
      return;
    }
    lastViolationTs = now;

    const m = activeQuizMeetingRef;
    const st = getQuizState(m.id);

    if (st.started && !st.submitted && Array.isArray(st.slotOrder) && st.slotOrder.length > 0) {
      const curPos = st.currentPos || 0;
      const exposedSlotId = st.slotOrder[curPos];
      const slotDef = (m.questionSlots || []).find((s) => s.slotId === exposedSlotId);

      if (slotDef && slotDef.variants && slotDef.variants.length > 1) {
        const oldVarIdx = st.variantMap[exposedSlotId] || 0;
        const nextVarIdx = (oldVarIdx + 1) % slotDef.variants.length;
        st.variantMap[exposedSlotId] = nextVarIdx;
        delete st.answers[exposedSlotId];
      }

      const unansweredPositions = [];
      st.slotOrder.forEach((sid, idx) => {
        if (!st.answers[sid]) unansweredPositions.push(idx);
      });

      if (unansweredPositions.length > 1) {
        const [removedSlot] = st.slotOrder.splice(curPos, 1);
        st.slotOrder.push(removedSlot);

        if (!(st.skipped || []).includes(removedSlot)) {
          st.skipped = [...(st.skipped || []), removedSlot];
        }

        const nextUnansweredPos = st.slotOrder.findIndex((sid) => !st.answers[sid]);
        st.currentPos = nextUnansweredPos !== -1 ? nextUnansweredPos : 0;
      }

      st.swapAlert = true;
      saveQuizState(m.id, st);
    }

    privacyShieldOverlay?.classList.add('active');
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText('Soal telah diperbarui.');
      }
    } catch (e) {}
  }

  document.getElementById('resumeQuizBtn')?.addEventListener('click', () => {
    privacyShieldOverlay?.classList.remove('active');
    lastViewportHeight = window.innerHeight;
    if (activeQuizMeetingRef) {
      renderDetailPage(activeQuizMeetingRef.id);
    }
  });

  document.addEventListener('touchstart', (e) => {
    if (isQuizProtectionActive && e.touches && e.touches.length >= 3) {
      triggerPrivacyShieldAndSwapQuestion();
    }
  }, { passive: true });

  document.addEventListener('keyup', (e) => {
    if (isQuizProtectionActive && ['PrintScreen', 'AudioVolumeDown', 'AudioVolumeUp', 'VolumeDown', 'VolumeUp'].includes(e.key)) {
      triggerPrivacyShieldAndSwapQuestion();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (!isQuizProtectionActive) return;
    const key = (e.key || '').toLowerCase();
    if (
      ['PrintScreen', 'AudioVolumeDown', 'AudioVolumeUp', 'VolumeDown', 'VolumeUp'].includes(e.key) ||
      (e.metaKey && e.shiftKey && ['3', '4', '5', 's'].includes(key)) ||
      (e.ctrlKey && e.shiftKey && ['s', 'i', 'j', 'c'].includes(key)) ||
      (e.ctrlKey && ['p', 's', 'u', 'c'].includes(key)) ||
      e.key === 'F12'
    ) {
      e.preventDefault();
      triggerPrivacyShieldAndSwapQuestion();
    }
  });

  window.addEventListener('resize', () => {
    if (!isQuizProtectionActive) return;
    if (Math.abs(window.innerHeight - lastViewportHeight) > 65) {
      triggerPrivacyShieldAndSwapQuestion();
    }
    lastViewportHeight = window.innerHeight;
  });

  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', () => {
      if (isQuizProtectionActive) triggerPrivacyShieldAndSwapQuestion();
    });
  }

  document.addEventListener('contextmenu', (e) => {
    if (isQuizProtectionActive) e.preventDefault();
  });

  window.addEventListener('blur', () => {
    if (isQuizProtectionActive) triggerPrivacyShieldAndSwapQuestion();
  });

  window.addEventListener('pagehide', () => {
    if (isQuizProtectionActive) triggerPrivacyShieldAndSwapQuestion();
  });

  document.addEventListener('visibilitychange', () => {
    if (isQuizProtectionActive && document.hidden) {
      triggerPrivacyShieldAndSwapQuestion();
    }
  });

  function enableQuizSecurity(enable, meetingObj = null) {
    isQuizProtectionActive = enable;
    activeQuizMeetingRef = enable ? meetingObj : null;
    lastViewportHeight = window.innerHeight;
    if (enable) {
      document.body.classList.add('quiz-protected-mode');
    } else {
      document.body.classList.remove('quiz-protected-mode');
      privacyShieldOverlay?.classList.remove('active');
    }
  }

  function stopQuizTimer() {
    if (quizCountdownInterval) {
      clearInterval(quizCountdownInterval);
      quizCountdownInterval = null;
    }
  }

  // Ubah teks URL (http/https) menjadi link biru yang bisa diklik + deteksi YouTube embed
  function extractYouTubeId(url) {
    const m = String(url || '').match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/i);
    return m ? m[1] : null;
  }

  function formatDescriptionWithLinks(rawText) {
    const safe = String(rawText || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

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

  // Ikon asli berwarna untuk PDF, JPG/PNG, DOC, XLS, PPT, ZIP, dll.
  function renderAttachmentLeading(item) {
    if (googleIcons[item.type]) {
      return `<img class="google-app-logo" src="${googleIcons[item.type]}" alt="${item.type}">`;
    }

    const raw = String(item.badge || item.type || item.name || '').toUpperCase();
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

    return `<span class="att-badge-text">${item.badge || 'FILE'}</span>`;
  }


  function updateUrlParam(meetingId) {
    const url = new URL(window.location.href);
    if (meetingId) {
      url.searchParams.set('pertemuan', meetingId);
    } else {
      url.searchParams.delete('pertemuan');
    }
    window.history.pushState({ pertemuan: meetingId }, '', url.toString());
  }

  function getBadgeStyleClass(category) {
    if (category === 'keterlambatan') return 'badge-late';
    if (category === 'diskusi') return 'badge-diskusi';
    if (category === 'quiz') return 'badge-quiz';
    return '';
  }

  function updateSortIndicator() {
    if (!sortActiveLabel) return;
    const orderText = activeSortOrder === 'oldest' ? 'Terlama' : 'Terbaru';
    const catText = filterLabelMap[activeCategoryFilter] || 'Semua';
    sortActiveLabel.textContent = `${catText} · ${orderText}`;
  }

  // VIEW 1: DAFTAR PERTEMUAN, MODUL, TUGAS, DISKUSI & QUIZ
  function renderListPage() {
    stopQuizTimer();
    enableQuizSecurity(false);
    currentMeetingId = null;

    document.title = `${activeCourse.name} | LMS POLTEK CWE`;
    if (heroClassBadge) heroClassBadge.textContent = `TRPL 2024 · SEMESTER AKTIF`;
    if (heroCourseTitle) heroCourseTitle.textContent = activeCourse.name;
    if (heroCourseDesc) heroCourseDesc.textContent = `Pilih sortir atau klik salah satu daftar di bawah untuk masuk ke halaman materi, diskusi, quiz, dan pengumpulan tugas.`;
    if (heroLecturerName) heroLecturerName.textContent = activeCourse.lecturer;
    if (heroStudentCount) heroStudentCount.textContent = activeCourse.students;

    if (detailView) detailView.style.display = 'none';
    if (listWrapper) listWrapper.style.display = 'block';
    updateSortIndicator();

    let items = (activeCourse.meetings || []).filter((m) => {
      const isDone = m.category === 'quiz'
        ? getQuizState(m.id).submitted
        : getSubmissionState(m.id).submitted;

      if (activeCategoryFilter === 'semua') return true;
      if (activeCategoryFilter === 'belum') return !isDone;
      return m.category === activeCategoryFilter;
    });

    items = items.sort((a, b) => {
      return activeSortOrder === 'oldest'
        ? (a.uploadedTimestamp || 0) - (b.uploadedTimestamp || 0)
        : (b.uploadedTimestamp || 0) - (a.uploadedTimestamp || 0);
    });

    if (listCountCaption) listCountCaption.textContent = `Menampilkan ${items.length} daftar`;

    if (items.length === 0) {
      listView.innerHTML = `
        <div style="background:#ffffff;border:1px solid #dbe4f0;border-radius:16px;padding:28px;text-align:center;color:#64748b;font-size:13.5px;">
          Belum ada konten untuk kategori <strong>${filterLabelMap[activeCategoryFilter]}</strong> di kelas ini.
        </div>
      `;
      return;
    }

    listView.innerHTML = items.map((m) => {
      const isQuiz = m.category === 'quiz';
      const isLate = m.category === 'keterlambatan';
      const expired = isDeadlinePassed(m);
      const quizState = isQuiz ? getQuizState(m.id) : null;
      const subState = !isQuiz ? getSubmissionState(m.id) : null;
      const isCompleted = isQuiz ? quizState.submitted : subState.submitted;

      let statusLabel = isQuiz ? 'Siap Dikerjakan' : 'Ditugaskan';
      let statusClass = '';
      if (isCompleted) {
        statusLabel = isQuiz ? `Selesai · Nilai ${quizState.score}` : 'Sudah Diserahkan';
        statusClass = 'done';
      } else if (expired) {
        statusLabel = 'Waktu Habis';
        statusClass = 'expired-tag';
      } else if (isLate) {
        statusLabel = 'Slot Susulan Aktif';
        statusClass = 'late-tag';
      }

      return `
        <button type="button" class="pertemuan-card-link ${isLate ? 'is-late-slot' : ''}" data-open-mid="${m.id}">
          <div class="pertemuan-title-group">
            <span class="pertemuan-badge ${getBadgeStyleClass(m.category)}">${m.badgeLabel}</span>
            <div class="pertemuan-info-col">
              <h2 class="pertemuan-judul">${m.title}</h2>
              <div class="pertemuan-dates-row">
                <span>Diupload: <strong>${m.uploadedDate}</strong></span>
                <span class="date-dot">•</span>
                <span class="${expired && !isCompleted ? 'deadline-text-expired' : ''}">
                  Berakhir: <strong>${m.deadline}</strong>
                </span>
              </div>
            </div>
          </div>
          <div class="pertemuan-right-meta">
            <span class="pertemuan-status-mini ${statusClass}">
              ${statusLabel}
            </span>
            <span class="pertemuan-arrow-icon">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>
            </span>
          </div>
        </button>
      `;
    }).join('');
  }

  // VIEW 2A: RENDER QUIZ 1 PER 1
  function renderQuizDetail(m, expired) {
    detailClassGrid.classList.add('single-col-quiz');
    detailView.classList.remove('has-fixed-panel');
    detailSubmissionPanel.style.display = 'none';

    const qState = getQuizState(m.id);
    const durationSec = (m.durationMinutes || 15) * 60;
    const letters = ['A', 'B', 'C', 'D'];
    const slots = m.questionSlots || [];
    const totalQ = slots.length;

    if (totalQ === 0) {
      enableQuizSecurity(false);
      detailFeedStack.innerHTML = `
        <article class="feed-card quiz-card">
          <div class="feed-header">
            <div class="feed-title-wrap">
              <h3>${m.taskTitle}</h3>
              <small>Diposting ${m.uploadedDate} oleh ${activeCourse.lecturer}</small>
            </div>
            <span class="feed-type-pill quiz">${m.badgeLabel}</span>
          </div>
          <div class="feed-body">${m.taskDesc}<br><br><em>Dosen belum menambahkan butir soal pada quiz ini.</em></div>
        </article>
      `;
      return;
    }

    function getActiveQuestionForSlot(slotId, variantMap) {
      const slotDef = slots.find((s) => s.slotId === slotId) || slots[0];
      const vIdx = (variantMap && typeof variantMap[slotId] === 'number') ? variantMap[slotId] : 0;
      const variant = slotDef.variants[vIdx % slotDef.variants.length];
      return {
        slotId: slotDef.slotId,
        variantIdx: vIdx,
        question: variant.question,
        correctKey: variant.correctKey,
        shuffledOptions: shuffleUniquePerStudent(variant.options, `${m.id}_${slotDef.slotId}_v${vIdx}`)
      };
    }

    function findNextUnansweredPos(fromPos, stateObj) {
      for (let step = 1; step <= totalQ; step++) {
        const candidatePos = (fromPos + step) % totalQ;
        const sId = stateObj.slotOrder[candidatePos];
        if (!stateObj.answers[sId]) return candidatePos;
      }
      return -1;
    }

    function submitQuizNow() {
      stopQuizTimer();
      enableQuizSecurity(false);
      const latest = getQuizState(m.id);
      if (latest.submitted) return;

      let correctCount = 0;
      (latest.slotOrder || []).forEach((sId) => {
        const qObj = getActiveQuestionForSlot(sId, latest.variantMap);
        if (latest.answers[sId] === qObj.correctKey) correctCount++;
      });
      const finalScore = totalQ > 0 ? Math.round((correctCount / totalQ) * 100) : 0;

      latest.submitted = true;
      latest.score = finalScore;
      saveQuizState(m.id, latest);

      // Kirim hasil & nilai quiz ke backend agar muncul di panel Pengumpulan Mahasiswa (Dosen)
      const userRaw = localStorage.getItem('user');
      let userObj = null;
      if (userRaw) { try { userObj = JSON.parse(userRaw); } catch (_) {} }
      const studentName = (userObj && (userObj.namaLengkap || userObj.username)) || localStorage.getItem('lms_user') || 'Mahasiswa';
      const studentEmail = (userObj && userObj.email) || localStorage.getItem('lms_email') || '';

      fetch(`${API_BASE_URL}/api/lms/submissions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          classId: String(kelasId),
          itemId: String(m.id),
          studentName: studentName,
          studentEmail: studentEmail,
          status: 'Diserahkan',
          submittedAt: new Date().toLocaleString('id-ID'),
          answerText: `Quiz selesai: ${correctCount}/${totalQ} benar`,
          attachmentsJson: '[]',
          grade: String(finalScore)
        })
      }).catch((err) => console.warn('Gagal kirim hasil quiz ke backend:', err));

      renderDetailPage(m.id);

    }

    if (!qState.started && !qState.submitted) {
      enableQuizSecurity(false);
      detailFeedStack.innerHTML = `
        <article class="feed-card quiz-card">
          <div class="feed-header">
            <div class="feed-title-wrap">
              <h3>${m.taskTitle}</h3>
              <small>Diposting ${m.uploadedDate} oleh ${activeCourse.lecturer} · Berakhir: ${m.deadline}</small>
            </div>
            <span class="feed-type-pill quiz">${m.badgeLabel}</span>
          </div>
          <div class="feed-body">${m.taskDesc}</div>

          <div style="padding:16px 18px;border-radius:12px;background:#f5f3ff;border:1px solid #ddd6fe;margin-bottom:18px;font-size:13px;color:#4c1d95;">
            <strong>Ketentuan Pengerjaan Quiz:</strong>
            <ul style="margin:6px 0 0 18px;line-height:1.7;">
              <li>Jumlah soal: <strong>${totalQ} Soal Pilihan Ganda</strong> (ditampilkan <strong>1 soal per layar</strong>).</li>
              <li>Gunakan tombol <strong>Skip Soal</strong> jika ingin melewati soal terlebih dahulu.</li>
              <li><strong>Anti-AI & Anti-Screenshot:</strong> Jika Anda mengambil screenshot atau berpindah tab saat soal tampil, soal otomatis diganti varian baru & dipindah ke akhir.</li>
              <li>Durasi pengerjaan: <strong>${m.durationMinutes || 15} Menit</strong>.</li>
            </ul>
          </div>

          ${expired
            ? `<button type="button" class="btn-submit-work expired-disabled" disabled>Batas Waktu Quiz Berakhir</button>`
            : `<button type="button" class="btn-submit-work" id="startQuizBtn" style="background:linear-gradient(135deg,#6d28d9 0%,#312e81 100%);">Mulai Quiz Sekarang (${m.durationMinutes || 15} Menit)</button>`
          }
        </article>
      `;

      document.getElementById('startQuizBtn')?.addEventListener('click', () => {
        const shuffledSlots = shuffleUniquePerStudent(slots.map((s) => s.slotId), `${m.id}_initial_order`);
        const initVariants = {};
        shuffledSlots.forEach((sId, i) => {
          const slotDef = slots.find((s) => s.slotId === sId);
          initVariants[sId] = hashStringSeed(`${uniqueStudentSeed}::${sId}::${i}`) % slotDef.variants.length;
        });

        saveQuizState(m.id, {
          started: true,
          submitted: false,
          slotOrder: shuffledSlots,
          variantMap: initVariants,
          currentPos: 0,
          answers: {},
          skipped: [],
          endTime: Date.now() + durationSec * 1000,
          score: 0,
          swapAlert: false
        });
        renderDetailPage(m.id);
      });
      return;
    }

    if (qState.submitted) {
      enableQuizSecurity(false);
      const orderList = (qState.slotOrder && qState.slotOrder.length > 0)
        ? qState.slotOrder
        : slots.map((s) => s.slotId);

      const reviewHtml = orderList.map((sId, idx) => {
        const qObj = getActiveQuestionForSlot(sId, qState.variantMap);
        const userPick = qState.answers[sId] || '';
        const optionsHtml = qObj.shuffledOptions.map((opt, oIdx) => {
          const isSelected = userPick === opt.key;
          let stateClass = '';
          if (opt.key === qObj.correctKey) stateClass = 'correct-ans';
          else if (isSelected && opt.key !== qObj.correctKey) stateClass = 'wrong-ans';

          return `
            <div class="quiz-option-label ${stateClass}" style="cursor:default;">
              <span class="quiz-opt-letter">${letters[oIdx] || (oIdx + 1)}</span>
              <span class="quiz-opt-text">${opt.text}</span>
            </div>
          `;
        }).join('');

        return `
          <div class="quiz-q-card" style="margin-bottom:14px;">
            <div class="quiz-q-header">
              <span class="quiz-q-num">Soal ${idx + 1} dari ${totalQ}</span>
              <span style="font-size:12px;font-weight:700;color:${userPick === qObj.correctKey ? '#15803d' : '#b91c1c'};">
                ${userPick === qObj.correctKey ? 'Jawaban Benar' : (userPick ? 'Jawaban Kurang Tepat' : 'Tidak Dijawab')}
              </span>
            </div>
            <div class="quiz-q-text">${qObj.question}</div>
            <div class="quiz-options-list">${optionsHtml}</div>
          </div>
        `;
      }).join('');

      detailFeedStack.innerHTML = `
        <div class="quiz-score-banner">
          <div>
            <span style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.6px;color:#6d28d9;">Hasil Evaluasi Quiz</span>
            <h3 style="font-family:'Plus Jakarta Sans',sans-serif;font-size:18px;font-weight:800;color:#0b1f3a;margin-top:2px;">Seluruh Jawaban Telah Dikumpulkan</h3>
            <p style="font-size:12.5px;color:#475569;">Peserta: <strong>${savedName}</strong> (${rawAccountId})</p>
          </div>
          <div style="text-align:right;">
            <div style="font-size:11.5px;font-weight:600;color:#64748b;">Nilai Akhir</div>
            <div class="quiz-score-num">${qState.score} / 100</div>
          </div>
        </div>
        ${reviewHtml}
      `;
      return;
    }

    // MODE PENGERJAAN AKTIF
    enableQuizSecurity(true, m);

    if (!qState.slotOrder || qState.slotOrder.length === 0) {
      qState.slotOrder = slots.map((s) => s.slotId);
      saveQuizState(m.id, qState);
    }

    let curPos = typeof qState.currentPos === 'number' ? qState.currentPos : 0;
    if (curPos < 0 || curPos >= totalQ) curPos = 0;

    const currentSlotId = qState.slotOrder[curPos];
    const currentQuestion = getActiveQuestionForSlot(currentSlotId, qState.variantMap);
    const currentPick = qState.answers[currentSlotId] || '';
    const answeredCount = Object.keys(qState.answers).length;
    const remainingUnansweredCount = totalQ - answeredCount;
    const isLastRemainingQuestion = remainingUnansweredCount === 0 || (remainingUnansweredCount === 1 && !currentPick);
    const canSkip = remainingUnansweredCount > 1;
    const isPreviouslySkipped = (qState.skipped || []).includes(currentSlotId);

    const showSwapBanner = Boolean(qState.swapAlert);
    if (showSwapBanner) {
      qState.swapAlert = false;
      saveQuizState(m.id, qState);
    }

    const stepDotsHtml = qState.slotOrder.map((sId, idx) => {
      let cls = '';
      if (idx === curPos) cls = 'current';
      else if (qState.answers[sId]) cls = 'answered';
      else if ((qState.skipped || []).includes(sId)) cls = 'skipped';
      return `<span class="q-step-dot ${cls}">${idx + 1}</span>`;
    }).join('');

    function buildDynamicWatermarks() {
      const nowStr = new Date().toLocaleTimeString('id-ID', { hour12: false });
      return Array.from({ length: 18 })
        .map(() => `<span class="quiz-watermark-text">${savedName} · ${rawAccountId} · ${nowStr}</span>`)
        .join('');
    }

    const optionsHtml = currentQuestion.shuffledOptions.map((opt, oIdx) => {
      const isSelected = currentPick === opt.key;
      return `
        <label class="quiz-option-label ${isSelected ? 'selected' : ''}">
          <input type="radio" name="active_quiz_opt" value="${opt.key}" ${isSelected ? 'checked' : ''}>
          <span class="quiz-opt-letter">${letters[oIdx] || (oIdx + 1)}</span>
          <span class="quiz-opt-text">${opt.text}</span>
        </label>
      `;
    }).join('');

    detailFeedStack.innerHTML = `
      <div class="quiz-shield-container" id="quizShieldArea">
        <div class="quiz-sticky-bar">
          <div class="quiz-timer-box">
            <span style="font-size:12.5px;font-weight:600;color:rgba(255,255,255,0.85);">Sisa Waktu:</span>
            <span class="quiz-timer-badge" id="quizCountdownDisplay">--:--</span>
          </div>
          <div class="quiz-progress-pills">${stepDotsHtml}</div>
        </div>

        ${showSwapBanner ? `
          <div class="quiz-swap-notice">
            <span>Soal sebelumnya telah dipindahkan ke urutan akhir dan diganti soal baru karena terdeteksi keluar layar / screenshot.</span>
          </div>
        ` : ''}

        <div class="quiz-q-card">
          <div class="quiz-watermark-layer" id="dynamicWatermarkLayer">${buildDynamicWatermarks()}</div>

          <div class="quiz-q-header">
            <span class="quiz-q-num">Soal ${curPos + 1} dari ${totalQ}</span>
            ${isPreviouslySkipped ? `<span class="quiz-skipped-tag">Soal yang Dilewati / Diacak Ulang</span>` : `<span style="font-size:12px;color:#64748b;">Terjawab: <strong>${answeredCount}/${totalQ}</strong></span>`}
          </div>

          <div class="quiz-q-text">${currentQuestion.question}</div>
          <div class="quiz-options-list">${optionsHtml}</div>

          <div class="quiz-nav-actions">
            <button type="button" class="btn-skip-soal" id="skipQuestionBtn" ${!canSkip ? 'disabled' : ''}>
              Lewati / Skip Soal Ini
            </button>
            <button type="button" class="btn-next-soal" id="nextOrFinishBtn" ${!currentPick ? 'disabled' : ''}>
              ${isLastRemainingQuestion ? 'Selesai & Kumpulkan Quiz' : 'Simpan & Lanjut Soal Berikutnya'}
            </button>
          </div>
        </div>
      </div>
    `;

    const nextOrFinishBtn = document.getElementById('nextOrFinishBtn');
    detailFeedStack.querySelectorAll('input[name="active_quiz_opt"]').forEach((radio) => {
      radio.addEventListener('change', () => {
        const st = getQuizState(m.id);
        st.answers[currentSlotId] = radio.value;
        st.skipped = (st.skipped || []).filter((id) => id !== currentSlotId);
        saveQuizState(m.id, st);

        detailFeedStack.querySelectorAll('.quiz-option-label').forEach((lbl) => lbl.classList.remove('selected'));
        radio.closest('.quiz-option-label').classList.add('selected');
        nextOrFinishBtn.disabled = false;
      });
    });

    const skipBtn = document.getElementById('skipQuestionBtn');
    if (skipBtn && canSkip) {
      skipBtn.addEventListener('click', () => {
        const st = getQuizState(m.id);
        if (!st.answers[currentSlotId] && !(st.skipped || []).includes(currentSlotId)) {
          st.skipped = [...(st.skipped || []), currentSlotId];
        }
        const nextPos = findNextUnansweredPos(curPos, st);
        if (nextPos !== -1) {
          st.currentPos = nextPos;
          saveQuizState(m.id, st);
          renderDetailPage(m.id);
        }
      });
    }

    nextOrFinishBtn.addEventListener('click', () => {
      const st = getQuizState(m.id);
      if (!st.answers[currentSlotId]) return;
      const nextPos = findNextUnansweredPos(curPos, st);
      if (nextPos === -1) {
        submitQuizNow();
      } else {
        st.currentPos = nextPos;
        saveQuizState(m.id, st);
        renderDetailPage(m.id);
      }
    });

    const timerEl = document.getElementById('quizCountdownDisplay');
    const wmLayerEl = document.getElementById('dynamicWatermarkLayer');
    function tickTimer() {
      const st = getQuizState(m.id);
      if (!st.endTime || st.submitted) {
        stopQuizTimer();
        return;
      }
      if (wmLayerEl) wmLayerEl.innerHTML = buildDynamicWatermarks();
      const remainingMs = st.endTime - Date.now();
      if (remainingMs <= 0) {
        if (timerEl) timerEl.textContent = '00:00';
        submitQuizNow();
        return;
      }
      const totalSec = Math.ceil(remainingMs / 1000);
      const mins = String(Math.floor(totalSec / 60)).padStart(2, '0');
      const secs = String(totalSec % 60).padStart(2, '0');
      if (timerEl) {
        timerEl.textContent = `${mins}:${secs}`;
        if (totalSec <= 120) timerEl.classList.add('warning');
      }
    }

    tickTimer();
    stopQuizTimer();
    quizCountdownInterval = setInterval(tickTimer, 1000);
  }
  window.openFilePreviewModal = function (rawUrl, fileName) {
    const safeName = fileName || 'lampiran';
    let displayUrl = rawUrl || '#';
    let isData = String(rawUrl || '').startsWith('data:');
    let isImage = /^data:image\//i.test(rawUrl) || /\.(png|jpe?g|gif|webp)$/i.test(safeName);
    let isPdf = /^data:application\/pdf/i.test(rawUrl) || /\.pdf$/i.test(safeName);

    // Konversi data: URL ke Blob URL agar tidak diblokir iframe Chrome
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

    // Hapus modal lama jika masih ada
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
      <div id="lmsPreviewBox" style="width:100%;max-width:1200px;height:90vh;background:#fff;border-radius:12px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 20px 45px rgba(0,0,0,0.35);transition:all 0.2s ease;">
        <div style="display:flex;align-items:center;justify-content:space-between;padding:12px 18px;border-bottom:1px solid #e2e8f0;background:#fff;">
          <b style="font-size:15px;color:#0f172a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-right:12px;">${safeName}</b>
          <div style="display:flex;gap:8px;flex-shrink:0;">
            <a href="${rawUrl}" download="${safeName}" style="background:#2563eb;color:#fff;padding:7px 14px;border-radius:8px;font-size:13px;font-weight:600;text-decoration:none;">Unduh File</a>
            <button type="button" id="toggleFullscreenPreviewBtn" style="background:#f1f5f9;color:#0f172a;border:1px solid #cbd5e1;padding:7px 14px;border-radius:8px;font-size:13px;font-weight:600;cursor:pointer;">Layar Penuh</button>
            <button type="button" id="closeLmsPreviewBtn" style="background:#f1f5f9;color:#0f172a;border:1px solid #cbd5e1;padding:7px 14px;border-radius:8px;font-size:13px;font-weight:600;cursor:pointer;">Tutup</button>
          </div>
        </div>
        ${contentHtml}
      </div>
    `;

    document.body.appendChild(modal);

    const previewBox = modal.querySelector('#lmsPreviewBox');
    const fsBtn = modal.querySelector('#toggleFullscreenPreviewBtn');
    let isFullscreen = false;

    fsBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      isFullscreen = !isFullscreen;
      if (isFullscreen) {
        modal.style.padding = '0';
        previewBox.style.maxWidth = '100vw';
        previewBox.style.height = '100vh';
        previewBox.style.borderRadius = '0';
        fsBtn.textContent = 'Perkecil';
      } else {
        modal.style.padding = '16px';
        previewBox.style.maxWidth = '1200px';
        previewBox.style.height = '90vh';
        previewBox.style.borderRadius = '12px';
        fsBtn.textContent = 'Layar Penuh';
      }
    });

    const closeModal = (e) => {
      if (e) {
        e.preventDefault();
        e.stopPropagation();
      }
      modal.remove();
    };
    modal.querySelector('#closeLmsPreviewBtn').addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal(e);
    });



  };


  // VIEW 2: HALAMAN DETAIL MATERI, TUGAS & DISKUSI
  async function renderDetailPage(meetingId) {
    const m = (activeCourse.meetings || []).find((item) => String(item.id) === String(meetingId));
    if (!m) {
      renderListPage();
      return;
    }

    stopQuizTimer();
    currentMeetingId = m.id;
    const isLate = m.category === 'keterlambatan';
    const isQuiz = m.category === 'quiz';
    const expired = isDeadlinePassed(m);

    document.title = `${m.badgeLabel} - ${activeCourse.name} | LMS POLTEK CWE`;
    if (heroClassBadge) heroClassBadge.textContent = `${activeCourse.name.toUpperCase()} · ${m.badgeLabel.toUpperCase()}`;
    if (heroCourseTitle) heroCourseTitle.textContent = m.title;
    if (heroCourseDesc) {
      heroCourseDesc.textContent = isLate
        ? `Slot keterlambatan dibuka dosen untuk pengumpulan susulan sebelum masa berakhir.`
        : `Diupload ${m.uploadedDate} · Berakhir ${m.deadline}`;
    }
    if (heroLecturerName) heroLecturerName.textContent = activeCourse.lecturer;
    if (heroStudentCount) heroStudentCount.textContent = activeCourse.students;

    listWrapper.style.display = 'none';
    detailView.style.display = 'block';

    if (isQuiz) {
      renderQuizDetail(m, expired);
      return;
    }

    const backendSub = await pullStudentSubmissionFromBackend(m.id);
    const subState = backendSub || getSubmissionState(m.id);

    enableQuizSecurity(false);
    detailClassGrid.classList.remove('single-col-quiz');
    detailView.classList.add('has-fixed-panel');
    detailSubmissionPanel.style.display = 'block';

    const answers = getAnswers(m.id);


    const attachmentsHtml = (m.attachments || []).map((att) => `
      <a href="${att.url}" ${att.url && att.url.startsWith('data:') ? `download="${att.name}"` : 'target="_blank" rel="noopener"'} class="lec-file-chip">
        <img class="google-app-logo" src="${googleIcons[att.type] || googleIcons.drive}" alt="${att.type}">
        <div class="lec-file-info">
          <b>${att.name}</b>
          <small>${att.sub}</small>
        </div>
      </a>
    `).join('');

    const answersHtml = answers.map((ans) => `
      <div class="answer-item">
        <b>${ans.author}</b> · <small style="color:#64748b;">${ans.time}</small>
        <div style="margin-top:3px;">${ans.text}</div>
      </div>
    `).join('');

    detailFeedStack.innerHTML = `
      <article class="feed-card ${isLate ? 'late-card' : ''}">
        <div class="feed-header">
          <div class="feed-title-wrap">
            <h3>${m.taskTitle}</h3>
            <small>Diposting ${m.uploadedDate} oleh ${activeCourse.lecturer} · Berakhir: ${m.deadline}</small>
          </div>
          <span class="feed-type-pill ${isLate ? 'late' : ''}">${m.badgeLabel}</span>
        </div>
        <div class="feed-body" style="white-space:pre-line;">${formatDescriptionWithLinks(m.taskDesc)}</div>
        ${attachmentsHtml ? `<div class="lecturer-attachments">${attachmentsHtml}</div>` : ''}
        ${m.hasDiscussionForm ? `
          <div class="question-box" style="margin-top:14px;">
            <div class="answer-list">${answersHtml}</div>
            <form class="question-input-row" id="activeQuestionForm">
              <input type="text" class="question-input" placeholder="${expired ? 'Waktu diskusi telah berakhir' : 'Tulis tanggapan atau jawaban diskusi Anda...'}" ${expired ? 'disabled' : 'required'}>
              <button type="submit" class="btn-primary-sm" ${expired ? 'disabled' : ''}>Kirim Jawaban</button>
            </form>
          </div>
        ` : ''}
      </article>
    `;

    const studentItemsHtml = subState.items.length === 0
      ? `<div class="empty-attach-box">${expired && !subState.submitted ? 'Tidak ada tugas yang dikumpulkan sebelum batas waktu.' : 'Belum ada file atau tautan yang dilampirkan.'}</div>`
      : `<div class="attached-items-list">` + subState.items.map((item, idx) => `
          <div class="attached-item">
           <a href="${item.url || '#'}" ${item.url && item.url.startsWith('data:') ? `onclick="event.preventDefault();window.openFilePreviewModal(this.getAttribute('href'), '${String(item.name || 'lampiran').replace(/'/g, '')}');"` : (item.url && item.url !== '#' ? 'target="_blank" rel="noopener"' : '')} style="display:flex;align-items:center;gap:10px;text-decoration:none;color:inherit;flex:1;min-width:0;">
            ${renderAttachmentLeading(item)}
              <div class="att-meta">
                <b>${item.name}</b>
                <small>${item.subtitle}</small>
              </div>
            </a>
            ${(!subState.submitted && !expired) ? `<button type="button" class="att-remove-btn" data-remove-idx="${idx}" title="Hapus lampiran">✕</button>` : ''}
          </div>
        `).join('') + `</div>`;

    const isGraded = Boolean(subState.grade !== undefined && subState.grade !== null && String(subState.grade).trim() !== '');

    let statusBadgeText = 'Ditugaskan';
    let statusBadgeClass = '';
    if (isGraded) {
      statusBadgeText = 'Dinilai';
      statusBadgeClass = 'submitted';
    } else if (subState.submitted) {
      statusBadgeText = 'Diserahkan';
      statusBadgeClass = 'submitted';
    } else if (expired) {
      statusBadgeText = 'Waktu Habis';
      statusBadgeClass = 'expired';
    } else if (isLate) {
      statusBadgeText = 'Susulan';
    }

    let submitBtnText = subState.items.length > 0 ? 'Serahkan Tugas' : 'Tandai Selesai';
    let submitBtnClass = '';
    let submitBtnDisabled = false;

    if (isGraded) {
      submitBtnText = 'Sudah Dinilai (Terkunci)';
      submitBtnClass = 'expired-disabled';
      submitBtnDisabled = true;
    } else if (expired) {
      submitBtnText = subState.submitted ? 'Sudah Diserahkan (Terkunci)' : 'Batas Waktu Berakhir';
      submitBtnClass = 'expired-disabled';
      submitBtnDisabled = true;
    } else if (subState.submitted) {
      submitBtnText = 'Batalkan Pengiriman';
      submitBtnClass = 'unsubmit';
    }

    const gradeCardHtml = isGraded ? `
      <div style="margin:12px 0;padding:12px 14px;border-radius:12px;background:#eff6ff;border:1px solid #bfdbfe;display:flex;align-items:center;justify-content:space-between;">
        <div>
          <div style="font-size:11.5px;font-weight:700;color:#1d4ed8;text-transform:uppercase;letter-spacing:0.4px;">Nilai Anda</div>
          <div style="font-size:12px;color:#475569;">Sudah dinilai oleh dosen</div>
        </div>
        <div style="font-size:22px;font-weight:800;color:#1e3a8a;">${subState.grade} <span style="font-size:13px;font-weight:600;color:#64748b;">/ 100</span></div>
      </div>
    ` : '';

    detailSubmissionPanel.innerHTML = `
      <div class="sub-panel-header">
        <h2>Tugas Anda</h2>
        <span class="sub-status-pill ${statusBadgeClass}">${statusBadgeText}</span>
      </div>
      <p class="sub-task-caption">${m.taskTitle}</p>
      <div class="sub-deadline-box ${expired ? 'expired' : ''}">
        <span>${expired ? 'Masa pengumpulan berakhir pada:' : 'Batas akhir pengumpulan:'} <strong>${m.deadline}</strong></span>
      </div>

      ${gradeCardHtml}

      ${studentItemsHtml}

      ${(!subState.submitted && !expired && !isGraded) ? `
        <div class="add-create-wrapper">
          <button type="button" class="btn-add-create" id="toggleAddMenuBtn">
            <span>+ Tambah atau buat</span>
          </button>

          <div class="add-create-menu" id="addCreateMenu">
            <div class="menu-group-title">Lampirkan dari</div>
            <button type="button" class="menu-option" data-action="drive">
              <img src="${googleIcons.drive}" alt="Google Drive">
              <span>Google Drive</span>
            </button>
            <button type="button" class="menu-option" data-action="link">
              <span class="menu-tag">URL</span>
              <span>Link / Tautan</span>
            </button>
            <button type="button" class="menu-option" data-action="file">
              <span class="menu-tag">FILE</span>
              <span>Upload File dari Perangkat</span>
            </button>

            <div class="menu-divider"></div>
            <div class="menu-group-title">Buat baru (Google Workspace)</div>

            <button type="button" class="menu-option" data-action="create-docs">
              <img src="${googleIcons.docs}" alt="Google Docs">
              <span>Google Dokumen</span>
            </button>
            <button type="button" class="menu-option" data-action="create-sheets">
              <img src="${googleIcons.sheets}" alt="Google Sheets">
              <span>Google Spreadsheet</span>
            </button>
            <button type="button" class="menu-option" data-action="create-slides">
              <img src="${googleIcons.slides}" alt="Google Slides">
              <span>Google Slide</span>
            </button>
          </div>
        </div>
      ` : ''}

      <button type="button" class="btn-submit-work ${submitBtnClass}" id="submitWorkBtn" ${submitBtnDisabled ? 'disabled style="background:#cbd5e1;color:#475569;cursor:not-allowed;border:none;"' : ''}>
        ${submitBtnText}
      </button>
    `;

    const qForm = document.getElementById('activeQuestionForm');
    if (qForm && !expired) {
      qForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = qForm.querySelector('.question-input');
        const text = input.value.trim();
        if (!text) return;
        const list = getAnswers(m.id);
        list.push({ author: savedName, time: 'Baru saja', text });
        saveAnswers(m.id, list);
      });
    }

    detailSubmissionPanel.querySelectorAll('[data-remove-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (expired) return;
        const idx = Number(btn.dataset.removeIdx);
        const state = getSubmissionState(m.id);
        state.items.splice(idx, 1);
        saveSubmissionState(m.id, state);
      });
    });

    const toggleMenuBtn = document.getElementById('toggleAddMenuBtn');
    const addCreateMenu = document.getElementById('addCreateMenu');
    if (toggleMenuBtn && addCreateMenu) {
      toggleMenuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        addCreateMenu.classList.toggle('open');
      });
    }

    detailSubmissionPanel.querySelectorAll('.menu-option').forEach((opt) => {
      opt.addEventListener('click', () => {
        if (expired) return;
        const action = opt.dataset.action;
        if (addCreateMenu) addCreateMenu.classList.remove('open');

        if (action === 'file') {
          localFileInput.click();
        } else if (action === 'link') {
          openModal('link');
        } else if (action === 'drive') {
          openModal('drive');
        } else if (action === 'create-docs') {
          const state = getSubmissionState(m.id);
          state.items.push({ type: 'docs', name: `${savedName} - Laporan ${m.badgeLabel}`, subtitle: 'Google Dokumen', url: 'https://docs.google.com/document/create' });
          saveSubmissionState(m.id, state);
          window.open('https://docs.google.com/document/create', '_blank', 'noopener');
        } else if (action === 'create-sheets') {
          const state = getSubmissionState(m.id);
          state.items.push({ type: 'sheets', name: `${savedName} - Spreadsheet ${m.badgeLabel}`, subtitle: 'Google Spreadsheet', url: 'https://docs.google.com/spreadsheets/create' });
          saveSubmissionState(m.id, state);
          window.open('https://docs.google.com/spreadsheets/create', '_blank', 'noopener');
        } else if (action === 'create-slides') {
          const state = getSubmissionState(m.id);
          state.items.push({ type: 'slides', name: `${savedName} - Presentasi ${m.badgeLabel}`, subtitle: 'Google Slide', url: 'https://docs.google.com/presentation/create' });
          saveSubmissionState(m.id, state);
          window.open('https://docs.google.com/presentation/create', '_blank', 'noopener');
        }
      });
    });

    const submitWorkBtn = document.getElementById('submitWorkBtn');
    if (submitWorkBtn && !expired && !isGraded) {

      submitWorkBtn.addEventListener('click', async () => {
        const state = getSubmissionState(m.id);
        state.submitted = !state.submitted;
        submitWorkBtn.disabled = true;
        submitWorkBtn.textContent = state.submitted ? 'Mengirim ke Server...' : 'Membatalkan...';

        await syncSubmissionToBackend(m.id, state);
        saveSubmissionState(m.id, state);
      });
    }
  }

  // EVENT DROPDOWN SORTIR & FILTER
  sortTriggerBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    sortDropdownMenu.classList.toggle('open');
  });

  sortDropdownMenu?.querySelectorAll('[data-sort-order]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeSortOrder = btn.dataset.sortOrder;
      sortDropdownMenu.querySelectorAll('[data-sort-order]').forEach((b) => {
        const isSel = b.dataset.sortOrder === activeSortOrder;
        b.classList.toggle('selected', isSel);
        b.querySelector('.sort-check').textContent = isSel ? '✓' : '';
      });
      sortDropdownMenu.classList.remove('open');
      renderListPage();
    });
  });

  sortDropdownMenu?.querySelectorAll('[data-filter-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategoryFilter = btn.dataset.filterCat;
      sortDropdownMenu.querySelectorAll('[data-filter-cat]').forEach((b) => {
        const isSel = b.dataset.filterCat === activeCategoryFilter;
        b.classList.toggle('selected', isSel);
        b.querySelector('.sort-check').textContent = isSel ? '✓' : '';
      });
      sortDropdownMenu.classList.remove('open');
      renderListPage();
    });
  });

  listView?.addEventListener('click', (e) => {
    const cardBtn = e.target.closest('[data-open-mid]');
    if (!cardBtn) return;
    const mid = cardBtn.dataset.openMid;
    updateUrlParam(mid);
    renderDetailPage(mid);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  document.getElementById('backToMeetingsBtn')?.addEventListener('click', () => {
    updateUrlParam(null);
    renderListPage();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  window.addEventListener('popstate', () => {
    const p = new URLSearchParams(window.location.search).get('pertemuan');
    if (p) renderDetailPage(p);
    else renderListPage();
  });

  document.addEventListener('click', () => {
    const menu = document.getElementById('addCreateMenu');
    if (menu) menu.classList.remove('open');
    sortDropdownMenu?.classList.remove('open');
  });

  // MODAL LINK & GOOGLE DRIVE
  const modal = document.getElementById('attachmentModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalGoogleIcon = document.getElementById('modalGoogleIcon');
  const linkFormSection = document.getElementById('linkFormSection');
  const drivePickerSection = document.getElementById('drivePickerSection');
  let currentModalMode = 'link';

  function openModal(mode) {
    currentModalMode = mode;
    if (mode === 'link') {
      modalGoogleIcon.style.display = 'none';
      modalTitle.textContent = 'Tambahkan Tautan / Link';
      modalDesc.textContent = 'Masukkan tautan dokumen, Google Drive, atau repository kode Anda.';
      linkFormSection.style.display = 'block';
      drivePickerSection.style.display = 'none';
      document.getElementById('linkTitleInput').value = '';
      document.getElementById('linkUrlInput').value = '';
    } else {
      modalGoogleIcon.style.display = 'block';
      modalTitle.textContent = 'Sisipkan dari Google Drive';
      modalDesc.textContent = 'Pilih file dari Google Drive Anda atau tempelkan tautan file Drive.';
      linkFormSection.style.display = 'none';
      drivePickerSection.style.display = 'block';
      document.getElementById('customDriveUrl').value = '';
    }
    modal.classList.add('open');
  }

  document.getElementById('closeModalBtn')?.addEventListener('click', () => modal.classList.remove('open'));

  document.querySelectorAll('.drive-item-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!currentMeetingId) return;
      const state = getSubmissionState(currentMeetingId);
      state.items.push({
        type: btn.dataset.driveType,
        name: btn.dataset.driveName,
        subtitle: 'Google Drive',
        url: btn.dataset.driveUrl
      });
      modal.classList.remove('open');
      saveSubmissionState(currentMeetingId, state);
    });
  });

  document.getElementById('confirmModalBtn')?.addEventListener('click', () => {
    if (!currentMeetingId) return;
    const state = getSubmissionState(currentMeetingId);
    if (currentModalMode === 'link') {
      const title = document.getElementById('linkTitleInput').value.trim() || 'Tautan Tugas Mahasiswa';
      const url = document.getElementById('linkUrlInput').value.trim();
      if (!url) return;
      state.items.push({ type: 'link', badge: 'LINK', name: title, subtitle: url, url });
    } else {
      const driveUrl = document.getElementById('customDriveUrl').value.trim();
      if (!driveUrl) return;
      state.items.push({ type: 'drive', name: 'Lampiran Google Drive', subtitle: driveUrl, url: driveUrl });
    }
    modal.classList.remove('open');
    saveSubmissionState(currentMeetingId, state);
  });

  localFileInput?.addEventListener('change', (e) => {
    if (!currentMeetingId) return;
    const files = Array.from(e.target.files || []);
    localFileInput.value = '';
    if (files.length === 0) return;

    files.forEach((f) => {
      const sizeKB = Math.max(1, Math.round(f.size / 1024));
      const ext = (f.name.split('.').pop() || 'FILE').toUpperCase().slice(0, 4);

      if (f.size <= 2 * 1024 * 1024) {
        const reader = new FileReader();
        reader.onload = () => {
          const state = getSubmissionState(currentMeetingId);
          state.items.push({
            type: 'file',
            badge: ext,
            name: f.name,
            subtitle: `File Perangkat · ${sizeKB} KB`,
            url: reader.result
          });
          saveSubmissionState(currentMeetingId, state);
        };
        reader.readAsDataURL(f);
      } else {
        const state = getSubmissionState(currentMeetingId);
        state.items.push({
          type: 'file',
          badge: ext,
          name: f.name,
          subtitle: `File Perangkat · ${sizeKB} KB`,
          url: URL.createObjectURL(f)
        });
        saveSubmissionState(currentMeetingId, state);
      }
    });
  });

  window.addEventListener('storage', async (e) => {
    if (e.key === 'lms_custom_classes_v1' || e.key === 'lms_class_items_v1') {
      activeCourse = await buildActiveCourse();
      await renderDynamicSidebar();
      if (currentMeetingId) renderDetailPage(currentMeetingId);
      else renderListPage();
    }
  });

  if (initialMeetingId) {
    renderDetailPage(initialMeetingId);
  } else {
    renderListPage();
  }

  setTimeout(() => document.body.classList.remove('is-loading'), 420);
});
