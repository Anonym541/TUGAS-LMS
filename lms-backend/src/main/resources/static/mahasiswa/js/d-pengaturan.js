   document.addEventListener('DOMContentLoaded', () => {
      const sidebar = document.getElementById('sidebar');
      const sidebarOverlay = document.getElementById('sidebarOverlay');
      const menuToggleBtn = document.getElementById('menuToggleBtn');
      const logoutBtn = document.getElementById('logoutBtn');

      const userRaw = localStorage.getItem('user');
      let userObj = null;
      if (userRaw) { try { userObj = JSON.parse(userRaw); } catch (e) {} }
      const savedName = (userObj && userObj.namaLengkap) || localStorage.getItem('lms_user') || 'Erwin Pebriansyah';
      const savedEmail = (userObj && userObj.email) || '202415012@mhs.cwe.ac.id';
      const savedNim = (userObj && (userObj.nimNidn || userObj.username)) || '202415012';
      const avatarUrl = (userObj && (userObj.picture || userObj.foto || userObj.avatarUrl)) || localStorage.getItem('lms_avatar') || '';

      document.getElementById('userDisplayName').textContent = savedName;
      document.getElementById('profileCardName').textContent = savedName;
      document.getElementById('profileCardEmail').textContent = `${savedEmail} · Mahasiswa Aktif`;
      document.getElementById('inputNama').value = savedName;
      document.getElementById('inputNim').value = savedNim;
      document.getElementById('inputEmail').value = savedEmail;

      const avatarContainer = document.getElementById('userAvatarContainer');
      const bigAvatarContainer = document.getElementById('bigAvatarContainer');

      if (avatarUrl) {
        [avatarContainer, bigAvatarContainer].forEach((el) => {
          const img = document.createElement('img');
          img.src = avatarUrl; img.alt = savedName; img.className = 'user-avatar-img'; img.referrerPolicy = 'no-referrer';
          img.onerror = () => { el.textContent = savedName.charAt(0).toUpperCase(); };
          el.innerHTML = ''; el.appendChild(img);
        });
      } else {
        document.getElementById('userInitial').textContent = savedName.charAt(0).toUpperCase();
        bigAvatarContainer.textContent = savedName.charAt(0).toUpperCase();
      }

      document.getElementById('profileForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const newName = document.getElementById('inputNama').value.trim();
        if (newName) {
          localStorage.setItem('lms_user', newName);
          document.getElementById('userDisplayName').textContent = newName;
          document.getElementById('profileCardName').textContent = newName;
          const toast = document.getElementById('saveToast');
          toast.style.display = 'block';
          setTimeout(() => { toast.style.display = 'none'; }, 3000);
        }
      });

      menuToggleBtn.addEventListener('click', () => { sidebar.classList.toggle('open'); sidebarOverlay.classList.toggle('active'); });
      sidebarOverlay.addEventListener('click', () => { sidebar.classList.remove('open'); sidebarOverlay.classList.remove('active'); });
      logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('lms_role'); localStorage.removeItem('lms_user'); localStorage.removeItem('lms_avatar'); localStorage.removeItem('user');
        window.location.href = '../../index.html';
      });

      setTimeout(() => document.body.classList.remove('is-loading'), 500);
    });