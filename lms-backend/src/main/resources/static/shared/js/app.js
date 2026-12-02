
// const $=s=>document.querySelector(s), esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// const role=document.body.dataset.role||localStorage.getItem('lms_role')||'mahasiswa';
// const page=document.body.dataset.page||'dashboard', title=document.body.dataset.title||'Dashboard';
// const user=localStorage.getItem('lms_user')||({admin:'Administrator',dosen:'Dosen Pengampu',mahasiswa:'Mahasiswa'}[role]);
// const key='lms_demo_data_v1';
// const seed={courses:[{id:1,name:'Matematika Terapan',code:'TRPL 2024',teacher:'Laksmi Anindyati',students:40,description:'Pembelajaran matematika terapan untuk mendukung kompetensi program studi.'},{id:2,name:'Pemrograman Dasar',code:'TRPL 2024',teacher:'Laksmi Anindyati',students:38,description:'Konsep dasar algoritma dan pemrograman.'},{id:3,name:'Rekayasa Perangkat Lunak',code:'TRPL 2024',teacher:'Dwi Prasetyo',students:35,description:'Analisis, desain, dan pengembangan perangkat lunak.'}],
// tasks:[{id:1,title:'Pengambilan Nilai Praktikum - UAS',course:'Matematika Terapan',due:'2026-12-02',status:'Belum dikumpulkan',type:'Tugas'},{id:2,title:'Linier Programming: Metode Simplex',course:'Matematika Terapan',due:'2026-11-27',status:'Sudah dikumpulkan',type:'Materi'},{id:3,title:'Praktikum Pemrograman Java',course:'Pemrograman Dasar',due:'2026-12-05',status:'Menunggu penilaian',type:'Tugas'},{id:4,title:'Tugas Mandiri',course:'Rekayasa Perangkat Lunak',due:'2026-12-10',status:'Belum dikumpulkan',type:'Tugas'}],
// accounts:[{id:1,name:'Laksmi Anindyati',identity:'laksmi@poltekcwe.ac.id',role:'Dosen',status:'Aktif'},{id:2,name:'Aditya Farhan Sanjaya',identity:'TRPL2024001',role:'Mahasiswa',status:'Aktif'},{id:3,name:'Muhammad Rozha Ramadhan Rizki',identity:'TRPL2024002',role:'Mahasiswa',status:'Aktif'},{id:4,name:'Admin LMS',identity:'admin@poltekcwe.ac.id',role:'Admin',status:'Aktif'}],
// posts:[{id:1,course:'Matematika Terapan',title:'Selamat datang di kelas Matematika Terapan',body:'Silakan periksa materi dan jadwal pembelajaran. Semua pengumuman kelas akan disampaikan melalui forum ini.',date:'20 Nov 2026',author:'Laksmi Anindyati'},{id:2,course:'Matematika Terapan',title:'Materi: Metode Simplex',body:'Materi pertemuan berikutnya sudah tersedia. Silakan unduh dan pelajari sebelum perkuliahan.',date:'18 Nov 2026',author:'Laksmi Anindyati'}],
// grades:[{student:'Aditya Farhan Sanjaya',task:'Kuis 1',course:'Matematika Terapan',score:88},{student:'Aditya Farhan Sanjaya',task:'Praktikum 1',course:'Pemrograman Dasar',score:92}]};
// function data(){let d;try{d=JSON.parse(localStorage.getItem(key))}catch(e){}if(!d){d=seed;save(d)}return d}
// function save(d){localStorage.setItem(key,JSON.stringify(d))}
// function toast(msg){let n=document.createElement('div');n.className='toast';n.textContent=msg;document.body.append(n);setTimeout(()=>n.remove(),2600)}
// function go(k){const p=pageMap[role][k];if(p)location.href=p}
// const pageMap={
// admin:{dashboard:'a-dashboard.html',accounts:'b-manajemen-akun.html',classes:'c-manajemen-kelas.html',monitoring:'d-monitoring-perkuliahan.html',reports:'e-laporan.html',settings:'f-pengaturan.html',history:'g-riwayat-aktivitas.html'},
// dosen:{dashboard:'a-dashboard.html',calendar:'b-jadwal.html',classes:'c-mengajar.html',settings:'d-pengaturan.html',archive:'e-arsip-kelas.html'},
// mahasiswa:{dashboard:'a-dashboard.html',calendar:'b-jadwal.html',tasks:'c-tugas.html',settings:'d-pengaturan.html',archive:'e-arsip-kelas.html'}};
// const labels={dashboard:['Dashboard','⌂'],calendar:['Kalender','▦'],tasks:['Daftar tugas','☷'],classes:['Kelas','▤'],accounts:['Manajemen akun','♙'],monitoring:['Monitoring','◉'],reports:['Laporan','▥'],settings:['Pengaturan','⚙'],history:['Riwayat aktivitas','◷'],archive:['Arsip kelas','▣']};
// function url(k){return pageMap[role][k]||'#'}
// function nav(){
//  let keys=Object.keys(pageMap[role]);
//  let links=keys.map(k=>`<a class="nav-item ${page===k?'active':''}" href="${url(k)}"><span class="nav-icon">${labels[k][1]}</span>${labels[k][0]}</a>`).join('');
//  let d=data(), courseNav=role==='admin'?'':`<div class="nav-label">KELAS SAYA</div>`+d.courses.map(c=>`<a class="nav-course" href="${role==='dosen'?url('classes'):url('tasks')}" data-course="${c.id}"><span class="course-dot">${esc(c.name[0])}</span><span class="course-text">${esc(c.name)}<small>${esc(c.code)}</small></span></a>`).join('');
//  return `<aside class="sidebar" id="sidebar"><nav class="nav-list">${links}${courseNav}</nav><div class="sidebar-foot"><a class="nav-item" href="../../index.html"><span class="nav-icon">↩</span>Keluar dari LMS</a></div></aside>`;
// }
// function shell(content){
//  document.title=title+' · LMS POLTEK CWE';
//  document.getElementById('app').innerHTML=`<header class="topbar"><button class="menu-toggle" id="menuToggle">☰</button><div class="brand"><span class="brand-symbol">C</span>LMS POLTEK CWE</div><div class="breadcrumb">Portal / <b>${esc(title)}</b></div><div class="top-actions"><button class="icon-btn" title="Notifikasi" onclick="toast('Belum ada notifikasi baru')">♧</button><span class="avatar">${esc(user[0].toUpperCase())}</span></div></header>${nav()}<main class="main">${content}</main>`;
//  $('#menuToggle').onclick=()=>$('#sidebar').classList.toggle('open');
// }
// function head(t,sub,action=''){return `<div class="page-head"><div><h1 class="page-title">${t}</h1><p class="page-subtitle">${sub}</p></div>${action}</div>`}
// function stat(label,value,note,ic){return `<article class="stat"><div class="stat-top">${label}<span class="stat-icon">${ic}</span></div><div class="stat-value">${value}</div><div class="stat-note">${note}</div></article>`}
// function classCard(c){return `<article class="class-card"><div class="class-cover"><b>${esc(c.name)}</b><small>${esc(c.code)}</small></div><div class="class-body"><p>${esc(c.teacher)} · ${c.students} mahasiswa</p><div class="class-actions"><a href="#" onclick="openCourse(${c.id});return false">BUKA KELAS →</a><span class="badge">${role==='admin'?'Aktif':'Kelas'}</span></div></div></article>`}
// function dashboard(){
//  const d=data(),admin=role==='admin',teacher=role==='dosen';
//  const stats=admin?[['Total dosen',d.accounts.filter(a=>a.role==='Dosen').length,'Akun dosen terdaftar','♙'],['Total mahasiswa',d.accounts.filter(a=>a.role==='Mahasiswa').length,'Akun mahasiswa terdaftar','♧'],['Kelas aktif',d.courses.length,'Kelas semester berjalan','▤'],['Tugas aktif',d.tasks.length,'Tugas dalam sistem','▣']]:teacher?[['Kelas diampu',d.courses.length,'Kelas yang dikelola','▤'],['Total mahasiswa',d.courses.reduce((a,c)=>a+c.students,0),'Peserta kelas','♧'],['Tugas aktif',d.tasks.length,'Tugas yang berjalan','▣'],['Perlu diperiksa',d.tasks.filter(t=>t.status==='Menunggu penilaian').length+5,'Pengumpulan menunggu nilai','✓']]:[['Kelas diikuti',d.courses.length,'Kelas semester berjalan','▤'],['Tugas belum selesai',d.tasks.filter(t=>t.status==='Belum dikumpulkan').length,'Perlu segera dikerjakan','▣'],['Sudah dikumpulkan',d.tasks.filter(t=>t.status!=='Belum dikumpulkan').length,'Status pengumpulan','✓'],['Nilai terbaru','90','Rata-rata nilai contoh','★']];
//  const bars=[45,66,52,82,62,75,49,91,58,72,65,86];
//  const activity=admin?[['Akun baru ditambahkan','Manajemen akun · hari ini','A'],['Materi diperbarui','Matematika Terapan · hari ini','M'],['Pengumpulan tugas masuk','Pemrograman Dasar · hari ini','T']]:teacher?[['Pengumpulan tugas baru','8 mahasiswa mengumpulkan','T'],['Materi kelas diperbarui','Matematika Terapan','M'],['Jadwal perkuliahan','Kamis · 09.00 WIB','J']]:[['Deadline tugas mendekat','Pengambilan Nilai Praktikum','T'],['Materi baru tersedia','Matematika Terapan','M'],['Nilai diperbarui','Praktikum 1 · 92','N']];
//  shell(`<div class="page">${head(admin?'Dashboard Admin':teacher?'Dashboard Dosen':'Dashboard Mahasiswa',admin?'Ringkasan dan pengawasan aktivitas akademik POLTEK CWE.':teacher?'Kelola aktivitas mengajar, kelas, dan penilaian.':'Pantau pembelajaran, tugas, dan perkembangan akademik Anda.',teacher||admin?'<button class="btn" id="quickAdd">＋ '+(admin?'Tambah akun':'Buat kelas')+'</button>':'')}<div class="stats">${stats.map(s=>stat(...s)).join('')}</div><div class="dashboard-grid"><section class="panel"><h2 class="panel-title">Aktivitas pembelajaran</h2><div class="bars">${bars.map(x=>`<i class="bar" style="height:${x}%"></i>`).join('')}</div><div class="axis"><span>Minggu 1</span><span>Minggu 2</span><span>Minggu 3</span><span>Minggu 4</span></div></section><section class="panel"><h2 class="panel-title">${admin?'Aktivitas terbaru':teacher?'Perlu perhatian':'Aktivitas terbaru'}</h2>${activity.map(a=>`<div class="activity"><span class="activity-mark">${a[2]}</span><div class="activity-copy"><b>${a[0]}</b><small>${a[1]}</small></div></div>`).join('')}</section></div><section class="panel" style="margin-top:16px"><div class="page-head"><div><h2 class="panel-title">Kelas ${admin?'terdaftar':teacher?'yang Anda ampu':'yang diikuti'}</h2><p class="page-subtitle">Ringkasan kelas pembelajaran</p></div><button class="btn secondary" onclick="go('${admin?'classes':teacher?'classes':'tasks'}')">Lihat semua</button></div><div class="class-grid">${d.courses.map(classCard).join('')}</div></section></div>`);
//  if($('#quickAdd'))$('#quickAdd').onclick=()=>admin?accountModal():courseModal();
// }
// function openCourse(id){localStorage.setItem('lms_current_course',id);renderCourse('forum')}
// function renderCourse(tab='forum'){
//  const d=data(),c=d.courses.find(x=>x.id==localStorage.getItem('lms_current_course'))||d.courses[0];
//  const tabs=[['forum','Forum'],['coursework','Tugas kelas'],['people','Orang'],['grades','Nilai']];
//  let body='';
//  if(tab==='forum')body=`${role==='dosen'?'<button class="btn" onclick="postModal()">＋ Pengumuman</button>':''}<div style="margin-top:15px">${d.posts.filter(p=>p.course===c.name).map(p=>`<article class="post"><span class="post-icon">▤</span><div><b>${esc(p.author)} memposting: ${esc(p.title)}</b><small>${esc(p.date)}</small><p style="font-size:11px;line-height:1.6">${esc(p.body)}</p></div></article>`).join('')||'<div class="empty">Belum ada pengumuman di kelas ini.</div>'}</div>`;
//  if(tab==='coursework')body=`${role==='dosen'?'<button class="btn" onclick="taskModal()">＋ Buat tugas</button>':''}<div class="panel" style="margin-top:14px">${d.tasks.filter(t=>t.course===c.name).map(t=>`<div class="activity"><span class="activity-mark">▣</span><div class="activity-copy"><b>${esc(t.title)}</b><small>Tenggat: ${esc(t.due)}</small></div><span class="badge ${t.status==='Belum dikumpulkan'?'pending':''}">${esc(t.status)}</span></div>`).join('')||'<div class="empty">Belum ada tugas untuk kelas ini.</div>'}</div>`;
//  if(tab==='people')body=`<div class="panel"><h2 class="panel-title">Pengajar</h2><div class="activity"><span class="activity-mark">D</span><div class="activity-copy"><b>${esc(c.teacher)}</b><small>Dosen pengampu</small></div></div><h2 class="panel-title" style="margin-top:25px">Teman sekelas <span style="float:right;color:var(--muted);font-size:10px">${c.students} mahasiswa</span></h2>${d.accounts.filter(a=>a.role==='Mahasiswa').map(a=>`<div class="activity"><span class="activity-mark">${esc(a.name[0])}</span><div class="activity-copy"><b>${esc(a.name)}</b><small>Mahasiswa</small></div></div>`).join('')}</div>`;
//  if(tab==='grades')body=`<div class="panel"><h2 class="panel-title">Rekap nilai</h2>${role==='mahasiswa'?`<div class="table-wrap"><table><thead><tr><th>Penilaian</th><th>Mata kuliah</th><th>Nilai</th></tr></thead><tbody>${d.grades.filter(g=>g.course===c.name).map(g=>`<tr><td>${esc(g.task)}</td><td>${esc(g.course)}</td><td><b>${g.score}</b></td></tr>`).join('')}</tbody></table></div>`:`<p class="page-subtitle">Nilai mahasiswa pada kelas ${esc(c.name)}. Pengelolaan nilai tersedia pada tahap integrasi backend.</p>`}</div>`;
//  shell(`<div class="page"><div class="stream-banner"><h1>${esc(c.name)}</h1><p>${esc(c.code)} · ${esc(c.teacher)}</p></div><div class="tabs">${tabs.map(t=>`<button class="tab ${tab===t[0]?'active':''}" onclick="renderCourse('${t[0]}')">${t[1]}</button>`).join('')}</div>${body}</div>`);
// }
// function taskList(){
//  const d=data();let filtered=d.tasks;
//  const filter=new URLSearchParams(location.search).get('status');
//  if(filter)filtered=filtered.filter(t=>t.status===filter);
//  shell(`<div class="page">${head('Daftar Tugas','Pantau tugas dari seluruh kelas yang Anda ikuti.')}<div class="tabs"><button class="tab active" onclick="renderTasks('all')">Semua</button><button class="tab" onclick="renderTasks('Belum dikumpulkan')">Belum diserahkan</button><button class="tab" onclick="renderTasks('Sudah dikumpulkan')">Selesai</button><button class="tab" onclick="renderTasks('Menunggu penilaian')">Menunggu nilai</button></div><div id="taskRows" class="panel">${filtered.map(t=>`<div class="activity"><span class="activity-mark">▣</span><div class="activity-copy"><b>${esc(t.title)}</b><small>${esc(t.course)} · Tenggat ${esc(t.due)}</small></div><span class="badge ${t.status==='Belum dikumpulkan'?'pending':''}">${esc(t.status)}</span>${role==='mahasiswa'&&t.status==='Belum dikumpulkan'?`<button class="btn secondary" onclick="submitTask(${t.id})">Kumpulkan</button>`:''}</div>`).join('')||'<div class="empty">Tidak ada tugas pada kategori ini.</div>'}</div></div>`);
// }
// function renderTasks(status){let d=data();let list=status==='all'?d.tasks:d.tasks.filter(t=>t.status===status);$('#taskRows').innerHTML=list.map(t=>`<div class="activity"><span class="activity-mark">▣</span><div class="activity-copy"><b>${esc(t.title)}</b><small>${esc(t.course)} · Tenggat ${esc(t.due)}</small></div><span class="badge ${t.status==='Belum dikumpulkan'?'pending':''}">${esc(t.status)}</span>${role==='mahasiswa'&&t.status==='Belum dikumpulkan'?`<button class="btn secondary" onclick="submitTask(${t.id})">Kumpulkan</button>`:''}</div>`).join('')||'<div class="empty">Tidak ada tugas pada kategori ini.</div>'}
// function submitTask(id){let d=data(),t=d.tasks.find(x=>x.id===id);t.status='Sudah dikumpulkan';save(d);renderTasks('all');toast('Tugas berhasil ditandai sudah dikumpulkan (demo).')}
// function classesPage(){
//  const d=data();shell(`<div class="page">${head(role==='admin'?'Manajemen Kelas':'Kelas Saya','Kelola daftar kelas, dosen pengampu, dan peserta.',role!=='mahasiswa'?'<button class="btn" onclick="courseModal()">＋ Tambahkan kelas</button>':'')}<div class="class-grid">${d.courses.map(c=>`${classCard(c)}${role==='admin'?`<button class="small-btn" style="margin-top:5px" onclick="archiveCourse(${c.id})">Arsipkan kelas</button>`:''}`).join('')}</div></div>`);
// }
// function calendarPage(){
//  const days=['Sen','Sel','Rab','Kam','Jum','Sab','Min'],nums=[16,17,18,19,20,21,22];
//  shell(`<div class="page">${head('Kalender Perkuliahan','Jadwal kegiatan akademik dan tenggat tugas.')}<section class="panel"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:15px"><button class="btn secondary" onclick="toast('Navigasi kalender demo')">←</button><b>November 2026</b><button class="btn secondary" onclick="toast('Navigasi kalender demo')">→</button></div><div class="calendar-grid">${days.map((d,i)=>`<div class="day"><span>${d}</span><b class="${i===4?'today':''}">${nums[i]}</b>${i===1?'<div class="day-event">08.00 · Matematika</div>':''}${i===3?'<div class="day-event">09.00 · Pemrograman</div>':''}${i===4?'<div class="day-event">Deadline tugas</div>':''}</div>`).join('')}</div></section></div>`);
// }
// function accountsPage(){
//  const d=data();shell(`<div class="page">${head('Manajemen Akun','Kelola akun dosen dan mahasiswa.', '<button class="btn" onclick="accountModal()">＋ Tambah akun</button>')}<div class="toolbar"><input class="input search" id="accountSearch" placeholder="Cari nama atau identitas..."><select class="select" id="roleFilter"><option value="">Semua peran</option><option>Dosen</option><option>Mahasiswa</option><option>Admin</option></select></div><div class="table-wrap"><table><thead><tr><th>Nama</th><th>Email / NIM / NIDN</th><th>Peran</th><th>Status</th><th>Aksi</th></tr></thead><tbody id="accountRows">${accountRows(d.accounts)}</tbody></table></div></div>`);
//  $('#accountSearch').oninput=filterAccounts;$('#roleFilter').onchange=filterAccounts;
// }
// function accountRows(rows){return rows.map(a=>`<tr><td><b>${esc(a.name)}</b></td><td>${esc(a.identity)}</td><td>${esc(a.role)}</td><td><span class="badge">${esc(a.status)}</span></td><td><div class="table-actions"><button class="small-btn" onclick="toggleAccount(${a.id})">${a.status==='Aktif'?'Nonaktifkan':'Aktifkan'}</button><button class="small-btn" onclick="deleteAccount(${a.id})">Hapus</button></div></td></tr>`).join('')||'<tr><td colspan="5" class="empty">Data tidak ditemukan.</td></tr>'}
// function filterAccounts(){let d=data(),q=$('#accountSearch').value.toLowerCase(),r=$('#roleFilter').value;$('#accountRows').innerHTML=accountRows(d.accounts.filter(a=>(a.name.toLowerCase().includes(q)||a.identity.toLowerCase().includes(q))&&(!r||a.role===r)))}
// function toggleAccount(id){let d=data(),a=d.accounts.find(x=>x.id===id);a.status=a.status==='Aktif'?'Nonaktif':'Aktif';save(d);filterAccounts();toast('Status akun diperbarui.')}
// function deleteAccount(id){if(!confirm('Hapus akun ini?'))return;let d=data();d.accounts=d.accounts.filter(x=>x.id!==id);save(d);filterAccounts();toast('Akun dihapus.')}
// function monitoringPage(){const d=data();shell(`<div class="page">${head('Monitoring Perkuliahan','Pantau aktivitas kelas, materi, pengumpulan, dan pemeriksaan tugas.')}<div class="stats">${stat('Kelas aktif',d.courses.length,'Kelas berjalan','▤')}${stat('Materi / pengumuman',d.posts.length,'Aktivitas kelas','▧')}${stat('Tugas',d.tasks.length,'Tugas terdaftar','▣')}${stat('Menunggu penilaian',d.tasks.filter(t=>t.status==='Menunggu penilaian').length+5,'Perlu tindak lanjut','✓')}</div><section class="panel"><h2 class="panel-title">Status pengumpulan tugas</h2><div class="table-wrap"><table><thead><tr><th>Tugas</th><th>Kelas</th><th>Tenggat</th><th>Status</th></tr></thead><tbody>${d.tasks.map(t=>`<tr><td>${esc(t.title)}</td><td>${esc(t.course)}</td><td>${esc(t.due)}</td><td><span class="badge ${t.status==='Belum dikumpulkan'?'pending':''}">${esc(t.status)}</span></td></tr>`).join('')}</tbody></table></div></section></div>`)}
// function reportsPage(){const d=data();shell(`<div class="page">${head('Laporan Akademik','Rekapitulasi data akun, kelas, tugas, dan nilai.','<button class="btn" onclick="exportReport()">↓ Ekspor CSV</button>')}<div class="stats">${stat('Total akun',d.accounts.length,'Semua pengguna','♙')}${stat('Total kelas',d.courses.length,'Kelas terdaftar','▤')}${stat('Total tugas',d.tasks.length,'Tugas terdaftar','▣')}${stat('Rata-rata nilai','90','Data contoh','★')}</div><section class="panel"><h2 class="panel-title">Rekapitulasi nilai</h2><div class="table-wrap"><table><thead><tr><th>Mahasiswa</th><th>Mata kuliah</th><th>Penilaian</th><th>Nilai</th></tr></thead><tbody>${d.grades.map(g=>`<tr><td>${esc(g.student)}</td><td>${esc(g.course)}</td><td>${esc(g.task)}</td><td><b>${g.score}</b></td></tr>`).join('')}</tbody></table></div></section></div>`)}
// function exportReport(){let d=data(),rows=[['Nama','Identitas','Peran','Status'],...d.accounts.map(a=>[a.name,a.identity,a.role,a.status])];let csv=rows.map(r=>r.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(',')).join('\\n');let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='laporan-akun-lms.csv';a.click();URL.revokeObjectURL(a.href)}
// function historyPage(){shell(`<div class="page">${head('Riwayat Aktivitas','Catatan aktivitas dan perubahan pada sistem.')}<section class="panel">${[['Admin LMS','Menambahkan akun mahasiswa','Hari ini · 09.20'],['Dosen','Memperbarui materi Matematika Terapan','Hari ini · 08.45'],['Mahasiswa','Mengumpulkan tugas praktikum','Kemarin · 15.10']].map(x=>`<div class="activity"><span class="activity-mark">◷</span><div class="activity-copy"><b>${x[1]}</b><small>${x[0]} · ${x[2]}</small></div></div>`).join('')}</section></div>`)}
// function archivePage(){shell(`<div class="page">${head('Arsip Kelas','Kelas yang sudah selesai atau tidak digunakan.')}<section class="panel"><div class="empty">Belum ada kelas yang diarsipkan.</div></section></div>`)}
// function settingsPage(){shell(`<div class="page">${head('Pengaturan Akun','Kelola profil dan preferensi akun Anda.')}<section class="panel"><h2 class="panel-title">Profil</h2><div class="form-grid"><div class="form-field"><label>Nama pengguna</label><input value="${esc(user)}" id="profileName"></div><div class="form-field"><label>Peran</label><input value="${esc(role.toUpperCase())}" disabled></div><div class="form-field"><label>Email</label><input placeholder="nama@poltekcwe.ac.id"></div><div class="form-field"><label>Nomor telepon</label><input placeholder="08xxxxxxxxxx"></div></div><button class="btn" style="margin-top:15px" onclick="toast('Profil demo disimpan di sesi ini.')">Simpan perubahan</button></section><section class="panel"><h2 class="panel-title">Notifikasi</h2>${['Notifikasi tugas baru','Pengingat tenggat tugas','Pengumuman kelas','Pembaruan nilai'].map(x=>`<div class="settings-block"><span>${x}</span><input type="checkbox" checked></div>`).join('')}</section><section class="panel"><h2 class="panel-title">Keamanan</h2><div class="form-field"><label>Password baru</label><input type="password" placeholder="Masukkan password baru"></div><button class="btn secondary" style="margin-top:12px" onclick="toast('Fitur ubah password memerlukan backend autentikasi.')">Ubah password</button></section></div>`)}
// function courseModal(){modal('Tambah kelas',`<div class="form-field"><label>Nama kelas</label><input id="mName" placeholder="Contoh: Basis Data"></div><div class="form-grid"><div class="form-field"><label>Kode kelas</label><input id="mCode" placeholder="TRPL 2026"></div><div class="form-field"><label>Dosen pengampu</label><input id="mTeacher" value="${role==='dosen'?esc(user):''}" placeholder="Nama dosen"></div></div><div class="form-field"><label>Deskripsi</label><textarea id="mDesc" placeholder="Deskripsi singkat kelas"></textarea></div>`,()=>{let d=data();let name=$('#mName').value.trim();if(!name){toast('Nama kelas wajib diisi.');return false}d.courses.push({id:Date.now(),name,code:$('#mCode').value||'TRPL 2026',teacher:$('#mTeacher').value||user,students:0,description:$('#mDesc').value});save(d);location.reload()})}
// function accountModal(){modal('Tambah akun',`<div class="form-field"><label>Nama lengkap</label><input id="aName"></div><div class="form-grid"><div class="form-field"><label>Email / NIM / NIDN</label><input id="aIdentity"></div><div class="form-field"><label>Peran</label><select id="aRole"><option>Mahasiswa</option><option>Dosen</option><option>Admin</option></select></div></div>`,()=>{let d=data(),name=$('#aName').value.trim(),identity=$('#aIdentity').value.trim();if(!name||!identity){toast('Lengkapi nama dan identitas.');return false}d.accounts.push({id:Date.now(),name,identity,role:$('#aRole').value,status:'Aktif'});save(d);location.reload()})}
// function taskModal(){modal('Buat tugas',`<div class="form-field"><label>Judul tugas</label><input id="tTitle"></div><div class="form-grid"><div class="form-field"><label>Kelas</label><select id="tCourse">${data().courses.map(c=>`<option>${esc(c.name)}</option>`).join('')}</select></div><div class="form-field"><label>Tenggat</label><input id="tDue" type="date"></div></div>`,()=>{let d=data(),title=$('#tTitle').value.trim();if(!title){toast('Judul tugas wajib diisi.');return false}d.tasks.unshift({id:Date.now(),title,course:$('#tCourse').value,due:$('#tDue').value||'Belum ditentukan',status:'Belum dikumpulkan',type:'Tugas'});save(d);renderCourse('coursework')})}
// function postModal(){modal('Buat pengumuman',`<div class="form-field"><label>Judul</label><input id="pTitle"></div><div class="form-field"><label>Isi pengumuman</label><textarea id="pBody"></textarea></div>`,()=>{let d=data(),title=$('#pTitle').value.trim();if(!title){toast('Judul wajib diisi.');return false}let c=d.courses.find(x=>x.id==localStorage.getItem('lms_current_course'))||d.courses[0];d.posts.unshift({id:Date.now(),course:c.name,title,body:$('#pBody').value,date:new Date().toLocaleDateString('id-ID'),author:user});save(d);renderCourse('forum')})}
// function modal(title,body,onSave){let wrap=document.createElement('div');wrap.className='modal-backdrop';wrap.innerHTML=`<div class="modal"><h2>${title}</h2>${body}<div class="modal-foot"><button class="btn secondary" id="cancelModal">Batal</button><button class="btn" id="saveModal">Simpan</button></div></div>`;document.body.append(wrap);$('#cancelModal').onclick=()=>wrap.remove();$('#saveModal').onclick=()=>{let result=onSave();if(result!==false)wrap.remove()}}
// function archiveCourse(id){if(!confirm('Arsipkan kelas ini?'))return;toast('Kelas diarsipkan (demo).')}
// function render(){
//  if(page==='dashboard')return dashboard();
//  if(page==='accounts')return accountsPage();
//  if(page==='classes')return classesPage();
//  if(page==='monitoring')return monitoringPage();
//  if(page==='reports')return reportsPage();
//  if(page==='history')return historyPage();
//  if(page==='calendar')return calendarPage();
//  if(page==='tasks')return taskList();
//  if(page==='settings')return settingsPage();
//  if(page==='archive')return archivePage();
//  dashboard();
// }
// render();


