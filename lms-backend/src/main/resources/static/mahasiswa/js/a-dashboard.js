const API_BASE_URL = 'https://concentrations-increases-naturals-digital.trycloudflare.com';

document.addEventListener('DOMContentLoaded', async () => {
    // === AUTO-CEK NIM WAJIB SAAT MAHASISWA MASUK DASHBOARD ===
  (function enforceStudentNim() {
    let userObj = null;
    try {
      userObj = JSON.parse(localStorage.getItem('user') || localStorage.getItem('lms_user') || 'null');
    } catch (_) {}
    if (!userObj) return;

    const currentNim = String(userObj.nimNidn || userObj.nim || '').trim();
    const isValidNim = currentNim !== '' && !currentNim.includes('@');
    if (isValidNim) return;

    const overlay = document.createElement('div');
    overlay.id = 'forceNimModal';
    overlay.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(15,23,42,0.75);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:16px;';
    overlay.innerHTML = `
      <div style="background:#fff;border-radius:16px;padding:28px;max-width:420px;width:100%;box-shadow:0 20px 50px rgba(0,0,0,0.25);font-family:inherit;">
        <h3 style="margin:0 0 8px;font-size:20px;color:#0f172a;">Lengkapi NIM Anda</h3>
        <p style="margin:0 0 18px;font-size:13px;color:#64748b;line-height:1.5;">
          Sebelum masuk ke kelas, mohon masukkan <b>NIM</b> Anda terlebih dahulu agar nilai tugas dan quiz tercatat dengan benar.
        </p>
        <input
          type="text"
          id="forceNimInput"
          placeholder="Contoh: 202415012"
          style="width:100%;box-sizing:border-box;padding:11px 14px;border:1px solid #cbd5e1;border-radius:10px;font-size:14px;color:#0f172a;outline:none;margin-bottom:14px;"
        />
        <div id="forceNimError" style="color:#dc2626;font-size:12px;margin-bottom:12px;display:none;"></div>
        <button
          type="button"
          id="forceNimSaveBtn"
          style="width:100%;padding:11px;border:none;border-radius:10px;background:#2563eb;color:#fff;font-size:14px;font-weight:700;cursor:pointer;"
        >
          Simpan & Lanjutkan
        </button>
      </div>
    `;
    document.body.appendChild(overlay);

    const input = document.getElementById('forceNimInput');
    const errEl = document.getElementById('forceNimError');
    const btn = document.getElementById('forceNimSaveBtn');

    btn.addEventListener('click', async () => {
      const nim = String(input.value || '').trim();
      if (!nim || nim.length < 5 || nim.includes('@')) {
        errEl.textContent = 'Masukkan NIM yang valid (minimal 5 karakter, bukan email).';
        errEl.style.display = 'block';
        return;
      }

      btn.disabled = true;
      btn.textContent = 'Menyimpan...';

      try {
        const apiBase = (typeof API_BASE_URL !== 'undefined' && API_BASE_URL)
          ? API_BASE_URL
          : 'https://concentrations-increases-naturals-digital.trycloudflare.com';
        await fetch(`${apiBase}/api/auth/update-nim`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: userObj.email || '',
            nim: nim
          })
        });
      } catch (_) {}

      userObj.nimNidn = nim;
      userObj.nim = nim;
      userObj.usernameOrNimNidn = nim;
      if (localStorage.getItem('user')) localStorage.setItem('user', JSON.stringify(userObj));
      if (localStorage.getItem('lms_user')) localStorage.setItem('lms_user', JSON.stringify(userObj));
      overlay.remove();
    });

  })();

  const sidebar = document.getElementById('sidebar');
  const sidebarOverlay = document.getElementById('sidebarOverlay');
  const menuToggleBtn = document.getElementById('menuToggleBtn');
  const logoutBtn = document.getElementById('logoutBtn');

  // 1. Wajib Login & Tampilkan Nama + Foto Profil Google
  const userRaw = localStorage.getItem('user');
  const rawLmsUser = localStorage.getItem('lms_user');
  let userObj = null;
  if (userRaw) {
    try { userObj = JSON.parse(userRaw); } catch (e) {}
  }

  // Jika belum login, simpan URL (termasuk ?joinClass=...) lalu arahkan ke login
  if (!userRaw && !rawLmsUser) {
    localStorage.setItem('pending_redirect', window.location.href);
    window.location.replace('../../index.html');
    return;
  }

  const savedName = (userObj && userObj.namaLengkap) || rawLmsUser || '';

  const avatarUrl = (userObj && (userObj.picture || userObj.foto || userObj.avatarUrl)) || localStorage.getItem('lms_avatar') || '';

  const displayNameEl = document.getElementById('userDisplayName');
  if (displayNameEl) displayNameEl.textContent = savedName;
  const avatarContainer = document.getElementById('userAvatarContainer');

  if (avatarContainer) {
    if (avatarUrl) {
      const img = document.createElement('img');
      img.src = avatarUrl;
      img.alt = savedName;
      img.className = 'user-avatar-img';
      img.referrerPolicy = 'no-referrer';
      img.onerror = () => {
        avatarContainer.innerHTML = `<span id="userInitial">${savedName.charAt(0).toUpperCase()}</span>`;
      };
      avatarContainer.innerHTML = '';
      avatarContainer.appendChild(img);
    } else {
      const initialEl = document.getElementById('userInitial');
      if (initialEl) initialEl.textContent = savedName.charAt(0).toUpperCase();
    }
  }

  // 2. Toggle Sidebar Mobile + Overlay
  function toggleSidebar(forceClose = false) {
    const isOpen = forceClose ? false : !sidebar.classList.contains('open');
    sidebar.classList.toggle('open', isOpen);
    sidebarOverlay.classList.toggle('active', isOpen);
  }

  if (menuToggleBtn) menuToggleBtn.addEventListener('click', () => toggleSidebar());
  if (sidebarOverlay) sidebarOverlay.addEventListener('click', () => toggleSidebar(true));

  // 3. Logout
  logoutBtn?.addEventListener('click', () => {
    localStorage.removeItem('lms_role');
    localStorage.removeItem('lms_user');
    localStorage.removeItem('lms_avatar');
    localStorage.removeItem('user');
    window.location.href = '../../index.html';
  });

  // 4. Navigasi Langsung ke Kelas Tugas Belum Dikerjakan
  let targetCourseUrl = 'f-kelas.html?kelasId=&tab=tugas';
  let targetCourseId = '';

  function goToPendingTaskCourse() {
    if (targetCourseId) {
      localStorage.setItem('selected_kelas_id', targetCourseId);
    }
    localStorage.setItem('open_tab', 'tugas');
    window.location.href = targetCourseUrl;
  }

  const pendingBanner = document.getElementById('pendingTaskBanner');
  const cardTugasBelum = document.getElementById('cardTugasBelum');

  pendingBanner?.addEventListener('click', (e) => {
    e.preventDefault();
    goToPendingTaskCourse();
  });

  cardTugasBelum?.addEventListener('click', goToPendingTaskCourse);

  // 5. Hapus Kartu Default HTML & Tampilkan HANYA Kelas Asli (Backend API + localStorage)
  async function syncDosenClassesToMahasiswa() {
    const gridEl = document.getElementById('coursesGrid');
    const sidebarEl = document.getElementById('sidebarCourses');
    const statKelasEl = document.getElementById('statKelas');
    if (!gridEl) return;

    // Bersihkan kartu kelas default bawaan HTML di grid dan sidebar
    gridEl.innerHTML = '';
    if (sidebarEl) sidebarEl.innerHTML = '';

    let mergedClasses = [];
    let fetchedFromBackend = false;

    // 1. Ambil langsung dari backend Spring Boot sebagai sumber utama
    try {
      if (userObj && userObj.id) {
        const res = await fetch(`${API_BASE_URL}/api/lms/classes/mahasiswa/${userObj.id}`);
        if (res.ok) {
          const dbList = await res.json();
         if (Array.isArray(dbList) && dbList.length > 0) {
            mergedClasses = dbList.map((item) => ({
              id: String(item.id),
              name: item.namaKelas,
              code: item.semester || 'TRPL 2024',
              teacher: item.namaDosen || 'Dosen Pengampu',
              students: item.jumlahMahasiswa || 35,
              bannerTheme: item.bannerTheme || 'variant-2'
            }));
            fetchedFromBackend = true;
            // Timpa localStorage lama dengan data terbaru dari backend
            localStorage.setItem('lms_custom_classes_v1', JSON.stringify(mergedClasses));
          }
        }
      }
    } catch (_) {}

    // 2. Fallback ke localStorage HANYA jika backend sedang tidak aktif / offline
    if (!fetchedFromBackend) {
      try {
        const parsed = JSON.parse(localStorage.getItem('lms_custom_classes_v1') || '[]');
        if (Array.isArray(parsed)) mergedClasses = [...parsed];
      } catch (_) {}
    }

    if (!mergedClasses.length) {
      gridEl.innerHTML = `
        <div style="grid-column:1 / -1;background:#ffffff;border:1px dashed #cbd5e1;border-radius:16px;padding:32px;text-align:center;color:#64748b;font-size:13.5px;">
          Belum ada kelas yang dibuat atau diikuti.
        </div>
      `;
      if (statKelasEl) statKelasEl.textContent = '0';
      return;
    }

    const seenNames = new Set();
    let count = 0;

    mergedClasses.forEach((cls, idx) => {
      const cleanName = String(cls.name || '').trim();
      if (!cleanName || seenNames.has(cleanName.toLowerCase())) return;
      seenNames.add(cleanName.toLowerCase());
      count += 1;

      const variantClass = cls.bannerTheme || (idx % 2 === 0 ? 'variant-2' : 'variant-3');
      const card = document.createElement('article');
      card.className = 'course-card';
      card.innerHTML = `
        <div class="course-banner ${variantClass}">
          <h3>${cleanName}</h3>
          <span>${cls.code || 'TRPL 2024'}</span>
        </div>
        <div class="course-body">
          <p class="course-lecturer">${cls.teacher || 'Erwin Pebriansyah'} · ${cls.students || 35} mahasiswa</p>
          <div class="course-footer">
            <a href="f-kelas.html?kelasId=${encodeURIComponent(cls.id)}" class="open-course-link">BUKA KELAS →</a>
            <span class="tag-chip">Aktif</span>
          </div>
        </div>
      `;
      gridEl.appendChild(card);

      if (sidebarEl) {
        const navItem = document.createElement('a');
        navItem.href = `f-kelas.html?kelasId=${encodeURIComponent(cls.id)}`;
        navItem.className = 'course-nav-item';
        navItem.innerHTML = `
          <div class="course-avatar">${cleanName.charAt(0).toUpperCase()}</div>
          <div class="course-nav-meta">
            <b>${cleanName}</b>
            <small>${cls.code || 'TRPL 2024'}</small>
          </div>
        `;
        sidebarEl.appendChild(navItem);
      }
    });

    if (statKelasEl) {
      statKelasEl.textContent = String(count);
    }
  }

  // 6. Selesaikan Skeleton & Ambil Data Dashboard Live
  const startTime = Date.now();
  const minSkeletonDuration = 500;

  function revealDashboard() {
    const elapsed = Date.now() - startTime;
    const remaining = Math.max(0, minSkeletonDuration - elapsed);
    setTimeout(() => {
      document.body.classList.remove('is-loading');
    }, remaining);
  }

  try {
    if (userObj && userObj.id) {
      const res = await fetch(`${API_BASE_URL}/api/mahasiswa/dashboard/${userObj.id}`);
      if (res.ok) {
        const dashData = await res.json();

        if (dashData.tugasBelumSelesai !== undefined) {
          document.getElementById('statBelum').textContent = dashData.tugasBelumSelesai;

          if (dashData.tugasBelumSelesai === 0) {
            pendingBanner?.classList.add('hidden');
            cardTugasBelum?.classList.remove('clickable-warning');
            const subEl = document.getElementById('statBelumSub');
            if (subEl) subEl.textContent = 'Semua tugas selesai';
          } else {
            const badgeEl = document.getElementById('alertBadgeText');
            if (badgeEl) badgeEl.textContent = `${dashData.tugasBelumSelesai} Tugas Belum Dikerjakan`;
          }
        }
        if (dashData.tugasSelesai !== undefined) document.getElementById('statSelesai').textContent = dashData.tugasSelesai;
        if (dashData.nilaiTerbaru !== undefined) document.getElementById('statNilai').textContent = dashData.nilaiTerbaru;

        if (dashData.tugasPrioritas) {
          const tp = dashData.tugasPrioritas;
          targetCourseId = tp.kelasId || targetCourseId;
          targetCourseUrl = `f-kelas.html?kelasId=${targetCourseId}&tab=tugas`;
          if (pendingBanner) pendingBanner.href = targetCourseUrl;
          const alertTitle = document.getElementById('alertTaskTitle');
          if (alertTitle) alertTitle.textContent = `${tp.namaKelas || 'Mata Kuliah'} — ${tp.judulTugas || 'Tugas Baru'}`;
          if (tp.deadline) {
            const alertDl = document.getElementById('alertTaskDeadline');
            if (alertDl) alertDl.textContent = `Batas waktu: ${tp.deadline} · Ketuk untuk langsung masuk ke kelas`;
          }
        }
      }
    }
  } catch (err) {
    console.warn('Menggunakan tampilan data default dashboard:', err);
  }

  await syncDosenClassesToMahasiswa();
  revealDashboard();

  window.addEventListener('storage', (e) => {
    if (e.key === 'lms_custom_classes_v1') {
      syncDosenClassesToMahasiswa();
    }
  });

    // === HANDLER GABUNG KELAS VIA LINK & PIN (?joinClass=...) ===
  const urlParams = new URLSearchParams(window.location.search);
  const joinClassId = urlParams.get('joinClass');

  if (joinClassId) {
    const oldJoinModal = document.getElementById('joinClassPinModal');
    if (oldJoinModal) oldJoinModal.remove();

    const joinModal = document.createElement('div');
    joinModal.id = 'joinClassPinModal';
    joinModal.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(15,23,42,0.65);display:flex;align-items:center;justify-content:center;padding:16px;';
    joinModal.innerHTML = `
      <div style="width:100%;max-width:400px;background:#fff;border-radius:14px;padding:22px;box-shadow:0 20px 45px rgba(0,0,0,0.28);font-family:inherit;">
        <h3 style="margin:0 0 6px;font-size:17px;color:#0f172a;">Gabung Kelas</h3>
        <p style="margin:0 0 14px;font-size:13px;color:#64748b;">Masukkan kode PIN yang diberikan dosen untuk masuk ke kelas <b>${joinClassId}</b>.</p>
        <input type="text" id="joinPinInput" maxlength="10" placeholder="Masukkan PIN Kelas" style="width:100%;box-sizing:border-box;padding:10px 12px;border:1px solid #cbd5e1;border-radius:8px;font-size:14px;color:#0f172a;margin-bottom:10px;">
        <div id="joinPinError" style="font-size:12px;color:#dc2626;min-height:16px;margin-bottom:10px;"></div>
        <div style="display:flex;gap:8px;justify-content:flex-end;">
          <button type="button" id="cancelJoinBtn" style="background:#f1f5f9;color:#0f172a;border:1px solid #cbd5e1;padding:8px 14px;border-radius:8px;font-size:13px;font-weight:600;cursor:pointer;">Batal</button>
          <button type="button" id="confirmJoinBtn" style="background:#2563eb;color:#fff;border:0;padding:8px 16px;border-radius:8px;font-size:13px;font-weight:600;cursor:pointer;">Gabung Kelas</button>
        </div>
      </div>
    `;
    document.body.appendChild(joinModal);

    const errEl = joinModal.querySelector('#joinPinError');
    const pinInput = joinModal.querySelector('#joinPinInput');

    const closeJoinModal = () => {
      joinModal.remove();
      window.history.replaceState({}, document.title, window.location.pathname);
    };

    joinModal.querySelector('#cancelJoinBtn').addEventListener('click', closeJoinModal);

    joinModal.querySelector('#confirmJoinBtn').addEventListener('click', async () => {
      const enteredPin = pinInput.value.trim();
      if (!enteredPin) {
        errEl.textContent = 'PIN kelas tidak boleh kosong.';
        return;
      }

      // Cek PIN dari localStorage (sementara sebelum endpoint backend join-by-pin dibuat)
      const savedPin = localStorage.getItem(`lms_class_pin_${joinClassId}`);
      if (savedPin && enteredPin !== savedPin) {
        errEl.textContent = 'PIN salah! Silakan cek kembali kode dari dosen.';
        return;
      }

      // Jika punya endpoint backend untuk join kelas, coba panggil
      try {
        if (typeof API_BASE_URL !== 'undefined' && userObj && userObj.id) {
          await fetch(`${API_BASE_URL}/api/lms/classes/join`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              kelasId: joinClassId,
              mahasiswaId: userObj.id,
              pin: enteredPin
            })
          });
        }
      } catch (_) {}

      // Tambahkan kelas ke daftar lokal agar langsung muncul di dashboard
      try {
        const current = JSON.parse(localStorage.getItem('lms_custom_classes_v1') || '[]');
        if (!current.some((c) => String(c.id) === String(joinClassId))) {
          current.push({
            id: String(joinClassId),
            name: urlParams.get('name') || `Kelas ${joinClassId}`,
            code: 'TRPL 2024',
            teacher: urlParams.get('teacher') || 'Dosen Pengampu',
            students: 35,
            bannerTheme: 'variant-2'
          });
          localStorage.setItem('lms_custom_classes_v1', JSON.stringify(current));
        }
      } catch (_) {}

      closeJoinModal();
      window.location.reload();
    });
  }

});
