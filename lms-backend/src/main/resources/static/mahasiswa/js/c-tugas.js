    document.addEventListener('DOMContentLoaded', () => {
      const sidebar = document.getElementById('sidebar');
      const sidebarOverlay = document.getElementById('sidebarOverlay');
      const menuToggleBtn = document.getElementById('menuToggleBtn');
      const logoutBtn = document.getElementById('logoutBtn');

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
        document.body.classList.add('is-leaving');
        setTimeout(() => { window.location.href = '../../index.html'; }, 230);
      });

      const tabBtns = document.querySelectorAll('.tab-btn');
      const taskCards = document.querySelectorAll('.task-card');

      tabBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          tabBtns.forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          const filter = btn.dataset.filter;
          let visibleIdx = 0;
          taskCards.forEach((card) => {
            const match = filter === 'all' || card.dataset.status === filter;
            card.style.display = match ? 'flex' : 'none';
            if (match) {
              card.style.animation = 'none';
              void card.offsetWidth;
              card.style.setProperty('--stagger-delay', `${visibleIdx * 60}ms`);
              card.style.animation = '';
              visibleIdx++;
            }
          });
        });
      });

      setTimeout(() => document.body.classList.remove('is-loading'), 520);
    });