// // ====== dosen

// document.addEventListener('DOMContentLoaded', () => {
//   if (document.body.dataset.role !== 'dosen') return;

//   const syncDosenWithMahasiswaUI = () => {
//     // 1. Sembunyikan topbar terpisah di atas agar tampilan menyatu full-height seperti mahasiswa
//     const topbars = document.querySelectorAll('.topbar, header.top-header, .header-bar');
//     topbars.forEach((tb) => {
//       if (!tb.closest('aside') && !tb.closest('.sidebar')) {
//         tb.style.display = 'none';
//       }
//     });

//     // 2. Pastikan sidebar menempel penuh dari atas ke bawah (top: 0)
//     const sidebar = document.querySelector('aside, .sidebar');
//     if (sidebar) {
//       sidebar.style.top = '0';
//       sidebar.style.height = '100vh';
//       sidebar.style.paddingTop = '0';

//       // 3. Sisipkan Header Brand Logo POLTEK CWE + PORTAL DOSEN persis seperti mahasiswa
//       if (!sidebar.querySelector('.mhs-style-brand')) {
//         const brandHeader = document.createElement('div');
//         brandHeader.className = 'mhs-style-brand';
//         brandHeader.style.cssText = `
//           display: flex;
//           align-items: center;
//           gap: 12px;
//           padding: 20px 20px 18px;
//           border-bottom: 1px solid var(--border-color, #e2e8f0);
//           margin-bottom: 12px;
//         `;
//         brandHeader.innerHTML = `
//           <img src="../../assets/img/logo-poltek.png" alt="Logo POLTEK CWE" style="width:36px;height:36px;object-fit:contain;flex-shrink:0;">
//           <div style="line-height:1.2;">
//             <div style="font-family:'Plus Jakarta Sans',sans-serif;font-weight:800;font-size:14px;color:var(--text-primary,#0b1f3a);letter-spacing:0.2px;">LMS POLTEK CWE</div>
//             <div style="font-size:9.5px;font-weight:700;letter-spacing:1px;color:var(--text-muted,#64748b);text-transform:uppercase;margin-top:2px;">PORTAL DOSEN</div>
//           </div>
//         `;
//         sidebar.insertBefore(brandHeader, sidebar.firstChild);
//       }

