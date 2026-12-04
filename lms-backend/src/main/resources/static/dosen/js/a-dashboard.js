    const CUSTOM_CLASSES_STORAGE_KEY = 'lms_custom_classes_v1';
    const DEMO_DATA_STORAGE_KEY = 'lms_demo_data_v1';
    const HIDDEN_CLASSES_STORAGE_KEY = 'lms_hidden_classes_v1';

    const DEFAULT_CLASSES = [
      {
        id: 'mk-pemrograman-dasar',
        name: 'Pemrograman Dasar',
        code: 'TRPL 2024 A',
        courseCode: 'TRPL-101 · 3 SKS',
        students: 34,
        subtitle: '34 Mahasiswa · Pertemuan 9: Array & Fungsi',
        bannerTheme: '',
        chipText: 'Aktif',
        chipHasTask: false,
        url: 'c-mengajar.html?mk=pemrograman-dasar',
        isDefault: true
      },
      {
        id: 'mk-keamanan-sistem',
        name: 'Keamanan Sistem Informasi',
        code: 'TRPL 2024 A',
        courseCode: 'TRPL-304 · 3 SKS',
        students: 32,
        subtitle: '32 Mahasiswa · Pertemuan 9: Web Security & DVWA',
        bannerTheme: 'variant-2',
        chipText: '12 Masuk',
        chipHasTask: true,
        url: 'c-mengajar.html?mk=keamanan-sistem',
        isDefault: true
      },
      {
        id: 'mk-pbo-java',
        name: 'Pemrograman Berorientasi Objek',
        code: 'TRPL 2024 B',
        courseCode: 'TRPL-208 · 3 SKS',
        students: 31,
        subtitle: '31 Mahasiswa · Pertemuan 9: Spring Boot REST API',
        bannerTheme: 'variant-3',
        chipText: 'Aktif',
        chipHasTask: false,
        url: 'c-mengajar.html?mk=pbo-java',
        isDefault: true
      },
      {
        id: 'mk-iot-esp32',
        name: 'Internet of Things (IoT)',
        code: 'TRPL 2024 B',
        courseCode: 'TRPL-312 · 2 SKS',
        students: 31,
        subtitle: '31 Mahasiswa · Pertemuan 9: Integrasi ESP32 & RFID',
        bannerTheme: 'variant-4',
        chipText: 'Aktif',
        chipHasTask: false,
        url: 'c-mengajar.html?mk=iot-esp32',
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

    document.addEventListener('DOMContentLoaded', () => {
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

      document.getElementById('userDisplayName').textContent = savedName;
      const avatarContainer = document.getElementById('userAvatarContainer');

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
        document.getElementById('userInitial').textContent = savedName.charAt(0).toUpperCase();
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

      // Tutup semua menu titik tiga saat klik di luar
      document.addEventListener('click', (e) => {
        if (!e.target.closest('.kebab-wrapper')) {
          document.querySelectorAll('.kebab-menu.open').forEach((menu) => menu.classList.remove('open'));
        }
      });

      // 4. Kelola Kelas Baru, Edit, dan Hapus via Menu Titik Tiga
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

      const handleDeleteClass = (cls) => {
        if (!confirm(`Hapus kelas "${cls.name}"?`)) return;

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
          const targetUrl = cls.url || `c-mengajar.html?kelasId=${encodeURIComponent(cls.id)}`;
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

      openBtn?.addEventListener('click', () => {
        modal.classList.add('active');
        document.getElementById('ncNamaKelas')?.focus();
      });

      closeBtn?.addEventListener('click', () => modal.classList.remove('active'));
      modal?.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('active');
      });

      submitBtn?.addEventListener('click', () => {
        const nama = document.getElementById('ncNamaKelas').value.trim();
        const kode = document.getElementById('ncKodeMk').value.trim() || 'TRPL-315 · 3 SKS';
        const rombel = document.getElementById('ncRombel').value.trim() || 'TRPL 2024 A';
        const mhs = parseInt(document.getElementById('ncMahasiswa').value, 10) || 0;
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

      saveEditBtn?.addEventListener('click', () => {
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
          students: mhs,
          subtitle: `${mhs} Mahasiswa · Pertemuan 1: Pengenalan Modul`,
          bannerTheme: tema
        };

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

      // 5. Hilangkan Skeleton Shimmer
      setTimeout(() => {
        document.body.classList.remove('is-loading');
      }, 350);
    });