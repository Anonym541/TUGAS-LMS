    document.addEventListener('DOMContentLoaded', () => {
      const sidebar = document.getElementById('sidebar');
      const sidebarOverlay = document.getElementById('sidebarOverlay');
      const menuToggleBtn = document.getElementById('menuToggleBtn');
      const logoutBtn = document.getElementById('logoutBtn');

      // Profil Google / User
      const userRaw = localStorage.getItem('user');
      let userObj = null;
      if (userRaw) { try { userObj = JSON.parse(userRaw); } catch (e) {} }
      const savedName = (userObj && userObj.namaLengkap) || localStorage.getItem('lms_user') || 'Mahasiswa POLTEK CWE';
      const avatarUrl = (userObj && (userObj.picture || userObj.foto || userObj.avatarUrl)) || localStorage.getItem('lms_avatar') || '';

      document.getElementById('userDisplayName').textContent = savedName;
      const avatarContainer = document.getElementById('userAvatarContainer');
      if (avatarUrl) {
        const img = document.createElement('img');
        img.src = avatarUrl; img.alt = savedName; img.className = 'user-avatar-img'; img.referrerPolicy = 'no-referrer';
        img.onerror = () => { avatarContainer.innerHTML = `<span id="userInitial">${savedName.charAt(0).toUpperCase()}</span>`; };
        avatarContainer.innerHTML = ''; avatarContainer.appendChild(img);
      } else {
        document.getElementById('userInitial').textContent = savedName.charAt(0).toUpperCase();
      }

      menuToggleBtn.addEventListener('click', () => { sidebar.classList.toggle('open'); sidebarOverlay.classList.toggle('active'); });
      sidebarOverlay.addEventListener('click', () => { sidebar.classList.remove('open'); sidebarOverlay.classList.remove('active'); });
      logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('lms_role'); localStorage.removeItem('lms_user'); localStorage.removeItem('lms_avatar'); localStorage.removeItem('user');
        window.location.href = '../../index.html';
      });

      // Render Kalender Interaktif
      const monthNames = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
      let viewDate = new Date(2026, 10, 1); // November 2026
      const calMonthLabel = document.getElementById('calMonthLabel');
      const calDaysGrid = document.getElementById('calDaysGrid');

      function renderCalendar() {
        const year = viewDate.getFullYear();
        const month = viewDate.getMonth();
        calMonthLabel.textContent = `${monthNames[month]} ${year}`;
        calDaysGrid.innerHTML = '';

        const firstDay = new Date(year, month, 1).getDay();
        const totalDays = new Date(year, month + 1, 0).getDate();

        for (let i = 0; i < firstDay; i++) {
          const empty = document.createElement('div');
          empty.className = 'cal-day empty';
          calDaysGrid.appendChild(empty);
        }

        for (let d = 1; d <= totalDays; d++) {
          const cell = document.createElement('div');
          cell.className = 'cal-day';
          cell.textContent = d;

          if (year === 2026 && month === 10 && d === 29) cell.classList.add('today');
          if (year === 2026 && month === 10 && d === 30) {
            cell.classList.add('has-deadline');
            cell.innerHTML = `${d}<span class="cal-dot"></span>`;
          }
          if (year === 2026 && month === 11 && (d === 2 || d === 4)) {
            cell.classList.add('has-event');
            cell.innerHTML = `${d}<span class="cal-dot"></span>`;
          }
          calDaysGrid.appendChild(cell);
        }
      }

      document.getElementById('prevMonthBtn').addEventListener('click', () => { viewDate.setMonth(viewDate.getMonth() - 1); renderCalendar(); });
      document.getElementById('nextMonthBtn').addEventListener('click', () => { viewDate.setMonth(viewDate.getMonth() + 1); renderCalendar(); });
      renderCalendar();

      setTimeout(() => document.body.classList.remove('is-loading'), 500);
    });