//       // 4. Ubah badge kelas M, P, R di bagian KELAS SAYA dari merah muda ke biru lembut mahasiswa
//       sidebar.querySelectorAll('a, div, span').forEach((el) => {
//         const txt = el.textContent.trim();
//         if ((txt === 'M' || txt === 'P' || txt === 'R') && el.children.length === 0) {
//           el.style.backgroundColor = '#eff6ff';
//           el.style.color = '#1d4ed8';
//           el.style.borderRadius = '8px';
//           el.style.fontWeight = '700';
//         }
//       });
//     }

//     // 5. Sesuaikan area konten utama agar mulai dari atas tanpa celah kosong bekas topbar
//     const mainWrap = document.querySelector('.main-wrapper, .content-wrapper, .main-content, main');
//     if (mainWrap) {
//       mainWrap.style.paddingTop = '24px';
//       mainWrap.style.marginTop = '0';
//     }
//   };

//   syncDosenWithMahasiswaUI();
//   setTimeout(syncDosenWithMahasiswaUI, 60);
//   setTimeout(syncDosenWithMahasiswaUI, 200);
// });

// dosen: [
//   { id: 'dashboard', label: 'Dashboard', href: 'a-dashboard.html', icon: 'home' },
//   { id: 'calendar',  label: 'Kalender',  href: 'b-kalender.html',  icon: 'calendar' },
//   { id: 'classes',   label: 'Kelas',     href: 'c-kelas.html',     icon: 'book' },
//   { id: 'settings',  label: 'Pengaturan',href: 'd-pengaturan.html',icon: 'settings' },
//   { id: 'archive',   label: 'Arsip Kelas',href: 'e-arsip.html',    icon: 'archive' }
// ]






