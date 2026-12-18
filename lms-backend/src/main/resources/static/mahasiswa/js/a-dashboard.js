const API_BASE_URL = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
  ? 'http://localhost:8080'
  : 'https://special-fiesta-7v5grpjv7rpx3pp54-8080.app.github.dev';

document.addEventListener('DOMContentLoaded', async () => {
  const sidebar = document.getElementById('sidebar');
  const sidebarOverlay = document.getElementById('sidebarOverlay');
  const menuToggleBtn = document.getElementById('menuToggleBtn');
  const logoutBtn = document.getElementById('logoutBtn');

  // 1. Tampilkan Nama & Foto Profil Google
  const userRaw = localStorage.getItem('user');
  let userObj = null;
  if (userRaw) {
    try { userObj = JSON.parse(userRaw); } catch (e) {}
  }

  const savedName = (userObj && userObj.namaLengkap) || localStorage.getItem('lms_user') || 'Mahasiswa POLTEK CWE';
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
  let targetCourseUrl = 'f-kelas.html?kelasId=2&tab=tugas';
  let targetCourseId = '2';

  function goToPendingTaskCourse() {
    localStorage.setItem('selected_kelas_id', targetCourseId);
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

  // 5. Sinkronkan Kelas Baru Buatan Dosen (TiDB Cloud + localStorage)
  async function syncDosenClassesToMahasiswa() {
    const gridEl = document.getElementById('coursesGrid');
    const sidebarEl = document.getElementById('sidebarCourses');
    if (!gridEl) return;

    let mergedClasses = [];

    // Ambil dari localStorage
    try {
      const parsed = JSON.parse(localStorage.getItem('lms_custom_classes_v1') || '[]');
      if (Array.isArray(parsed)) mergedClasses = [...parsed];
    } catch (_) {}

    // Ambil semua custom-classes dari TiDB Cloud (tanpa syarat userObj.id agar tampil di HP & semua akun)
    try {
      const resCustom = await fetch(`${API_BASE_URL}/api/lms/custom-classes`);
      if (resCustom.ok) {
        const dbCustom = await resCustom.json();
        if (Array.isArray(dbCustom)) {
          const seenIds = new Set(mergedClasses.map((c) => String(c.id)));
          dbCustom.forEach((item) => {
            if (!seenIds.has(String(item.id))) {
              seenIds.add(String(item.id));
              mergedClasses.push({
                id: String(item.id),
                name: item.name,
                code: item.code || 'TRPL 2024',
                teacher: item.teacher || 'Dosen Pengampu',
                students: item.students || 35,
                bannerTheme: item.bannerTheme || 'variant-2'
              });
            }
          });
          localStorage.setItem('lms_custom_classes_v1', JSON.stringify(mergedClasses));
        }
      }
    } catch (_) {}

    // Ambil juga dari relasi kelas mahasiswa jika ada userObj.id
    try {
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
                  code: item.semester || 'TRPL 2024',
                  teacher: item.namaDosen || 'Dosen Pengampu',
                  students: 35,
                  bannerTheme: 'variant-2'
                });
              }
            });
          }
        }
      }
    } catch (_) {}

    if (!mergedClasses.length) return;

    const existingNames = new Set(
      Array.from(gridEl.querySelectorAll('.course-card h3')).map((h) => h.textContent.trim().toLowerCase())
    );

    let added = 0;

    [...mergedClasses].reverse().forEach((cls, idx) => {
      const cleanName = String(cls.name || '').trim();
      if (!cleanName || existingNames.has(cleanName.toLowerCase())) return;
      existingNames.add(cleanName.toLowerCase());
      added += 1;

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
      gridEl.prepend(card);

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
        sidebarEl.prepend(navItem);
      }
    });

    if (added > 0) {
      const statKelasEl = document.getElementById('statKelas');
      if (statKelasEl) {
        statKelasEl.textContent = String((parseInt(statKelasEl.textContent, 10) || 0) + added);
      }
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

        if (dashData.totalKelas !== undefined) document.getElementById('statKelas').textContent = dashData.totalKelas;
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
});
