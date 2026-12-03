   document.addEventListener('DOMContentLoaded', () => {
      if (!localStorage.getItem('lms_role')) { window.location.href = '../../index.html'; return; }
      let userObj = null;
      try { userObj = JSON.parse(localStorage.getItem('user') || 'null'); } catch (e) {}
      const savedName = (userObj && userObj.namaLengkap) || localStorage.getItem('lms_user') || 'Erwin Pebriansyah';
      const avatarUrl = (userObj && (userObj.picture || userObj.foto || userObj.avatarUrl)) || localStorage.getItem('lms_avatar') || '';
      document.getElementById('userDisplayName').textContent = savedName;
      document.getElementById('setNama').value = savedName;
      if (userObj && userObj.usernameOrNimNidn) document.getElementById('setNidn').value = userObj.usernameOrNimNidn;
      if (userObj && userObj.email) document.getElementById('setEmail').value = userObj.email;

      const avatarContainer = document.getElementById('userAvatarContainer');
      if (avatarUrl) {
        const img = document.createElement('img');
        img.src = avatarUrl; img.alt = savedName; img.className = 'user-avatar-img'; img.referrerPolicy = 'no-referrer';
        img.onerror = () => { avatarContainer.innerHTML = `<span>${savedName.charAt(0).toUpperCase()}</span>`; };
        avatarContainer.innerHTML = ''; avatarContainer.appendChild(img);
      } else {
        document.getElementById('userInitial').textContent = savedName.charAt(0).toUpperCase();
      }
      if (localStorage.getItem('lms_theme') === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
      document.getElementById('themeToggleBtn')?.addEventListener('click', () => {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        if (isDark) { document.documentElement.removeAttribute('data-theme'); localStorage.setItem('lms_theme', 'light'); }
        else { document.documentElement.setAttribute('data-theme', 'dark'); localStorage.setItem('lms_theme', 'dark'); }
      });
      document.getElementById('logoutBtn')?.addEventListener('click', () => {
        localStorage.removeItem('lms_role'); localStorage.removeItem('lms_user'); localStorage.removeItem('lms_avatar'); localStorage.removeItem('user');
        window.location.href = '../../index.html';
      });
      document.getElementById('saveProfileBtn')?.addEventListener('click', () => {
        const newName = document.getElementById('setNama').value.trim();
        if (newName) {
          localStorage.setItem('lms_user', newName);
          document.getElementById('userDisplayName').textContent = newName;
          alert('Profil dosen berhasil diperbarui.');
        }
      });
    });