// ========================================================

const $=s=>document.querySelector(s), esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const role=document.body.dataset.role||localStorage.getItem('lms_role')||'mahasiswa';
const page=document.body.dataset.page||'dashboard', title=document.body.dataset.title||'Dashboard';
const user=localStorage.getItem('lms_user')||({admin:'Administrator',dosen:'Dosen Pengampu',mahasiswa:'Mahasiswa'}[role]);
const key='lms_demo_data_v1';

// =========================================================================
// [DATA SEED] — UNTUK ADMIN, DOSEN, & MAHASISWA
// =========================================================================
const seed={courses:[{id:1,name:'Matematika Terapan',code:'TRPL 2024',teacher:'Laksmi Anindyati',students:40,description:'Pembelajaran matematika terapan untuk mendukung kompetensi program studi.'},{id:2,name:'Pemrograman Dasar',code:'TRPL 2024',teacher:'Laksmi Anindyati',students:38,description:'Konsep dasar algoritma dan pemrograman.'},{id:3,name:'Rekayasa Perangkat Lunak',code:'TRPL 2024',teacher:'Dwi Prasetyo',students:35,description:'Analisis, desain, dan pengembangan perangkat lunak.'}],
tasks:[{id:1,title:'Pengambilan Nilai Praktikum - UAS',course:'Matematika Terapan',due:'2026-12-02',status:'Belum dikumpulkan',type:'Tugas'},{id:2,title:'Linier Programming: Metode Simplex',course:'Matematika Terapan',due:'2026-11-27',status:'Sudah dikumpulkan',type:'Materi'},{id:3,title:'Praktikum Pemrograman Java',course:'Pemrograman Dasar',due:'2026-12-05',status:'Menunggu penilaian',type:'Tugas'},{id:4,title:'Tugas Mandiri',course:'Rekayasa Perangkat Lunak',due:'2026-12-10',status:'Belum dikumpulkan',type:'Tugas'}],
accounts:[{id:1,name:'Laksmi Anindyati',identity:'laksmi@poltekcwe.ac.id',role:'Dosen',status:'Aktif'},{id:2,name:'Aditya Farhan Sanjaya',identity:'TRPL2024001',role:'Mahasiswa',status:'Aktif'},{id:3,name:'Muhammad Rozha Ramadhan Rizki',identity:'TRPL2024002',role:'Mahasiswa',status:'Aktif'},{id:4,name:'Admin LMS',identity:'admin@poltekcwe.ac.id',role:'Admin',status:'Aktif'}],
posts:[{id:1,course:'Matematika Terapan',title:'Selamat datang di kelas Matematika Terapan',body:'Silakan periksa materi dan jadwal pembelajaran. Semua pengumuman kelas akan disampaikan melalui forum ini.',date:'20 Nov 2026',author:'Laksmi Anindyati'},{id:2,course:'Matematika Terapan',title:'Materi: Metode Simplex',body:'Materi pertemuan berikutnya sudah tersedia. Silakan unduh dan pelajari sebelum perkuliahan.',date:'18 Nov 2026',author:'Laksmi Anindyati'}],
grades:[{student:'Aditya Farhan Sanjaya',task:'Kuis 1',course:'Matematika Terapan',score:88},{student:'Aditya Farhan Sanjaya',task:'Praktikum 1',course:'Pemrograman Dasar',score:92}]};

