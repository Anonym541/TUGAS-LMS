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

  // DATA DEFAULT MATA KULIAH
  // const coursesData = {
  //   '1': {
  //     name: 'Matematika Terapan',
  //     lecturer: 'Laksmi Anindyati',
  //     students: '40 Mahasiswa Terdaftar',
  //     meetings: [
  //       {
  //         id: 'p1',
  //         category: 'pertemuan',
  //         badgeLabel: 'Pertemuan 1',
  //         title: 'Konsep Dasar Matriks & Operasi Aljabar Linear',
  //         taskTitle: 'Tugas 1 — Operasi Dasar & Determinan Matriks',
  //         uploadedDate: '08 Nov 2026',
  //         uploadedTimestamp: 1762560000000,
  //         deadline: '15 Nov 2026, 23:59 WIB',
  //         deadlineISO: '2026-11-15T23:59:00+07:00',
  //         taskDesc: 'Pelajari modul pengantar matriks terlampir, kemudian kerjakan latihan soal nomor 1–5 dan unggah laporan Anda melalui panel Tugas Anda.',
  //         attachments: [
  //           { type: 'drive', name: 'Modul_Pertemuan_01_Matriks.pdf', sub: 'Google Drive · Materi Dosen', url: 'https://drive.google.com' }
  //         ]
  //       },
  //       {
  //         id: 'p2',
  //         category: 'pertemuan',
  //         badgeLabel: 'Pertemuan 2',
  //         title: 'Aplikasi Matriks & Transformasi Linear',
  //         taskTitle: 'Tugas 2 — Aplikasi Matriks & Transformasi Linear',
  //         uploadedDate: '22 Nov 2026',
  //         uploadedTimestamp: 1763769600000,
  //         deadline: '20 Des 2026, 23:59 WIB',
  //         deadlineISO: '2026-12-20T23:59:00+07:00',
  //         taskDesc: 'Silakan pelajari modul praktikum terlampir, kemudian kumpulkan laporan praktikum beserta kode program Anda melalui panel Tugas Anda.',
  //         attachments: [
  //           { type: 'drive', name: 'Modul_Praktikum_Pertemuan_2.pdf', sub: 'Google Drive · Materi Dosen', url: 'https://drive.google.com' },
  //           { type: 'docs', name: 'Template_Laporan_Praktikum.docx', sub: 'Google Docs · Format Laporan', url: 'https://docs.google.com/document/u/0/' }
  //         ]
  //       },
  //       {
  //         id: 'late-1',
  //         category: 'keterlambatan',
  //         badgeLabel: 'Keterlambatan',
  //         title: 'Susulan Pengumpulan Tugas 1 & 2 (Perpanjangan Waktu)',
  //         taskTitle: 'Slot Keterlambatan — Pengumpulan Susulan Matriks',
  //         uploadedDate: '01 Des 2026',
  //         uploadedTimestamp: 1764547200000,
  //         deadline: '25 Des 2026, 23:59 WIB',
  //         deadlineISO: '2026-12-25T23:59:00+07:00',
  //         taskDesc: 'Slot khusus dibuka oleh dosen bagi mahasiswa yang terlambat mengumpulkan atau melewati batas waktu pada Tugas 1 dan Tugas 2. Silakan unggah berkas susulan Anda sebelum masa berakhir.',
  //         attachments: [
  //           { type: 'docs', name: 'Format_Surat_Keterangan_Susulan.docx', sub: 'Google Docs · Lampiran Opsional', url: 'https://docs.google.com/document/u/0/' }
  //         ]
  //       },
  //       {
  //         id: 'diskusi-1',
  //         category: 'diskusi',
  //         badgeLabel: 'Diskusi',
  //         title: 'Penerapan Eigenvalue pada Pengolahan Citra Digital',
  //         taskTitle: 'Forum Diskusi Kelas — 100 Poin Keaktifan',
  //         uploadedDate: '01 Des 2026',
  //         uploadedTimestamp: 1764558000000,
  //         deadline: '25 Des 2026, 23:59 WIB',
  //         deadlineISO: '2026-12-25T23:59:00+07:00',
  //         taskDesc: 'Bagaimana konsep matriks transformasi dan eigenvalue digunakan untuk melakukan rotasi serta penskalaan objek pada grafika komputer? Tuliskan analisis singkat Anda di kolom diskusi di bawah.',
  //         attachments: [],
  //         hasDiscussionForm: true
  //       },
  //       {
  //         id: 'quiz-1',
  //         category: 'quiz',
  //         badgeLabel: 'Quiz 1',
  //         title: 'Evaluasi Tengah Modul: Determinan, Invers & SPL',
  //         taskTitle: 'Quiz 1 — Aljabar Linear & Eliminasi Gauss-Jordan',
  //         uploadedDate: '01 Des 2026',
  //         uploadedTimestamp: 1764568800000,
  //         deadline: '25 Des 2026, 21:00 WIB',
  //         deadlineISO: '2026-12-25T21:00:00+07:00',
  //         durationMinutes: 15,
  //         taskDesc: 'Soal ditampilkan 1 per 1 dengan urutan acak unik per akun. Jika Anda keluar halaman atau mengambil screenshot, soal akan otomatis diganti & dipindahkan.',
  //         questionSlots: [
  //           {
  //             slotId: 'mtk_s1',
  //             variants: [
  //               {
  //                 question: 'Diketahui matriks A = [[4, 3], [2, 5]]. Berapakah nilai determinan matriks A (det(A))?',
  //                 options: [
  //                   { key: 'a', text: '14' },
  //                   { key: 'b', text: '26' },
  //                   { key: 'c', text: '12' },
  //                   { key: 'd', text: '20' }
  //                 ],
  //                 correctKey: 'a'
  //               },
  //               {
  //                 question: 'Diketahui matriks B = [[6, 2], [4, 3]]. Berapakah nilai determinan matriks B (det(B))?',
  //                 options: [
  //                   { key: 'a', text: '10' },
  //                   { key: 'b', text: '26' },
  //                   { key: 'c', text: '18' },
  //                   { key: 'd', text: '8' }
  //                 ],
  //                 correctKey: 'a'
  //               }
  //             ]
  //           },
  //           {
  //             slotId: 'mtk_s2',
  //             variants: [
  //               {
  //                 question: 'Jika matriks A berordo 3 × 4 dan matriks B berordo 4 × 2, maka ordo hasil perkalian matriks A × B adalah...',
  //                 options: [
  //                   { key: 'a', text: '3 × 2' },
  //                   { key: 'b', text: '4 × 4' },
  //                   { key: 'c', text: '2 × 3' },
  //                   { key: 'd', text: '3 × 4' }
  //                 ],
  //                 correctKey: 'a'
  //               }
  //             ]
  //           }
  //         ]
  //       }
  //     ]
  //   },
  //   '2': {
  //     name: 'Pemrograman Dasar',
  //     lecturer: 'Laksmi Anindyati',
  //     students: '38 Mahasiswa Terdaftar',
  //     meetings: [
  //       {
  //         id: 'p1',
  //         category: 'pertemuan',
  //         badgeLabel: 'Pertemuan 1',
  //         title: 'Pengenalan Algoritma, Tipe Data & Struktur Kontrol',
  //         taskTitle: 'Praktikum 1 — Percabangan & Perulangan Java',
  //         uploadedDate: '09 Nov 2026',
  //         uploadedTimestamp: 1762646400000,
  //         deadline: '22 Des 2026, 23:59 WIB',
  //         deadlineISO: '2026-12-22T23:59:00+07:00',
  //         taskDesc: 'Buat program Java berbasis konsol untuk menghitung indeks prestasi mahasiswa menggunakan percabangan dan perulangan.',
  //         attachments: [
  //           { type: 'drive', name: 'Modul_01_Dasar_Java.pdf', sub: 'Google Drive · Materi Dosen', url: 'https://drive.google.com' }
  //         ]
  //       },
  //       {
  //         id: 'p2',
  //         category: 'pertemuan',
  //         badgeLabel: 'Pertemuan 2',
  //         title: 'Modularisasi Fungsi & Struktur Data Array',
  //         taskTitle: 'Pengambilan Nilai Praktikum — Modularisasi & Struktur Data',
  //         uploadedDate: '23 Nov 2026',
  //         uploadedTimestamp: 1763856000000,
  //         deadline: '24 Des 2026, 23:59 WIB',
  //         deadlineISO: '2026-12-24T23:59:00+07:00',
  //         taskDesc: 'Silakan pelajari modul praktikum terlampir, kemudian kumpulkan laporan praktikum beserta kode program Anda melalui panel Tugas Anda.',
  //         attachments: [
  //           { type: 'drive', name: 'Modul_Praktikum_Pertemuan_2.pdf', sub: 'Google Drive · Materi Dosen', url: 'https://drive.google.com' },
  //           { type: 'docs', name: 'Template_Laporan_Praktikum.docx', sub: 'Google Docs · Format Laporan', url: 'https://docs.google.com/document/u/0/' }
  //         ]
  //       },
  //       {
  //         id: 'late-1',
  //         category: 'keterlambatan',
  //         badgeLabel: 'Keterlambatan',
  //         title: 'Susulan Praktikum 1 & 2 (Perpanjangan Waktu)',
  //         taskTitle: 'Slot Keterlambatan — Susulan Kode Program Java',
  //         uploadedDate: '01 Des 2026',
  //         uploadedTimestamp: 1764547200000,
  //         deadline: '26 Des 2026, 23:59 WIB',
  //         deadlineISO: '2026-12-26T23:59:00+07:00',
  //         taskDesc: 'Slot keterlambatan yang dibuka dosen bagi mahasiswa yang terlewat deadline Praktikum 1 atau 2. Unggah file .java / .zip beserta laporan PDF Anda.',
  //         attachments: []
  //       },
  //       {
  //         id: 'diskusi-1',
  //         category: 'diskusi',
  //         badgeLabel: 'Diskusi',
  //         title: 'Efisiensi Pencarian Linear vs Biner pada Dataset Besar',
  //         taskTitle: 'Diskusi Kelas — Analisis Kompleksitas Waktu',
  //         uploadedDate: '01 Des 2026',
  //         uploadedTimestamp: 1764558000000,
  //         deadline: '26 Des 2026, 23:59 WIB',
  //         deadlineISO: '2026-12-26T23:59:00+07:00',
  //         taskDesc: 'Jelaskan perbedaan kompleksitas waktu antara pencarian linear dan pencarian biner, serta berikan contoh penerapannya pada aplikasi kampus!',
  //         attachments: [],
  //         hasDiscussionForm: true
  //       },
  //       {
  //         id: 'quiz-1',
  //         category: 'quiz',
  //         badgeLabel: 'Quiz 1',
  //         title: 'Quiz Logika Pemrograman, Array & Method Java',
  //         taskTitle: 'Quiz 1 — Pemrograman Dasar Java',
  //         uploadedDate: '01 Des 2026',
  //         uploadedTimestamp: 1764568800000,
  //         deadline: '26 Des 2026, 20:00 WIB',
  //         deadlineISO: '2026-12-26T20:00:00+07:00',
  //         durationMinutes: 15,
  //         taskDesc: 'Kerjakan soal pilihan ganda satu per satu. Jika Anda keluar atau screenshot layar, soal otomatis berpindah & diganti varian lain.',
  //         questionSlots: [
  //           {
  //             slotId: 'pd_s1',
  //             variants: [
  //               {
  //                 question: 'Berapakah output dari ekspresi Java: System.out.println(17 % 5 + 2 * 3); ?',
  //                 options: [
  //                   { key: 'a', text: '8' },
  //                   { key: 'b', text: '12' },
  //                   { key: 'c', text: '9' },
  //                   { key: 'd', text: '15' }
  //                 ],
  //                 correctKey: 'a'
  //               },
  //               {
  //                 question: 'Berapakah output dari ekspresi Java: System.out.println(23 % 4 + 3 * 2); ?',
  //                 options: [
  //                   { key: 'a', text: '9' },
  //                   { key: 'b', text: '12' },
  //                   { key: 'c', text: '11' },
  //                   { key: 'd', text: '6' }
  //                 ],
  //                 correctKey: 'a'
  //               }
  //             ]
  //           },
  //           {
  //             slotId: 'pd_s2',
  //             variants: [
  //               {
  //                 question: 'Diketahui int[] data = {14, 27, 35, 42, 59};. Nilai dari data[3] adalah...',
  //                 options: [
  //                   { key: 'a', text: '42' },
  //                   { key: 'b', text: '35' },
  //                   { key: 'c', text: '59' },
  //                   { key: 'd', text: '27' }
  //                 ],
  //                 correctKey: 'a'
  //               }
  //             ]
  //           }
  //         ]
  //       }
  //     ]
  //   },
  //   '3': {
  //     name: 'Rekayasa Perangkat Lunak',
  //     lecturer: 'Dwi Prasetyo',
  //     students: '36 Mahasiswa Terdaftar',
  //     meetings: [
  //       {
  //         id: 'p1',
  //         category: 'pertemuan',
  //         badgeLabel: 'Pertemuan 1',
  //         title: 'Software Development Life Cycle (SDLC) & Agile',
  //         taskTitle: 'Tugas 1 — Perbandingan Model Waterfall dan Scrum',
  //         uploadedDate: '10 Nov 2026',
  //         uploadedTimestamp: 1762732800000,
  //         deadline: '22 Des 2026, 23:59 WIB',
  //         deadlineISO: '2026-12-22T23:59:00+07:00',
  //         taskDesc: 'Analisis studi kasus pengembangan sistem akademik dan tentukan metodologi SDLC yang paling sesuai beserta alasannya.',
  //         attachments: [
  //           { type: 'slides', name: 'Materi_01_SDLC_Agile.pptx', sub: 'Google Slides · Slide Kuliah', url: 'https://docs.google.com/presentation/u/0/' }
  //         ]
  //       },
  //       {
  //         id: 'diskusi-1',
  //         category: 'diskusi',
  //         badgeLabel: 'Diskusi',
  //         title: 'Kebutuhan Fungsional vs Non-Fungsional Sistem Akademik',
  //         taskTitle: 'Diskusi Kelas — Spesifikasi Kebutuhan Sistem',
  //         uploadedDate: '01 Des 2026',
  //         uploadedTimestamp: 1764558000000,
  //         deadline: '25 Des 2026, 23:59 WIB',
  //         deadlineISO: '2026-12-25T23:59:00+07:00',
  //         taskDesc: 'Sebutkan 3 contoh kebutuhan non-fungsional krusial saat merancang sistem informasi akademik berbasis web!',
  //         attachments: [],
  //         hasDiscussionForm: true
  //       }
  //     ]
  //   }
  // };

  const params = new URLSearchParams(window.location.search);
  const kelasId = params.get('kelasId') || '2';
  const initialMeetingId = params.get('pertemuan') || null;

  function formatBytes(bytes) {
    if (!bytes || bytes <= 0) return '0 KB';
    if (bytes < 1024 * 1024) {
      return `${Math.max(1, Math.round(bytes / 1024))} KB`;
    }
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }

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

    try {
      const resCls = await fetch(`${API_BASE_URL}/api/lms/custom-classes`);
      if (resCls.ok) {
        const dbCustom = await resCls.json();
        if (Array.isArray(dbCustom)) {
          const mapCls = new Map(customClasses.map((c) => [String(c.id), c]));
          dbCustom.forEach((c) => {
            mapCls.set(String(c.id), {
              id: String(c.id),
              name: c.name,
              code: c.code || 'TRPL 2024',
              teacher: c.teacher || 'Erwin Pebriansyah',
              students: c.students || 35,
              bannerTheme: c.bannerTheme || ''
            });
          });
          customClasses = Array.from(mapCls.values());
          localStorage.setItem('lms_custom_classes_v1', JSON.stringify(customClasses));
        }
      }
    } catch (_) {}

    let itemsStore = {};
    try {
      const parsed = JSON.parse(localStorage.getItem('lms_class_items_v1') || '{}');
      if (parsed && typeof parsed === 'object') itemsStore = parsed;
    } catch (_) {}

    try {
      const resItems = await fetch(`${API_BASE_URL}/api/lms/class-items/${encodeURIComponent(kelasId)}`);
      if (resItems.ok) {
        const dbItems = await resItems.json();
        if (Array.isArray(dbItems) && dbItems.length > 0) {
          const mappedItems = dbItems.map((it) => {
            let attachment = null;
            let quizConfig = null;
            try { if (it.attachmentJson) attachment = JSON.parse(it.attachmentJson); } catch (_) {}
            try { if (it.quizConfigJson) quizConfig = JSON.parse(it.quizConfigJson); } catch (_) {}
            return {
              id: String(it.id),
              type: it.type || 'Modul',
              title: it.title || '',
              description: it.description || '',
              deadlineRaw: it.deadlineRaw || '',
              note: it.note || 'Tanpa batas waktu',
              attachment,
              quizConfig
            };
          });
          itemsStore[kelasId] = mappedItems;
          localStorage.setItem('lms_class_items_v1', JSON.stringify(itemsStore));
        }
      }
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

    if (/^\d+$/.test(String(kelasId))) {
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
    }

    return baseCourse;
  }

  let activeCourse = await buildActiveCourse();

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

  // SINKRONISASI PENGUMPULAN KE BACKEND DENGAN PROGRESS BAR REAL-TIME (XHR)
  function syncSubmissionToBackend(meetingId, state, onProgress) {
    return new Promise((resolve) => {
      try {
        const payloadObj = {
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

        const bodyStr = JSON.stringify(payloadObj);
        const xhr = new XMLHttpRequest();
        xhr.open('POST', `${API_BASE_URL}/api/lms/submissions`, true);
        xhr.setRequestHeader('Content-Type', 'application/json');

        xhr.upload.onprogress = (e) => {
          if (typeof onProgress === 'function' && e.lengthComputable && e.total > 0) {
            const percent = Math.min(99, Math.round((e.loaded / e.total) * 100));
            onProgress(percent, e.loaded, e.total);
          }
        };

        xhr.onload = () => {
          if (xhr.status >= 200 && xhr.status < 300) {
            if (typeof onProgress === 'function') {
              onProgress(100, bodyStr.length, bodyStr.length);
            }
            resolve(true);
          } else {
            alert(`Gagal simpan ke server (HTTP ${xhr.status}):\n${(xhr.responseText || '').slice(0, 200)}`);
            resolve(false);
          }
        };

        xhr.onerror = () => {
          alert('Koneksi ke backend gagal. Pastikan Spring Boot di Codespaces menyala dan Port 8080 berstatus Public.');
          resolve(false);
        };

        xhr.send(bodyStr);
      } catch (err) {
        alert(`Koneksi ke backend gagal: ${err.message}`);
        resolve(false);
      }
    });
  }

  // SINKRONISASI STATUS & LAMPIRAN DARI TIDB CLOUD (SELALU AMBIL ID TERBARU)
  async function pullStudentSubmissionFromBackend(meetingId) {
    try {
      const res = await fetch(
        `${API_BASE_URL}/api/lms/submissions/${encodeURIComponent(kelasId)}/${encodeURIComponent(meetingId)}`
      );
      if (!res.ok) return;
      const rows = await res.json();
      if (!Array.isArray(rows) || rows.length === 0) return;

      const myEmail = (savedEmail || '').trim().toLowerCase();
      const myName = (savedName || '').trim().toLowerCase();

      const myRows = rows.filter((r) => {
        const rowEmail = String(r.studentEmail || '').trim().toLowerCase();
        const rowName = String(r.studentName || '').trim().toLowerCase();
        return (myEmail && rowEmail === myEmail) || (myName && rowName === myName);
      });

      if (myRows.length === 0) return;

      // Ambil baris dengan ID paling besar (data paling baru di TiDB Cloud)
      const mine = myRows.reduce((latest, cur) =>
        Number(cur.id || 0) >= Number(latest.id || 0) ? cur : latest
      );

      if (!mine) return;

      const isSubmittedInDb = String(mine.status || '').toLowerCase().includes('serah');
      let items = [];
      try {
        const parsed = JSON.parse(mine.attachmentsJson || '[]');
        if (Array.isArray(parsed)) {
          items = parsed.map((f) => ({
            type: String(f.type || 'LINK').toLowerCase(),
            badge: String(f.type || 'FILE').toUpperCase(),
            name: f.title || 'Lampiran',
            subtitle: f.url && f.url !== '#' ? (f.url.startsWith('data:') ? 'Tersimpan di server' : f.url) : 'File terlalu besar / belum terunggah',
            url: f.url || '#'
          }));
        }
      } catch (_) {}

      localStorage.setItem(
        getSubStorageKey(meetingId),
        JSON.stringify({
          submitted: isSubmittedInDb,
          items
        })
      );
    } catch (_) {}
  }

  async function pullAllSubmissionsForList() {
    const meetings = activeCourse.meetings || [];
    await Promise.all(
      meetings
        .filter((m) => m.category !== 'quiz')
        .map((m) => pullStudentSubmissionFromBackend(m.id))
    );
  }

  // KOMPRES FOTO OTOMATIS (HANYA UNTUK GAMBAR > 500 KB)
  function compressImageToDataUrl(file, maxWidth = 1280, quality = 0.78) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
          let { width, height } = img;
          if (width > maxWidth) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          const dataUrl = canvas.toDataURL('image/jpeg', quality);
          resolve(dataUrl);
        };
        img.onerror = () => reject(new Error('Gagal membaca gambar'));
        img.src = ev.target.result;
      };
      reader.onerror = () => reject(new Error('Gagal membaca file'));
      reader.readAsDataURL(file);
    });
  }

  function fileToDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error('Gagal membaca file'));
      reader.readAsDataURL(file);
    });
  }

  // UPDATE TAMPILAN PROGRESS BAR DI MODAL UPLOAD
  function setUploadProgressUI(visible, percent = 0, labelText = '', sizeText = '', isDone = false, isError = false) {
    const wrap = document.getElementById('lmsDzProgressWrap');
    const bar = document.getElementById('lmsDzProgressBar');
    const pctEl = document.getElementById('lmsDzProgressPct');
    const labelEl = document.getElementById('lmsDzProgressLabel');
    const sizeEl = document.getElementById('lmsDzProgressSize');
    const area = document.getElementById('lmsDzArea');

    if (!wrap) return;
    wrap.style.display = visible ? 'block' : 'none';
    if (area) area.style.pointerEvents = visible && !isDone && !isError ? 'none' : 'auto';
    if (area) area.style.opacity = visible && !isDone && !isError ? '0.6' : '1';

    if (bar) {
      bar.style.width = `${Math.max(0, Math.min(100, percent))}%`;
      bar.style.background = isError
        ? '#dc2626'
        : isDone
          ? '#16a34a'
          : 'linear-gradient(90deg, #2563eb 0%, #3b82f6 50%, #60a5fa 100%)';
    }
    if (pctEl) {
      pctEl.textContent = isDone ? '100%' : `${Math.round(percent)}%`;
      pctEl.style.color = isError ? '#dc2626' : isDone ? '#15803d' : '#1d4ed8';
    }
    if (labelEl) {
      labelEl.textContent = labelText;
      labelEl.style.color = isError ? '#b91c1c' : isDone ? '#15803d' : '#1e293b';
    }
    if (sizeEl) {
      sizeEl.textContent = sizeText;
    }
  }

  // PROSES UPLOAD FILE DENGAN ANIMASI PROGRESS BAR & STATUS "SELESAI"
  async function processAndAttachFiles(fileList) {
    if (!currentMeetingId) return false;
    const files = Array.from(fileList || []);
    if (files.length === 0) return false;

    const state = getSubmissionState(currentMeetingId);
    let addedCount = 0;
    const totalFilesSize = files.reduce((acc, f) => acc + (f.size || 0), 0);

    setUploadProgressUI(true, 5, `Menyiapkan ${files.length} file...`, `0 KB / ${formatBytes(totalFilesSize)}`);

    for (let i = 0; i < files.length; i++) {
      const f = files[i];
      const isImage = String(f.type || '').startsWith('image/') || /\.(jpg|jpeg|png|webp|gif)$/i.test(f.name);
      const ext = (f.name.split('.').pop() || 'FILE').toUpperCase().slice(0, 4);

      try {
        let dataUrl = '';
        let subtitle = '';

        setUploadProgressUI(
          true,
          Math.round(10 + (i / files.length) * 15),
          `Membaca "${f.name}"...`,
          formatBytes(f.size)
        );

        if (isImage && f.size > 500 * 1024) {
          try {
            dataUrl = await compressImageToDataUrl(f, 1280, 0.78);
            const approxBytes = Math.round(dataUrl.length * 0.75);
            subtitle = `Foto · ${formatBytes(approxBytes)} (terkompres)`;
          } catch (_) {
            dataUrl = await fileToDataUrl(f);
            subtitle = `Foto · ${formatBytes(f.size)}`;
          }
        } else if (f.size <= 3.5 * 1024 * 1024) {
          dataUrl = await fileToDataUrl(f);
          subtitle = isImage ? `Foto · ${formatBytes(f.size)}` : `File Perangkat · ${formatBytes(f.size)}`;
        } else {
          setUploadProgressUI(true, 0, `File "${f.name}" terlalu besar`, `${formatBytes(f.size)} (maks 3.5 MB)`, false, true);
          alert(`File "${f.name}" terlalu besar (${formatBytes(f.size)}). Maksimal 3.5 MB.`);
          continue;
        }

        state.items.push({
          type: 'file',
          badge: isImage ? 'JPG' : ext,
          name: f.name,
          subtitle,
          url: dataUrl
        });
        addedCount++;
      } catch (err) {
        setUploadProgressUI(true, 0, `Gagal membaca "${f.name}"`, err.message, false, true);
        alert(`Gagal memproses file "${f.name}": ${err.message}`);
      }
    }

    if (addedCount > 0) {
      const ok = await syncSubmissionToBackend(currentMeetingId, state, (pct, loaded, total) => {
        const mappedPct = Math.min(100, Math.round(25 + pct * 0.75));
        if (pct < 100) {
          setUploadProgressUI(
            true,
            mappedPct,
            `Mengunggah ke server...`,
            `${formatBytes(loaded)} / ${formatBytes(total)}`
          );
        } else {
          setUploadProgressUI(
            true,
            100,
            'Selesai ✓ File berhasil disimpan',
            `${formatBytes(totalFilesSize)}`,
            true,
            false
          );
        }
      });

      if (ok) {
        localStorage.setItem(getSubStorageKey(currentMeetingId), JSON.stringify(state));
        setUploadProgressUI(
          true,
          100,
          'Selesai ✓ File berhasil diunggah',
          `Total ${formatBytes(totalFilesSize)}`,
          true,
          false
        );
        await renderDetailPage(currentMeetingId);
        return true;
      } else {
        setUploadProgressUI(true, 0, 'Upload gagal', 'Silakan coba lagi', false, true);
        return false;
      }
    }

    setUploadProgressUI(false);
    return false;
  }

  // MODAL DRAG & DROP + PROGRESS BAR ANIMASI
  function ensureUploadDropzoneModal() {
    if (document.getElementById('lmsDropzoneModal')) return;

    const style = document.createElement('style');
    style.textContent = `
      .lms-dz-overlay {
        position: fixed; inset: 0; background: rgba(15,23,42,0.55);
        display: none; align-items: center; justify-content: center;
        z-index: 9999; padding: 16px; backdrop-filter: blur(3px);
      }
      .lms-dz-overlay.open { display: flex; }
      .lms-dz-card {
        background: #fff; color: #0f172a; width: 100%; max-width: 460px;
        border-radius: 18px; padding: 24px; box-shadow: 0 20px 50px rgba(15,23,42,0.25);
        font-family: inherit;
      }
      .lms-dz-header {
        display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px;
      }
      .lms-dz-header h3 { margin: 0; font-size: 17px; font-weight: 700; }
      .lms-dz-close {
        background: #f1f5f9; border: none; width: 32px; height: 32px;
        border-radius: 50%; cursor: pointer; font-size: 15px; color: #475569;
      }
      .lms-dz-area {
        border: 2px dashed #94a3b8; border-radius: 14px; padding: 34px 20px;
        text-align: center; background: #f8fafc; transition: all 0.2s ease; cursor: pointer;
      }
      .lms-dz-area.dragover {
        border-color: #2563eb; background: #eff6ff; transform: scale(1.01);
      }
      .lms-dz-icon { font-size: 36px; margin-bottom: 10px; }
      .lms-dz-title { font-size: 14.5px; font-weight: 700; color: #1e293b; margin-bottom: 4px; }
      .lms-dz-sub { font-size: 12px; color: #64748b; margin-bottom: 14px; }
      .lms-dz-btn {
        display: inline-block; padding: 9px 18px; border-radius: 10px;
        background: #2563eb; color: #fff; font-size: 13px; font-weight: 600;
        border: none; cursor: pointer;
      }
      .lms-dz-btn:hover { background: #1d4ed8; }
      .lms-dz-progress-wrap {
        margin-top: 16px; padding: 12px 14px; border-radius: 12px;
        background: #f8fafc; border: 1px solid #e2e8f0; display: none;
      }
      .lms-dz-progress-top {
        display: flex; justify-content: space-between; align-items: center;
        gap: 8px; margin-bottom: 8px;
      }
      .lms-dz-progress-label {
        font-size: 12.5px; font-weight: 700; color: #1e293b;
        white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
      }
      .lms-dz-progress-pct {
        font-size: 13px; font-weight: 800; color: #1d4ed8; flex-shrink: 0;
      }
      .lms-dz-progress-track {
        width: 100%; height: 10px; border-radius: 999px;
        background: #e2e8f0; overflow: hidden;
      }
      .lms-dz-progress-bar {
        height: 100%; width: 0%; border-radius: 999px;
        background: linear-gradient(90deg, #2563eb 0%, #3b82f6 50%, #60a5fa 100%);
        transition: width 0.18s ease, background 0.2s ease;
      }
      .lms-dz-progress-size {
        margin-top: 6px; font-size: 11.5px; color: #64748b; font-weight: 600; text-align: right;
      }
    `;
    document.head.appendChild(style);

    const overlay = document.createElement('div');
    overlay.id = 'lmsDropzoneModal';
    overlay.className = 'lms-dz-overlay';
    overlay.innerHTML = `
      <div class="lms-dz-card">
        <div class="lms-dz-header">
          <h3>Upload File / Foto</h3>
          <button type="button" class="lms-dz-close" id="lmsDzCloseBtn">✕</button>
        </div>
        <div class="lms-dz-area" id="lmsDzArea">
          <div class="lms-dz-icon">📁</div>
          <div class="lms-dz-title">Drag & Drop file di sini</div>
          <div class="lms-dz-sub">Foto dari galeri atau PDF/dokumen (maks 3.5 MB)</div>
          <button type="button" class="lms-dz-btn" id="lmsDzChooseBtn">Choose File</button>
          <input type="file" id="lmsDzFileInput" multiple accept="image/*,.pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.zip,.txt,.java,.py" style="display:none;">
        </div>
        <div class="lms-dz-progress-wrap" id="lmsDzProgressWrap">
          <div class="lms-dz-progress-top">
            <span class="lms-dz-progress-label" id="lmsDzProgressLabel">Menyiapkan file...</span>
            <span class="lms-dz-progress-pct" id="lmsDzProgressPct">0%</span>
          </div>
          <div class="lms-dz-progress-track">
            <div class="lms-dz-progress-bar" id="lmsDzProgressBar"></div>
          </div>
          <div class="lms-dz-progress-size" id="lmsDzProgressSize">0 KB</div>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);

    const area = document.getElementById('lmsDzArea');
    const fileInputDz = document.getElementById('lmsDzFileInput');

    const closeDz = () => {
      overlay.classList.remove('open');
      setUploadProgressUI(false);
    };

    document.getElementById('lmsDzCloseBtn')?.addEventListener('click', closeDz);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeDz();
    });

    document.getElementById('lmsDzChooseBtn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      fileInputDz.click();
    });

    area.addEventListener('click', () => fileInputDz.click());

    const handleFiles = async (files) => {
      if (!files || files.length === 0) return;
      const ok = await processAndAttachFiles(files);
      if (ok) {
        // Biarkan tulisan "Selesai ✓" terlihat sebentar sebelum modal tertutup otomatis
        setTimeout(() => {
          closeDz();
        }, 1200);
      }
    };

    fileInputDz.addEventListener('change', (e) => {
      handleFiles(e.target.files);
      fileInputDz.value = '';
    });

    ['dragenter', 'dragover'].forEach((evt) => {
      area.addEventListener(evt, (e) => {
        e.preventDefault();
        e.stopPropagation();
        area.classList.add('dragover');
      });
    });

    ['dragleave', 'drop'].forEach((evt) => {
      area.addEventListener(evt, (e) => {
        e.preventDefault();
        e.stopPropagation();
        area.classList.remove('dragover');
      });
    });

    area.addEventListener('drop', (e) => {
      const dt = e.dataTransfer;
      if (dt && dt.files) handleFiles(dt.files);
    });
  }

  function openUploadDropzoneModal() {
    ensureUploadDropzoneModal();
    setUploadProgressUI(false);
    document.getElementById('lmsDropzoneModal')?.classList.add('open');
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

  function renderAttachmentLeading(item) {
    if (googleIcons[item.type]) {
      return `<img class="google-app-logo" src="${googleIcons[item.type]}" alt="${item.type}">`;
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

  // VIEW 2: HALAMAN DETAIL MATERI, TUGAS & DISKUSI
  async function renderDetailPage(meetingId) {
    const m = (activeCourse.meetings || []).find((item) => String(item.id) === String(meetingId));
    if (!m) {
      await pullAllSubmissionsForList();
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

    await pullStudentSubmissionFromBackend(m.id);

    enableQuizSecurity(false);
    detailClassGrid.classList.remove('single-col-quiz');
    detailView.classList.add('has-fixed-panel');
    detailSubmissionPanel.style.display = 'block';

    const subState = getSubmissionState(m.id);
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
        <div class="feed-body" style="white-space:pre-line;">${m.taskDesc}</div>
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
            <a href="${item.url || '#'}" ${item.url && item.url.startsWith('data:') ? `download="${item.name}"` : (item.url && item.url !== '#' ? 'target="_blank" rel="noopener"' : '')} class="attached-item-left" style="text-decoration:none;flex:1;">
              ${renderAttachmentLeading(item)}
              <div class="att-meta">
                <b>${item.name}</b>
                <small>${item.subtitle}</small>
              </div>
            </a>
            ${(!subState.submitted && !expired) ? `<button type="button" class="att-remove-btn" data-remove-idx="${idx}" title="Hapus lampiran">✕</button>` : ''}
          </div>
        `).join('') + `</div>`;

    let statusBadgeText = 'Ditugaskan';
    let statusBadgeClass = '';
    if (subState.submitted) {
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

    if (expired) {
      submitBtnText = subState.submitted ? 'Sudah Diserahkan (Terkunci)' : 'Batas Waktu Berakhir';
      submitBtnClass = 'expired-disabled';
      submitBtnDisabled = true;
    } else if (subState.submitted) {
      submitBtnText = 'Batalkan Pengiriman';
      submitBtnClass = 'unsubmit';
    }

    detailSubmissionPanel.innerHTML = `
      <div class="sub-panel-header">
        <h2>Tugas Anda</h2>
        <span class="sub-status-pill ${statusBadgeClass}">${statusBadgeText}</span>
      </div>
      <p class="sub-task-caption">${m.taskTitle}</p>
      <div class="sub-deadline-box ${expired ? 'expired' : ''}">
        <span>${expired ? 'Masa pengumpulan berakhir pada:' : 'Batas akhir pengumpulan:'} <strong>${m.deadline}</strong></span>
      </div>

      ${studentItemsHtml}

      ${(!subState.submitted && !expired) ? `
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
              <span>Upload File / Foto (Drag & Drop)</span>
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
              <img src="${googleIcons.slides}" alt="Google Slide">
              <span>Google Slide</span>
            </button>
          </div>
        </div>
      ` : ''}

      <button type="button" class="btn-submit-work ${submitBtnClass}" id="submitWorkBtn" ${submitBtnDisabled ? 'disabled' : ''}>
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
      btn.addEventListener('click', async (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (expired) return;
        const idx = Number(btn.dataset.removeIdx);
        const state = getSubmissionState(m.id);
        state.items.splice(idx, 1);

        btn.disabled = true;
        btn.textContent = '...';
        const ok = await syncSubmissionToBackend(m.id, state);
        if (ok) {
          localStorage.setItem(getSubStorageKey(m.id), JSON.stringify(state));
        }
        renderDetailPage(m.id);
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
          openUploadDropzoneModal();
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
    if (submitWorkBtn && !expired) {
      submitWorkBtn.addEventListener('click', async () => {
        const state = getSubmissionState(m.id);
        state.submitted = !state.submitted;
        submitWorkBtn.disabled = true;
        submitWorkBtn.textContent = state.submitted ? 'Mengirim ke Server...' : 'Membatalkan...';

        const ok = await syncSubmissionToBackend(m.id, state);
        if (ok) {
          saveSubmissionState(m.id, state);
        } else {
          renderDetailPage(m.id);
        }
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

  document.getElementById('backToMeetingsBtn')?.addEventListener('click', async () => {
    updateUrlParam(null);
    await pullAllSubmissionsForList();
    renderListPage();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  window.addEventListener('popstate', async () => {
    const p = new URLSearchParams(window.location.search).get('pertemuan');
    if (p) renderDetailPage(p);
    else {
      await pullAllSubmissionsForList();
      renderListPage();
    }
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
    btn.addEventListener('click', async () => {
      if (!currentMeetingId) return;
      const state = getSubmissionState(currentMeetingId);
      state.items.push({
        type: btn.dataset.driveType,
        name: btn.dataset.driveName,
        subtitle: 'Google Drive',
        url: btn.dataset.driveUrl
      });
      modal.classList.remove('open');
      const ok = await syncSubmissionToBackend(currentMeetingId, state);
      if (ok) {
        localStorage.setItem(getSubStorageKey(currentMeetingId), JSON.stringify(state));
      }
      renderDetailPage(currentMeetingId);
    });
  });

  document.getElementById('confirmModalBtn')?.addEventListener('click', async () => {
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
    const ok = await syncSubmissionToBackend(currentMeetingId, state);
    if (ok) {
      localStorage.setItem(getSubStorageKey(currentMeetingId), JSON.stringify(state));
    }
    renderDetailPage(currentMeetingId);
  });

  localFileInput?.addEventListener('change', (e) => {
    processAndAttachFiles(e.target.files);
    localFileInput.value = '';
  });

  window.addEventListener('storage', async (e) => {
    if (e.key === 'lms_custom_classes_v1' || e.key === 'lms_class_items_v1') {
      activeCourse = await buildActiveCourse();
      if (currentMeetingId) renderDetailPage(currentMeetingId);
      else {
        await pullAllSubmissionsForList();
        renderListPage();
      }
    }
  });

  if (initialMeetingId) {
    renderDetailPage(initialMeetingId);
  } else {
    await pullAllSubmissionsForList();
    renderListPage();
  }

  setTimeout(() => document.body.classList.remove('is-loading'), 420);
});
