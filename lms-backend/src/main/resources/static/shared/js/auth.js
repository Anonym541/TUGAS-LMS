// // ======================================================= untuk online

// const API_BASE_URL = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
//   ? 'http://localhost:8080'
//   :
// // 'https://competition-belkin-meters-affect.trycloudflare.com'; // contoh: https://special-fi...-8080.app.github.dev (tanpa / di akhir)
// 'https://kmtb8vgq-8080.asse.devtunnels.ms';

// document.getElementById('loginForm').addEventListener('submit', async e => {
//   e.preventDefault();
//   const role = document.getElementById('role').value;
//   const identity = document.getElementById('identity').value.trim();
//   const password = document.getElementById('password').value;
//   const statusNote = document.getElementById('loginStatusNote');

//   if (!identity || !password) {
//     alert('Masukkan identitas akun dan password.');
//     return;
//   }

//   if (statusNote) {
//     statusNote.style.borderColor = '';
//     statusNote.innerHTML = '<b>Memverifikasi akun...</b><br>Mohon tunggu sebentar.';
//   }

//   try {
//     const res = await fetch(`${API_BASE_URL}/api/auth/login`, {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({
//         usernameOrNimNidn: identity,
//         password: password,
//         role: role
//       })
//     });

//     const data = await res.json();

//     if (res.ok) {
//       const activeRole = (data.role || role).toLowerCase();
//       localStorage.setItem('lms_role', activeRole);
//       localStorage.setItem('lms_user', data.namaLengkap || identity);
//       localStorage.setItem('user', JSON.stringify({ ...data, role: activeRole }));

//       const target = activeRole === 'admin'
//         ? 'admin/html/a-dashboard.html'
//         : activeRole === 'dosen'
//           ? 'dosen/html/a-dashboard.html'
//           : 'mahasiswa/html/a-dashboard.html';

//       location.href = target;
//     } else {
//       if (statusNote) {
//         statusNote.style.borderColor = '#e11d48';
//         statusNote.innerHTML = `<b style="color:#e11d48;">Login Gagal</b><br>${data.message || 'NIM/Email atau password salah.'}`;
//       } else {
//         alert(data.message || 'NIM/Email atau password salah.');
//       }
//     }
//   } catch (err) {
//     console.error('Login Error:', err);
//     if (statusNote) {
//       statusNote.innerHTML = '<b>Koneksi Gagal</b><br>Tidak dapat terhubung ke server backend.';
//     } else {
//       alert('Koneksi gagal ke server backend.');
//     }
//   }
// });


// ================================================================================ 
//                                    LOCAL
// ================================================================================


const API_BASE_URL = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
  ? ''
  // : 'https://competition-belkin-meters-affect.trycloudflare.com'; // untuk codespacees
  : 'https://competition-belkin-meters-affect.trycloudflare.com'; // untuk cloudflare tunnel

document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('loginForm');
  if (!loginForm) return;

  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const identity = document.getElementById('identity').value.trim();
    const password = document.getElementById('password').value.trim();
    const submitBtn = loginForm.querySelector('.submit-btn');

    if (!identity || !password) return;

    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span>Memverifikasi...</span>';

    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          usernameOrNimNidn: identity,
          password: password
        })
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        const detectedRole = (data.role || 'MAHASISWA').toLowerCase();
        const fullName = data.namaLengkap || identity;

        localStorage.setItem('lms_role', detectedRole);
        localStorage.setItem('lms_user', fullName);
        localStorage.setItem('user', JSON.stringify({
          ...data,
          namaLengkap: fullName,
          role: detectedRole
        }));
        const pendingRedirect = localStorage.getItem('pending_redirect');
        if (pendingRedirect && detectedRole === 'mahasiswa') {
          localStorage.removeItem('pending_redirect');
          window.location.href = pendingRedirect;
          return;
        }

        const target = detectedRole === 'admin'
          ? 'admin/html/a-dashboard.html'
          : detectedRole === 'dosen'
            ? 'dosen/html/a-dashboard.html'
            : 'mahasiswa/html/a-dashboard.html';

        if (typeof showStatusPopup === 'function') {
          showStatusPopup({
            type: 'success',
            tag: `Portal ${detectedRole.toUpperCase()}`,
            title: 'Login Berhasil!',
            message: `Selamat datang, ${fullName}. Mengarahkan ke dashboard...`,
            btnText: 'Buka Dashboard Sekarang →',
            redirectUrl: target
          });
        } else {
          window.location.href = target;
        }
      } else {
        const errMsg = data.message || 'NIM/NIDN atau Password yang Anda masukkan salah.';
        if (typeof showStatusPopup === 'function') {
          showStatusPopup({
            type: 'error',
            tag: 'Login Gagal',
            title: 'Autentikasi Gagal',
            message: errMsg,
            btnText: 'Coba Lagi'
          });
        } else {
          alert(errMsg);
        }
      }
    } catch (err) {
      console.error('Login Error:', err);
      const connMsg = 'Tidak dapat terhubung ke backend Spring Boot. Pastikan ./mvnw spring-boot:run sedang berjalan.';
      if (typeof showStatusPopup === 'function') {
        showStatusPopup({
          type: 'error',
          tag: 'Gangguan Koneksi',
          title: 'Koneksi ke Server Gagal',
          message: connMsg,
          btnText: 'Coba Lagi'
        });
      } else {
        alert(connMsg);
      }
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
    }
  });
});