function data(){let d;try{d=JSON.parse(localStorage.getItem(key))}catch(e){}if(!d){d=seed;save(d)}return d}
function save(d){localStorage.setItem(key,JSON.stringify(d))}
function toast(msg){let n=document.createElement('div');n.className='toast';n.textContent=msg;document.body.append(n);setTimeout(()=>n.remove(),2600)}
function go(k){const p=pageMap[role][k];if(p)location.href=p}

// =========================================================================
// [ROUTING HALAMAN] — DIPISAH BERDASARKAN ROLE (ADMIN / DOSEN / MAHASISWA)
// =========================================================================
const pageMap={
  // [ADMIN]
  admin:{dashboard:'a-dashboard.html',accounts:'b-manajemen-akun.html',classes:'c-manajemen-kelas.html',monitoring:'d-monitoring-perkuliahan.html',reports:'e-laporan.html',settings:'f-pengaturan.html',history:'g-riwayat-aktivitas.html'},
  // [DOSEN]
  dosen:{dashboard:'a-dashboard.html',calendar:'b-jadwal.html',classes:'c-mengajar.html',settings:'d-pengaturan.html',archive:'e-arsip-kelas.html'},
  // [MAHASISWA]
  mahasiswa:{dashboard:'a-dashboard.html',calendar:'b-jadwal.html',tasks:'c-tugas.html',settings:'d-pengaturan.html',archive:'e-arsip-kelas.html'}
};

const labels={dashboard:['Dashboard','⌂'],calendar:['Kalender','▦'],tasks:['Daftar tugas','☷'],classes:['Kelas','▤'],accounts:['Manajemen akun','♙'],monitoring:['Monitoring','◉'],reports:['Laporan','▥'],settings:['Pengaturan','⚙'],history:['Riwayat aktivitas','◷'],archive:['Arsip kelas','▣']};
function url(k){return pageMap[role][k]||'#'}

// =========================================================================
// [SIDEBAR & TOPBAR SHELL] — LOGO KAMPUS & MENU UNTUK MAHASISWA & DOSEN
// =========================================================================
function nav(){
 let keys=Object.keys(pageMap[role]);
 let links=keys.map(k=>`<a class="nav-item ${page===k?'active':''}" href="${url(k)}"><span class="nav-icon">${labels[k][1]}</span>${labels[k][0]}</a>`).join('');
 let d=data(), courseNav=role==='admin'?'':`<div class="nav-label">KELAS SAYA</div>`+d.courses.map(c=>`<a class="nav-course" href="${role==='dosen'?url('classes'):url('tasks')}" data-course="${c.id}"><span class="course-dot">${esc(c.name[0])}</span><span class="course-text">${esc(c.name)}<small>${esc(c.code)}</small></span></a>`).join('');

 // [HEADER LOGO SIDEBAR — DISAMAKAN UNTUK DOSEN & MAHASISWA]
 const portalSub = role==='admin' ? 'PORTAL ADMIN' : role==='dosen' ? 'PORTAL DOSEN' : 'PORTAL MAHASISWA';
 const sidebarBrand = `
   <div class="sidebar-brand" style="display:flex;align-items:center;gap:12px;padding:18px 18px 16px;border-bottom:1px solid var(--border, #e2e8f0);margin-bottom:10px;">
     <img src="../../assets/img/logo-poltek.png" alt="Logo POLTEK CWE" style="width:36px;height:36px;object-fit:contain;flex-shrink:0;">
     <div style="line-height:1.2;">
       <div style="font-weight:800;font-size:13.5px;color:var(--text, #0f172a);letter-spacing:0.2px;">LMS POLTEK CWE</div>
       <div style="font-size:9px;font-weight:700;letter-spacing:1px;color:var(--muted, #64748b);margin-top:2px;">${portalSub}</div>
     </div>
   </div>
 `;

 return `<aside class="sidebar" id="sidebar">${sidebarBrand}<nav class="nav-list">${links}${courseNav}</nav><div class="sidebar-foot"><a class="nav-item" href="../../index.html"><span class="nav-icon">↩</span>Keluar dari LMS</a></div></aside>`;
}

function shell(content){
 document.title=title+' · LMS POLTEK CWE';
 document.getElementById('app').innerHTML=`<header class="topbar"><button class="menu-toggle" id="menuToggle">☰</button><div class="brand"><img src="../../assets/img/logo-poltek.png" alt="Logo" style="width:26px;height:26px;object-fit:contain;">LMS POLTEK CWE</div><div class="breadcrumb">Portal / <b>${esc(title)}</b></div><div class="top-actions"><button class="icon-btn" title="Notifikasi" onclick="toast('Belum ada notifikasi baru')">♧</button><span class="avatar">${esc(user[0].toUpperCase())}</span></div></header>${nav()}<main class="main">${content}</main>`;
 $('#menuToggle').onclick=()=>$('#sidebar').classList.toggle('open');
}

