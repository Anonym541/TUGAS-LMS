const API_BASE_URL = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
  ? 'http://localhost:8080'
  : 'https://clearance-new-tonight-fig.trycloudflare.com';

const CUSTOM_CLASSES_STORAGE_KEY = 'lms_custom_classes_v1';
const DEMO_DATA_STORAGE_KEY = 'lms_demo_data_v1';
const HIDDEN_CLASSES_STORAGE_KEY = 'lms_hidden_classes_v1';

const DEFAULT_CLASSES = [
  {
    id: '1',
    name: 'Matematika Terapan',
    code: 'TRPL 2024 A',
    courseCode: 'TRPL-102 · 3 SKS',
    students: 40,
    subtitle: '40 Mahasiswa · Pertemuan 2: Transformasi Linear',
    bannerTheme: '',
    chipText: 'Aktif',
    chipHasTask: false,
    url: 'c-mengajar.html?kelasId=1',
    isDefault: true
  },
  {
    id: '2',
    name: 'Pemrograman Dasar',
    code: 'TRPL 2024 A',
    courseCode: 'TRPL-101 · 3 SKS',
    students: 38,
    subtitle: '38 Mahasiswa · Pertemuan 2: Array & Fungsi',
    bannerTheme: 'variant-2',
    chipText: '12 Masuk',
    chipHasTask: true,
    url: 'c-mengajar.html?kelasId=2',
    isDefault: true
  },
  {
    id: '3',
    name: 'Rekayasa Perangkat Lunak',
    code: 'TRPL 2024 B',
    courseCode: 'TRPL-208 · 3 SKS',
    students: 36,
    subtitle: '36 Mahasiswa · Pertemuan 2: UML & Use Case',
    bannerTheme: 'variant-3',
    chipText: 'Aktif',
    chipHasTask: false,
    url: 'c-mengajar.html?kelasId=3',
    isDefault: true
  }
];