function head(t,sub,action=''){return `<div class="page-head"><div><h1 class="page-title">${t}</h1><p class="page-subtitle">${sub}</p></div>${action}</div>`}
function stat(label,value,note,ic){return `<article class="stat"><div class="stat-top">${label}<span class="stat-icon">${ic}</span></div><div class="stat-value">${value}</div><div class="stat-note">${note}</div></article>`}
function classCard(c){return `<article class="class-card"><div class="class-cover"><b>${esc(c.name)}</b><small>${esc(c.code)}</small></div><div class="class-body"><p>${esc(c.teacher)} · ${c.students} mahasiswa</p><div class="class-actions"><a href="#" onclick="openCourse(${c.id});return false">BUKA KELAS →</a><span class="badge">${role==='admin'?'Aktif':'Kelas'}</span></div></div></article>`}

// =========================================================================
// [DASHBOARD] — UNTUK ADMIN, DOSEN, & MAHASISWA
// =========================================================================
function dashboard(){
 const d=data(),admin=role==='admin',teacher=role==='dosen';
 const stats=admin
   // [STATISTIK ADMIN]
   ? [['Total dosen',d.accounts.filter(a=>a.role==='Dosen').length,'Akun dosen terdaftar','♙'],['Total mahasiswa',d.accounts.filter(a=>a.role==='Mahasiswa').length,'Akun mahasiswa terdaftar','♧'],['Kelas aktif',d.courses.length,'Kelas semester berjalan','▤'],['Tugas aktif',d.tasks.length,'Tugas dalam sistem','▣']]
   : teacher
     // [STATISTIK DOSEN]
     ? [['Kelas diampu',d.courses.length,'Kelas yang dikelola','▤'],['Total mahasiswa',d.courses.reduce((a,c)=>a+c.students,0),'Peserta kelas','♧'],['Tugas aktif',d.tasks.length,'Tugas yang berjalan','▣'],['Perlu diperiksa',d.tasks.filter(t=>t.status==='Menunggu penilaian').length+5,'Pengumpulan menunggu nilai','✓']]
     // [STATISTIK MAHASISWA]
     : [['Kelas diikuti',d.courses.length,'Kelas semester berjalan','▤'],['Tugas belum selesai',d.tasks.filter(t=>t.status==='Belum dikumpulkan').length,'Perlu segera dikerjakan','▣'],['Sudah dikumpulkan',d.tasks.filter(t=>t.status!=='Belum dikumpulkan').length,'Status pengumpulan','✓'],['Nilai terbaru','90','Rata-rata nilai contoh','★']];

 const bars=[45,66,52,82,62,75,49,91,58,72,65,86];
 const activity=admin
   ? [['Akun baru ditambahkan','Manajemen akun · hari ini','A'],['Materi diperbarui','Matematika Terapan · hari ini','M'],['Pengumpulan tugas masuk','Pemrograman Dasar · hari ini','T']]
   : teacher
     ? [['Pengumpulan tugas baru','8 mahasiswa mengumpulkan','T'],['Materi kelas diperbarui','Matematika Terapan','M'],['Jadwal perkuliahan','Kamis · 09.00 WIB','J']]
     : [['Deadline tugas mendekat','Pengambilan Nilai Praktikum','T'],['Materi baru tersedia','Matematika Terapan','M'],['Nilai diperbarui','Praktikum 1 · 92','N']];

 shell(`<div class="page">${head(admin?'Dashboard Admin':teacher?'Dashboard Dosen':'Dashboard Mahasiswa',admin?'Ringkasan dan pengawasan aktivitas akademik POLTEK CWE.':teacher?'Kelola aktivitas mengajar, kelas, dan penilaian.':'Pantau pembelajaran, tugas, dan perkembangan akademik Anda.',teacher||admin?'<button class="btn" id="quickAdd">＋ '+(admin?'Tambah akun':'Buat kelas')+'</button>':'')}<div class="stats">${stats.map(s=>stat(...s)).join('')}</div><div class="dashboard-grid"><section class="panel"><h2 class="panel-title">Aktivitas pembelajaran</h2><div class="bars">${bars.map(x=>`<i class="bar" style="height:${x}%"></i>`).join('')}</div><div class="axis"><span>Minggu 1</span><span>Minggu 2</span><span>Minggu 3</span><span>Minggu 4</span></div></section><section class="panel"><h2 class="panel-title">${admin?'Aktivitas terbaru':teacher?'Perlu perhatian':'Aktivitas terbaru'}</h2>${activity.map(a=>`<div class="activity"><span class="activity-mark">${a[2]}</span><div class="activity-copy"><b>${a[0]}</b><small>${a[1]}</small></div></div>`).join('')}</section></div><section class="panel" style="margin-top:16px"><div class="page-head"><div><h2 class="panel-title">Kelas ${admin?'terdaftar':teacher?'yang Anda ampu':'yang diikuti'}</h2><p class="page-subtitle">Ringkasan kelas pembelajaran</p></div><button class="btn secondary" onclick="go('${admin?'classes':teacher?'classes':'tasks'}')">Lihat semua</button></div><div class="class-grid">${d.courses.map(classCard).join('')}</div></section></div>`);
 if($('#quickAdd'))$('#quickAdd').onclick=()=>admin?accountModal():courseModal();
}

// =========================================================================
// [HALAMAN KELAS (FORUM, TUGAS, ORANG, NILAI)] — DOSEN & MAHASISWA
// =========================================================================
function openCourse(id){localStorage.setItem('lms_current_course',id);renderCourse('forum')}
function renderCourse(tab='forum'){
 const d=data(),c=d.courses.find(x=>x.id==localStorage.getItem('lms_current_course'))||d.courses[0];
 const tabs=[['forum','Forum'],['coursework','Tugas kelas'],['people','Orang'],['grades','Nilai']];
 let body='';
 if(tab==='forum')body=`${role==='dosen'?'<button class="btn" onclick="postModal()">＋ Pengumuman</button>':''}<div style="margin-top:15px">${d.posts.filter(p=>p.course===c.name).map(p=>`<article class="post"><span class="post-icon">▤</span><div><b>${esc(p.author)} memposting: ${esc(p.title)}</b><small>${esc(p.date)}</small><p style="font-size:11px;line-height:1.6">${esc(p.body)}</p></div></article>`).join('')||'<div class="empty">Belum ada pengumuman di kelas ini.</div>'}</div>`;
 if(tab==='coursework')body=`${role==='dosen'?'<button class="btn" onclick="taskModal()">＋ Buat tugas</button>':''}<div class="panel" style="margin-top:14px">${d.tasks.filter(t=>t.course===c.name).map(t=>`<div class="activity"><span class="activity-mark">▣</span><div class="activity-copy"><b>${esc(t.title)}</b><small>Tenggat: ${esc(t.due)}</small></div><span class="badge ${t.status==='Belum dikumpulkan'?'pending':''}">${esc(t.status)}</span></div>`).join('')||'<div class="empty">Belum ada tugas untuk kelas ini.</div>'}</div>`;
 if(tab==='people')body=`<div class="panel"><h2 class="panel-title">Pengajar</h2><div class="activity"><span class="activity-mark">D</span><div class="activity-copy"><b>${esc(c.teacher)}</b><small>Dosen pengampu</small></div></div><h2 class="panel-title" style="margin-top:25px">Teman sekelas <span style="float:right;color:var(--muted);font-size:10px">${c.students} mahasiswa</span></h2>${d.accounts.filter(a=>a.role==='Mahasiswa').map(a=>`<div class="activity"><span class="activity-mark">${esc(a.name[0])}</span><div class="activity-copy"><b>${esc(a.name)}</b><small>Mahasiswa</small></div></div>`).join('')}</div>`;
 if(tab==='grades')body=`<div class="panel"><h2 class="panel-title">Rekap nilai</h2>${role==='mahasiswa'?`<div class="table-wrap"><table><thead><tr><th>Penilaian</th><th>Mata kuliah</th><th>Nilai</th></tr></thead><tbody>${d.grades.filter(g=>g.course===c.name).map(g=>`<tr><td>${esc(g.task)}</td><td>${esc(g.course)}</td><td><b>${g.score}</b></td></tr>`).join('')}</tbody></table></div>`:`<p class="page-subtitle">Nilai mahasiswa pada kelas ${esc(c.name)}. Pengelolaan nilai tersedia pada tahap integrasi backend.</p>`}</div>`;
 shell(`<div class="page"><div class="stream-banner"><h1>${esc(c.name)}</h1><p>${esc(c.code)} · ${esc(c.teacher)}</p></div><div class="tabs">${tabs.map(t=>`<button class="tab ${tab===t[0]?'active':''}" onclick="renderCourse('${t[0]}')">${t[1]}</button>`).join('')}</div>${body}</div>`);
}

// =========================================================================
// [HALAMAN KHUSUS MAHASISWA] — DAFTAR TUGAS
// =========================================================================
function taskList(){
 const d=data();let filtered=d.tasks;
 const filter=new URLSearchParams(location.search).get('status');
 if(filter)filtered=filtered.filter(t=>t.status===filter);
 shell(`<div class="page">${head('Daftar Tugas','Pantau tugas dari seluruh kelas yang Anda ikuti.')}<div class="tabs"><button class="tab active" onclick="renderTasks('all')">Semua</button><button class="tab" onclick="renderTasks('Belum dikumpulkan')">Belum diserahkan</button><button class="tab" onclick="renderTasks('Sudah dikumpulkan')">Selesai</button><button class="tab" onclick="renderTasks('Menunggu penilaian')">Menunggu nilai</button></div><div id="taskRows" class="panel">${filtered.map(t=>`<div class="activity"><span class="activity-mark">▣</span><div class="activity-copy"><b>${esc(t.title)}</b><small>${esc(t.course)} · Tenggat ${esc(t.due)}</small></div><span class="badge ${t.status==='Belum dikumpulkan'?'pending':''}">${esc(t.status)}</span>${role==='mahasiswa'&&t.status==='Belum dikumpulkan'?`<button class="btn secondary" onclick="submitTask(${t.id})">Kumpulkan</button>`:''}</div>`).join('')||'<div class="empty">Tidak ada tugas pada kategori ini.</div>'}</div></div>`);
}
function renderTasks(status){let d=data();let list=status==='all'?d.tasks:d.tasks.filter(t=>t.status===status);$('#taskRows').innerHTML=list.map(t=>`<div class="activity"><span class="activity-mark">▣</span><div class="activity-copy"><b>${esc(t.title)}</b><small>${esc(t.course)} · Tenggat ${esc(t.due)}</small></div><span class="badge ${t.status==='Belum dikumpulkan'?'pending':''}">${esc(t.status)}</span>${role==='mahasiswa'&&t.status==='Belum dikumpulkan'?`<button class="btn secondary" onclick="submitTask(${t.id})">Kumpulkan</button>`:''}</div>`).join('')||'<div class="empty">Tidak ada tugas pada kategori ini.</div>'}
function submitTask(id){let d=data(),t=d.tasks.find(x=>x.id===id);t.status='Sudah dikumpulkan';save(d);renderTasks('all');toast('Tugas berhasil ditandai sudah dikumpulkan (demo).')}

// =========================================================================
// [HALAMAN UMUM] — KELAS, KALENDER, PENGATURAN, ARSIP
// =========================================================================
function classesPage(){
 const d=data();shell(`<div class="page">${head(role==='admin'?'Manajemen Kelas':'Kelas Saya','Kelola daftar kelas, dosen pengampu, dan peserta.',role!=='mahasiswa'?'<button class="btn" onclick="courseModal()">＋ Tambahkan kelas</button>':'')}<div class="class-grid">${d.courses.map(c=>`${classCard(c)}${role==='admin'?`<button class="small-btn" style="margin-top:5px" onclick="archiveCourse(${c.id})">Arsipkan kelas</button>`:''}`).join('')}</div></div>`);
}
function calendarPage(){
 const days=['Sen','Sel','Rab','Kam','Jum','Sab','Min'],nums=[16,17,18,19,20,21,22];
 shell(`<div class="page">${head('Kalender Perkuliahan','Jadwal kegiatan akademik dan tenggat tugas.')}<section class="panel"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:15px"><button class="btn secondary" onclick="toast('Navigasi kalender demo')">←</button><b>November 2026</b><button class="btn secondary" onclick="toast('Navigasi kalender demo')">→</button></div><div class="calendar-grid">${days.map((d,i)=>`<div class="day"><span>${d}</span><b class="${i===4?'today':''}">${nums[i]}</b>${i===1?'<div class="day-event">08.00 · Matematika</div>':''}${i===3?'<div class="day-event">09.00 · Pemrograman</div>':''}${i===4?'<div class="day-event">Deadline tugas</div>':''}</div>`).join('')}</div></section></div>`);
}

// =========================================================================
// [HALAMAN KHUSUS ADMIN] — AKUN, MONITORING, LAPORAN, RIWAYAT
// =========================================================================
function accountsPage(){
 const d=data();shell(`<div class="page">${head('Manajemen Akun','Kelola akun dosen dan mahasiswa.', '<button class="btn" onclick="accountModal()">＋ Tambah akun</button>')}<div class="toolbar"><input class="input search" id="accountSearch" placeholder="Cari nama atau identitas..."><select class="select" id="roleFilter"><option value="">Semua peran</option><option>Dosen</option><option>Mahasiswa</option><option>Admin</option></select></div><div class="table-wrap"><table><thead><tr><th>Nama</th><th>Email / NIM / NIDN</th><th>Peran</th><th>Status</th><th>Aksi</th></tr></thead><tbody id="accountRows">${accountRows(d.accounts)}</tbody></table></div></div>`);
 $('#accountSearch').oninput=filterAccounts;$('#roleFilter').onchange=filterAccounts;
}
function accountRows(rows){return rows.map(a=>`<tr><td><b>${esc(a.name)}</b></td><td>${esc(a.identity)}</td><td>${esc(a.role)}</td><td><span class="badge">${esc(a.status)}</span></td><td><div class="table-actions"><button class="small-btn" onclick="toggleAccount(${a.id})">${a.status==='Aktif'?'Nonaktifkan':'Aktifkan'}</button><button class="small-btn" onclick="deleteAccount(${a.id})">Hapus</button></div></td></tr>`).join('')||'<tr><td colspan="5" class="empty">Data tidak ditemukan.</td></tr>'}
function filterAccounts(){let d=data(),q=$('#accountSearch').value.toLowerCase(),r=$('#roleFilter').value;$('#accountRows').innerHTML=accountRows(d.accounts.filter(a=>(a.name.toLowerCase().includes(q)||a.identity.toLowerCase().includes(q))&&(!r||a.role===r)))}
function toggleAccount(id){let d=data(),a=d.accounts.find(x=>x.id===id);a.status=a.status==='Aktif'?'Nonaktif':'Aktif';save(d);filterAccounts();toast('Status akun diperbarui.')}
function deleteAccount(id){if(!confirm('Hapus akun ini?'))return;let d=data();d.accounts=d.accounts.filter(x=>x.id!==id);save(d);filterAccounts();toast('Akun dihapus.')}
function monitoringPage(){const d=data();shell(`<div class="page">${head('Monitoring Perkuliahan','Pantau aktivitas kelas, materi, pengumpulan, dan pemeriksaan tugas.')}<div class="stats">${stat('Kelas aktif',d.courses.length,'Kelas berjalan','▤')}${stat('Materi / pengumuman',d.posts.length,'Aktivitas kelas','▧')}${stat('Tugas',d.tasks.length,'Tugas terdaftar','▣')}${stat('Menunggu penilaian',d.tasks.filter(t=>t.status==='Menunggu penilaian').length+5,'Perlu tindak lanjut','✓')}</div><section class="panel"><h2 class="panel-title">Status pengumpulan tugas</h2><div class="table-wrap"><table><thead><tr><th>Tugas</th><th>Kelas</th><th>Tenggat</th><th>Status</th></tr></thead><tbody>${d.tasks.map(t=>`<tr><td>${esc(t.title)}</td><td>${esc(t.course)}</td><td>${esc(t.due)}</td><td><span class="badge ${t.status==='Belum dikumpulkan'?'pending':''}">${esc(t.status)}</span></td></tr>`).join('')}</tbody></table></div></section></div>`)}
function reportsPage(){const d=data();shell(`<div class="page">${head('Laporan Akademik','Rekapitulasi data akun, kelas, tugas, dan nilai.','<button class="btn" onclick="exportReport()">↓ Ekspor CSV</button>')}<div class="stats">${stat('Total akun',d.accounts.length,'Semua pengguna','♙')}${stat('Total kelas',d.courses.length,'Kelas terdaftar','▤')}${stat('Total tugas',d.tasks.length,'Tugas terdaftar','▣')}${stat('Rata-rata nilai','90','Data contoh','★')}</div><section class="panel"><h2 class="panel-title">Rekapitulasi nilai</h2><div class="table-wrap"><table><thead><tr><th>Mahasiswa</th><th>Mata kuliah</th><th>Penilaian</th><th>Nilai</th></tr></thead><tbody>${d.grades.map(g=>`<tr><td>${esc(g.student)}</td><td>${esc(g.course)}</td><td>${esc(g.task)}</td><td><b>${g.score}</b></td></tr>`).join('')}</tbody></table></div></section></div>`)}
function exportReport(){let d=data(),rows=[['Nama','Identitas','Peran','Status'],...d.accounts.map(a=>[a.name,a.identity,a.role,a.status])];let csv=rows.map(r=>r.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(',')).join('\n');let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='laporan-akun-lms.csv';a.click();URL.revokeObjectURL(a.href)}
function historyPage(){shell(`<div class="page">${head('Riwayat Aktivitas','Catatan aktivitas dan perubahan pada sistem.')}<section class="panel">${[['Admin LMS','Menambahkan akun mahasiswa','Hari ini · 09.20'],['Dosen','Memperbarui materi Matematika Terapan','Hari ini · 08.45'],['Mahasiswa','Mengumpulkan tugas praktikum','Kemarin · 15.10']].map(x=>`<div class="activity"><span class="activity-mark">◷</span><div class="activity-copy"><b>${x[1]}</b><small>${x[0]} · ${x[2]}</small></div></div>`).join('')}</section></div>`)}
function archivePage(){shell(`<div class="page">${head('Arsip Kelas','Kelas yang sudah selesai atau tidak digunakan.')}<section class="panel"><div class="empty">Belum ada kelas yang diarsipkan.</div></section></div>`)}
function settingsPage(){shell(`<div class="page">${head('Pengaturan Akun','Kelola profil dan preferensi akun Anda.')}<section class="panel"><h2 class="panel-title">Profil</h2><div class="form-grid"><div class="form-field"><label>Nama pengguna</label><input value="${esc(user)}" id="profileName"></div><div class="form-field"><label>Peran</label><input value="${esc(role.toUpperCase())}" disabled></div><div class="form-field"><label>Email</label><input placeholder="nama@poltekcwe.ac.id"></div><div class="form-field"><label>Nomor telepon</label><input placeholder="08xxxxxxxxxx"></div></div><button class="btn" style="margin-top:15px" onclick="toast('Profil demo disimpan di sesi ini.')">Simpan perubahan</button></section><section class="panel"><h2 class="panel-title">Notifikasi</h2>${['Notifikasi tugas baru','Pengingat tenggat tugas','Pengumuman kelas','Pembaruan nilai'].map(x=>`<div class="settings-block"><span>${x}</span><input type="checkbox" checked></div>`).join('')}</section><section class="panel"><h2 class="panel-title">Keamanan</h2><div class="form-field"><label>Password baru</label><input type="password" placeholder="Masukkan password baru"></div><button class="btn secondary" style="margin-top:12px" onclick="toast('Fitur ubah password memerlukan backend autentikasi.')">Ubah password</button></section></div>`)}