function readJsonArray(key) {
  try {
    const parsed = JSON.parse(localStorage.getItem(key) || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch (_) {
    return [];
  }
}

function writeCustomClasses(list) {
  localStorage.setItem(CUSTOM_CLASSES_STORAGE_KEY, JSON.stringify(list));
  try {
    const rawDemo = JSON.parse(localStorage.getItem(DEMO_DATA_STORAGE_KEY) || '{}');
    const demoObj = (rawDemo && typeof rawDemo === 'object') ? rawDemo : {};
    const existingCourses = Array.isArray(demoObj.courses) ? demoObj.courses : [];
    const nonCustom = existingCourses.filter((c) => !String(c.id || '').startsWith('cls-'));
    demoObj.courses = [...list, ...nonCustom];
    localStorage.setItem(DEMO_DATA_STORAGE_KEY, JSON.stringify(demoObj));
  } catch (_) {}
}

document.addEventListener('DOMContentLoaded', async () => {
  const role = (localStorage.getItem('lms_role') || '').toLowerCase();
  if (!role) {
    window.location.href = '../../index.html';
    return;
  }

  // 1. Profil Dosen
  const userRaw = localStorage.getItem('user');
  let userObj = null;
  if (userRaw) {
    try { userObj = JSON.parse(userRaw); } catch (e) {}
  }

  const savedName = (userObj && userObj.namaLengkap) || localStorage.getItem('lms_user') || 'Erwin Pebriansyah';
  const avatarUrl = (userObj && (userObj.picture || userObj.foto || userObj.avatarUrl)) || localStorage.getItem('lms_avatar') || '';

  const nameEl = document.getElementById('userDisplayName');
  if (nameEl) nameEl.textContent = savedName;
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
      const initEl = document.getElementById('userInitial');
      if (initEl) initEl.textContent = savedName.charAt(0).toUpperCase();
    }
  }

  // 2. Dark Mode Toggle
  const savedTheme = localStorage.getItem('lms_theme');
  if (savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  }

  document.getElementById('themeToggleBtn')?.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (isDark) {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('lms_theme', 'light');
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('lms_theme', 'dark');
    }
  });

  // 3. Logout
  document.getElementById('logoutBtn')?.addEventListener('click', () => {
    localStorage.removeItem('lms_role');
    localStorage.removeItem('lms_user');
    localStorage.removeItem('lms_avatar');
    localStorage.removeItem('user');
    window.location.href = '../../index.html';
  });

  // Tutup menu titik tiga saat klik di luar
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.kebab-wrapper')) {
      document.querySelectorAll('.kebab-menu.open').forEach((menu) => menu.classList.remove('open'));
    }
  });

  // 4. Kelola Kelas Baru, Edit, dan Hapus
  const openBtn = document.getElementById('openCreateClassBtn');
  const modal = document.getElementById('newClassModal');
  const closeBtn = document.getElementById('closeCreateClassBtn');
  const submitBtn = document.getElementById('submitCreateClassBtn');

  const editModal = document.getElementById('editClassModal');
  const closeEditBtn = document.getElementById('closeEditClassBtn');
  const saveEditBtn = document.getElementById('saveEditClassBtn');

  const coursesGrid = document.getElementById('coursesGrid');
  const sidebarCourses = document.getElementById('sidebarCourses');

  const getAllActiveClasses = () => {
    const customList = readJsonArray(CUSTOM_CLASSES_STORAGE_KEY);
    const hiddenIds = new Set(readJsonArray(HIDDEN_CLASSES_STORAGE_KEY).map(String));
    const customById = new Map(customList.map((item) => [String(item.id), item]));

    const mergedDefaults = DEFAULT_CLASSES
      .filter((def) => !hiddenIds.has(String(def.id)))
      .map((def) => {
        const edited = customById.get(String(def.id));
        return edited ? { ...def, ...edited, isDefault: true } : def;
      });

    const defaultIdSet = new Set(DEFAULT_CLASSES.map((d) => String(d.id)));
    const onlyNewCustom = customList.filter((item) => !defaultIdSet.has(String(item.id)));

    return [...onlyNewCustom, ...mergedDefaults];
  };

  const updateStats = (allClasses) => {
    const totalStudents = allClasses.reduce((acc, item) => acc + (parseInt(item.students, 10) || 0), 0);
    const elKelas = document.getElementById('statKelasDiampu');
    const elMhs = document.getElementById('statTotalMhs');
    if (elKelas) elKelas.textContent = String(allClasses.length);
    if (elMhs) elMhs.textContent = String(totalStudents);
  };

  const openEditModal = (cls) => {
    document.getElementById('editClassId').value = cls.id;
    document.getElementById('editNamaKelas').value = cls.name || '';
    document.getElementById('editKodeMk').value = cls.courseCode || '';
    document.getElementById('editRombel').value = cls.code || '';
    document.getElementById('editMahasiswa').value = cls.students || 0;
    document.getElementById('editTema').value = cls.bannerTheme || '';
    editModal.classList.add('active');
    document.getElementById('editNamaKelas')?.focus();
  };

  const handleDeleteClass = async (cls) => {
    if (!confirm(`Hapus kelas "${cls.name}"?`)) return;

    // Hapus juga dari TiDB Cloud
    try {
      await fetch(`${API_BASE_URL}/api/lms/custom-classes/${encodeURIComponent(cls.id)}`, {
        method: 'DELETE'
      });
    } catch (_) {}

    if (cls.isDefault) {
      const hiddenList = readJsonArray(HIDDEN_CLASSES_STORAGE_KEY);
      if (!hiddenList.map(String).includes(String(cls.id))) {
        hiddenList.push(String(cls.id));
        localStorage.setItem(HIDDEN_CLASSES_STORAGE_KEY, JSON.stringify(hiddenList));
      }
    }

    const nextCustom = readJsonArray(CUSTOM_CLASSES_STORAGE_KEY).filter(
      (item) => String(item.id) !== String(cls.id)
    );
    writeCustomClasses(nextCustom);
    renderClasses();
  };

  const renderClasses = () => {
    if (!coursesGrid) return;
    const allClasses = getAllActiveClasses();
    coursesGrid.innerHTML = '';
    if (sidebarCourses) sidebarCourses.innerHTML = '';

    allClasses.forEach((cls) => {
      const mhsCount = parseInt(cls.students, 10) || 0;
      const targetUrl = `c-mengajar.html?kelasId=${encodeURIComponent(cls.id)}`;
      const subtitleText = cls.subtitle || `${mhsCount} Mahasiswa · Pertemuan 1: Pengenalan Modul`;
      const chipClass = cls.chipHasTask ? 'tag-chip has-task' : 'tag-chip';
      const chipLabel = cls.chipText || 'Aktif';

      const article = document.createElement('article');
      article.className = 'course-card';
      article.innerHTML = `
        <div class="course-banner ${cls.bannerTheme || ''}">
          <div class="course-banner-top">
            <h3>${cls.name}</h3>
            <div class="kebab-wrapper">
              <button type="button" class="kebab-btn" aria-label="Opsi kelas">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/>
                </svg>
              </button>
              <div class="kebab-menu">
                <button type="button" class="kebab-item btn-share-class">Link & PIN Kelas</button>
                <button type="button" class="kebab-item btn-edit-class">Edit Kelas</button>
                <button type="button" class="kebab-item danger btn-delete-class">Hapus Kelas</button>
              </div>

            </div>
          </div>
          <span>${cls.courseCode || 'TRPL-315 · 3 SKS'} · ${cls.code || 'TRPL 2024 A'}</span>
        </div>
        <div class="course-body">
          <p class="course-lecturer">${subtitleText}</p>
          <div class="course-footer">
            <a href="${targetUrl}" class="open-course-link">BUKA KELAS →</a>
            <span class="${chipClass}">${chipLabel}</span>
          </div>
        </div>
      `;

      const kebabBtn = article.querySelector('.kebab-btn');
      const kebabMenu = article.querySelector('.kebab-menu');
      kebabBtn?.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = kebabMenu.classList.contains('open');
        document.querySelectorAll('.kebab-menu.open').forEach((m) => m.classList.remove('open'));
        if (!isOpen) kebabMenu.classList.add('open');
      });

            const shareBtn = article.querySelector('.btn-share-class');
      if (shareBtn) {
        shareBtn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          const pinKey = `lms_class_pin_${cls.id}`;
          let currentPin = cls.pin || localStorage.getItem(pinKey) || '';
          const joinUrl = `${window.location.origin}/mahasiswa/html/a-dashboard.html?joinClass=${encodeURIComponent(cls.id)}&name=${encodeURIComponent(cls.name || 'Kelas')}&teacher=${encodeURIComponent(cls.teacher || 'Erwin Pebriansyah')}`;

          const oldModal = document.getElementById('classPinModal');
          if (oldModal) oldModal.remove();

          const modal = document.createElement('div');
          modal.id = 'classPinModal';
          modal.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(15,23,42,0.65);display:flex;align-items:center;justify-content:center;padding:16px;';
          modal.innerHTML = `
            <div style="width:100%;max-width:440px;background:#fff;border-radius:14px;padding:20px;box-shadow:0 20px 45px rgba(0,0,0,0.28);font-family:inherit;">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
                <b style="font-size:16px;color:#0f172a;">Link & PIN — ${cls.name}</b>
                <button type="button" id="closePinModalBtn" style="border:0;background:#f1f5f9;color:#0f172a;width:30px;height:30px;border-radius:8px;cursor:pointer;font-weight:700;">×</button>
              </div>
              <label style="display:block;font-size:12px;font-weight:600;color:#475569;margin-bottom:6px;">Link Gabung Kelas</label>
              <div style="display:flex;gap:8px;margin-bottom:14px;">
                <input type="text" id="joinClassUrlInput" readonly value="${joinUrl}" style="flex:1;padding:9px 10px;border:1px solid #cbd5e1;border-radius:8px;font-size:12.5px;background:#f8fafc;color:#0f172a;">
                <button type="button" id="copyJoinUrlBtn" style="background:#2563eb;color:#fff;border:0;padding:0 14px;border-radius:8px;font-size:12.5px;font-weight:600;cursor:pointer;">Salin</button>
              </div>
              <label style="display:block;font-size:12px;font-weight:600;color:#475569;margin-bottom:6px;">PIN Kelas (kosongkan jika tanpa PIN)</label>
              <div style="display:flex;gap:8px;">
                <input type="text" id="classPinInput" maxlength="10" placeholder="Contoh: 123456" value="${currentPin}" style="flex:1;padding:9px 10px;border:1px solid #cbd5e1;border-radius:8px;font-size:13px;color:#0f172a;">
                <button type="button" id="saveClassPinBtn" style="background:#16a34a;color:#fff;border:0;padding:0 14px;border-radius:8px;font-size:12.5px;font-weight:600;cursor:pointer;">Simpan PIN</button>
              </div>
              <div id="pinModalMsg" style="margin-top:10px;font-size:12px;color:#16a34a;min-height:16px;"></div>
            </div>
          `;
          document.body.appendChild(modal);

          const msg = modal.querySelector('#pinModalMsg');
          modal.querySelector('#copyJoinUrlBtn').addEventListener('click', () => {
            navigator.clipboard?.writeText(joinUrl);
            msg.textContent = 'Link kelas berhasil disalin!';
          });
          modal.querySelector('#saveClassPinBtn').addEventListener('click', () => {
            const val = modal.querySelector('#classPinInput').value.trim();
            if (val) {
              localStorage.setItem(pinKey, val);
              cls.pin = val;
              msg.textContent = `PIN "${val}" berhasil disimpan!`;
            } else {
              localStorage.removeItem(pinKey);
              delete cls.pin;
              msg.textContent = 'PIN dihapus (kelas terbuka tanpa PIN).';
            }
          });
          const close = () => modal.remove();
          modal.querySelector('#closePinModalBtn').addEventListener('click', close);
          modal.addEventListener('click', (ev) => { if (ev.target === modal) close(); });
        });
      }


      article.querySelector('.btn-edit-class')?.addEventListener('click', () => {
        kebabMenu.classList.remove('open');
        openEditModal(cls);
      });

      article.querySelector('.btn-delete-class')?.addEventListener('click', () => {
        kebabMenu.classList.remove('open');
        handleDeleteClass(cls);
      });

      coursesGrid.appendChild(article);

      if (sidebarCourses) {
        const navLink = document.createElement('a');
        navLink.href = targetUrl;
        navLink.className = 'course-nav-item';
        navLink.innerHTML = `
          <div class="course-avatar">${String(cls.name || 'K').charAt(0).toUpperCase()}</div>
          <div class="course-nav-meta">
            <b>${cls.name}</b>
            <small>${cls.code || 'TRPL 2024 A'}</small>
          </div>
        `;
        sidebarCourses.appendChild(navLink);
      }
    });

    updateStats(allClasses);
  };

  // Sinkronkan kelas custom langsung dari TiDB Cloud
  try {
    const res = await fetch(`${API_BASE_URL}/api/lms/custom-classes`);
    if (res.ok) {
      const dbCustom = await res.json();
      if (Array.isArray(dbCustom)) {
        const localMap = new Map(readJsonArray(CUSTOM_CLASSES_STORAGE_KEY).map((c) => [String(c.id), c]));
        dbCustom.forEach((dbCls) => {
          localMap.set(String(dbCls.id), {
            id: String(dbCls.id),
            name: dbCls.name,
            code: dbCls.code || 'TRPL 2024 A',
            courseCode: dbCls.courseCode || 'TRPL-315 · 3 SKS',
            students: dbCls.students || 35,
            teacher: dbCls.teacher || savedName,
            bannerTheme: dbCls.bannerTheme || ''
          });
        });
        writeCustomClasses(Array.from(localMap.values()));
      }
    }
  } catch (_) {}

  openBtn?.addEventListener('click', () => {
    modal.classList.add('active');
    document.getElementById('ncNamaKelas')?.focus();
  });

  closeBtn?.addEventListener('click', () => modal.classList.remove('active'));
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('active');
  });

  submitBtn?.addEventListener('click', async () => {
    const nama = document.getElementById('ncNamaKelas').value.trim();
    const kode = document.getElementById('ncKodeMk').value.trim() || 'TRPL-315 · 3 SKS';
    const rombel = document.getElementById('ncRombel').value.trim() || 'TRPL 2024 A';
    const mhs = parseInt(document.getElementById('ncMahasiswa').value, 10) || 35;
    const tema = document.getElementById('ncTema').value;

    if (!nama) {
      alert('Masukkan nama mata kuliah atau kelas terlebih dahulu.');
      return;
    }

    const newClassObj = {
      id: 'cls-' + Date.now(),
      name: nama,
      code: rombel,
      courseCode: kode,
      teacher: savedName,
      students: mhs,
      bannerTheme: tema
    };

    // Simpan ke TiDB Cloud via /api/lms/custom-classes
    try {
      const res = await fetch(`${API_BASE_URL}/api/lms/custom-classes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newClassObj)
      });
      if (res.ok) {
        const savedDb = await res.json();
        if (savedDb && savedDb.id) newClassObj.id = String(savedDb.id);
      }
    } catch (_) {}

    const nextCustom = [newClassObj, ...readJsonArray(CUSTOM_CLASSES_STORAGE_KEY)];
    writeCustomClasses(nextCustom);
    renderClasses();

    document.getElementById('ncNamaKelas').value = '';
    modal.classList.remove('active');
  });

  closeEditBtn?.addEventListener('click', () => editModal.classList.remove('active'));
  editModal?.addEventListener('click', (e) => {
    if (e.target === editModal) editModal.classList.remove('active');
  });

  saveEditBtn?.addEventListener('click', async () => {
    const targetId = document.getElementById('editClassId').value;
    const nama = document.getElementById('editNamaKelas').value.trim();
    const kode = document.getElementById('editKodeMk').value.trim() || 'TRPL-315 · 3 SKS';
    const rombel = document.getElementById('editRombel').value.trim() || 'TRPL 2024 A';
    const mhs = parseInt(document.getElementById('editMahasiswa').value, 10) || 0;
    const tema = document.getElementById('editTema').value;

    if (!nama) {
      alert('Nama mata kuliah atau kelas tidak boleh kosong.');
      return;
    }

    const existingCustom = readJsonArray(CUSTOM_CLASSES_STORAGE_KEY);
    const foundIndex = existingCustom.findIndex((item) => String(item.id) === String(targetId));
    const baseDefault = DEFAULT_CLASSES.find((d) => String(d.id) === String(targetId));

    const updatedObj = {
      ...(baseDefault || {}),
      ...(foundIndex >= 0 ? existingCustom[foundIndex] : {}),
      id: targetId,
      name: nama,
      courseCode: kode,
      code: rombel,
      teacher: savedName,
      students: mhs,
      subtitle: `${mhs} Mahasiswa · Pertemuan 1: Pengenalan Modul`,
      bannerTheme: tema
    };

    // Sinkronkan update kelas ke TiDB Cloud
    try {
      await fetch(`${API_BASE_URL}/api/lms/custom-classes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedObj)
      });
    } catch (_) {}

    if (foundIndex >= 0) {
      existingCustom[foundIndex] = updatedObj;
    } else {
      existingCustom.unshift(updatedObj);
    }

    writeCustomClasses(existingCustom);
    renderClasses();
    editModal.classList.remove('active');
  });

  renderClasses();

  setTimeout(() => {
    document.body.classList.remove('is-loading');
  }, 350);

  const sidebar = document.querySelector('.sidebar');
  const mainContent = document.querySelector('.main-content');
  const toggleBtn = document.getElementById('toggleSidebarBtn');

  if (toggleBtn && sidebar) {
    toggleBtn.addEventListener('click', () => {
      sidebar.classList.toggle('collapsed');
      if (mainContent) mainContent.classList.toggle('expanded');
    });
  }

  document.addEventListener('click', (e) => {
  const btn = e.target.closest('.kebab-btn');
  
  // Tutup semua menu kebab yang sedang terbuka selain yang diklik
  document.querySelectorAll('.kebab-menu.show').forEach((menu) => {
    if (!btn || menu !== btn.nextElementSibling) {
      menu.classList.remove('show');
    }
  });

  // Toggle efek pop pada menu yang diklik
  if (btn && btn.nextElementSibling?.classList.contains('kebab-menu')) {
    e.stopPropagation();
    btn.nextElementSibling.classList.toggle('show');
  }
});

  document.addEventListener('DOMContentLoaded', () => {
  const sidebarEl = document.getElementById('sidebar');
  const toggleBtn = document.getElementById('toggleSidebarBtn');

  if (toggleBtn && sidebarEl) {
    toggleBtn.addEventListener('click', () => {
      sidebarEl.classList.toggle('collapsed');
    });
  }
});

  document.addEventListener('click', (e) => {
  const btn = e.target.closest('#toggleSidebarBtn');
  if (!btn) return;
  const sidebarEl = document.getElementById('sidebar');
  if (sidebarEl) {
    sidebarEl.classList.toggle('collapsed');
  }
});

});