// =========================================================================
// [MODAL & RENDER UTAMA]
// =========================================================================
function courseModal(){modal('Tambah kelas',`<div class="form-field"><label>Nama kelas</label><input id="mName" placeholder="Contoh: Basis Data"></div><div class="form-grid"><div class="form-field"><label>Kode kelas</label><input id="mCode" placeholder="TRPL 2026"></div><div class="form-field"><label>Dosen pengampu</label><input id="mTeacher" value="${role==='dosen'?esc(user):''}" placeholder="Nama dosen"></div></div><div class="form-field"><label>Deskripsi</label><textarea id="mDesc" placeholder="Deskripsi singkat kelas"></textarea></div>`,()=>{let d=data();let name=$('#mName').value.trim();if(!name){toast('Nama kelas wajib diisi.');return false}d.courses.push({id:Date.now(),name,code:$('#mCode').value||'TRPL 2026',teacher:$('#mTeacher').value||user,students:0,description:$('#mDesc').value});save(d);location.reload()})}
function accountModal(){modal('Tambah akun',`<div class="form-field"><label>Nama lengkap</label><input id="aName"></div><div class="form-grid"><div class="form-field"><label>Email / NIM / NIDN</label><input id="aIdentity"></div><div class="form-field"><label>Peran</label><select id="aRole"><option>Mahasiswa</option><option>Dosen</option><option>Admin</option></select></div></div>`,()=>{let d=data(),name=$('#aName').value.trim(),identity=$('#aIdentity').value.trim();if(!name||!identity){toast('Lengkapi nama dan identitas.');return false}d.accounts.push({id:Date.now(),name,identity,role:$('#aRole').value,status:'Aktif'});save(d);location.reload()})}
function taskModal(){modal('Buat tugas',`<div class="form-field"><label>Judul tugas</label><input id="tTitle"></div><div class="form-grid"><div class="form-field"><label>Kelas</label><select id="tCourse">${data().courses.map(c=>`<option>${esc(c.name)}</option>`).join('')}</select></div><div class="form-field"><label>Tenggat</label><input id="tDue" type="date"></div></div>`,()=>{let d=data(),title=$('#tTitle').value.trim();if(!title){toast('Judul tugas wajib diisi.');return false}d.tasks.unshift({id:Date.now(),title,course:$('#tCourse').value,due:$('#tDue').value||'Belum ditentukan',status:'Belum dikumpulkan',type:'Tugas'});save(d);renderCourse('coursework')})}
function postModal(){modal('Buat pengumuman',`<div class="form-field"><label>Judul</label><input id="pTitle"></div><div class="form-field"><label>Isi pengumuman</label><textarea id="pBody"></textarea></div>`,()=>{let d=data(),title=$('#pTitle').value.trim();if(!title){toast('Judul wajib diisi.');return false}let c=d.courses.find(x=>x.id==localStorage.getItem('lms_current_course'))||d.courses[0];d.posts.unshift({id:Date.now(),course:c.name,title,body:$('#pBody').value,date:new Date().toLocaleDateString('id-ID'),author:user});save(d);renderCourse('forum')})}
function modal(title,body,onSave){let wrap=document.createElement('div');wrap.className='modal-backdrop';wrap.innerHTML=`<div class="modal"><h2>${title}</h2>${body}<div class="modal-foot"><button class="btn secondary" id="cancelModal">Batal</button><button class="btn" id="saveModal">Simpan</button></div></div>`;document.body.append(wrap);$('#cancelModal').onclick=()=>wrap.remove();$('#saveModal').onclick=()=>{let result=onSave();if(result!==false)wrap.remove()}}
function archiveCourse(id){if(!confirm('Arsipkan kelas ini?'))return;toast('Kelas diarsipkan (demo).')}

function render(){
 if(page==='dashboard')return dashboard();
 if(page==='accounts')return accountsPage();
 if(page==='classes')return classesPage();
 if(page==='monitoring')return monitoringPage();
 if(page==='reports')return reportsPage();
 if(page==='history')return historyPage();
 if(page==='calendar')return calendarPage();
 if(page==='tasks')return taskList();
 if(page==='settings')return settingsPage();
 if(page==='archive')return archivePage();
 dashboard();
}
render();

// =========================================================================
// [KHUSUS PENYESUAIAN WARNA DOSEN] — AGAR BIRU AKADEMIK SAMA DENGAN MAHASISWA
// =========================================================================
if (role === 'dosen') {
  const applyDosenBlueTheme = () => {
    // 1. Ubah badge huruf M, P, R di sidebar "KELAS SAYA" dari merah ke biru lembut
    document.querySelectorAll('.course-dot').forEach(el => {
      el.style.backgroundColor = '#eff6ff';
      el.style.color = '#1d4ed8';
    });
    // 2. Ubah item menu aktif di sidebar & avatar kanan atas dari merah ke biru
    document.querySelectorAll('.nav-item.active').forEach(el => {
      el.style.backgroundColor = '#eff6ff';
      el.style.color = '#1d4ed8';
    });
    document.querySelectorAll('.avatar').forEach(el => {
      el.style.backgroundColor = '#1d4ed8';
      el.style.color = '#ffffff';
    });
  };
  applyDosenBlueTheme();
  setTimeout(applyDosenBlueTheme, 50);
}