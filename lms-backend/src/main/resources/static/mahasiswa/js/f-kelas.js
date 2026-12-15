    document.addEventListener('DOMContentLoaded', () => {
      const googleIcons = {
        drive: 'https://ssl.gstatic.com/images/branding/product/1x/drive_2020q4_48dp.png',
        docs: 'https://ssl.gstatic.com/docs/documents/images/kix-favicon7.ico',
        sheets: 'https://ssl.gstatic.com/docs/spreadsheets/favicon3.ico',
        slides: 'https://ssl.gstatic.com/docs/presentations/images/favicon5.ico'
      };

      // SETIAP SLOT SOAL MEMILIKI MULTI-VARIAN (UNTUK AUTO-SWAP JIKA KELUAR / SCREENSHOT)
      const coursesData = {
        '1': {
          name: 'Matematika Terapan',
          lecturer: 'Laksmi Anindyati',
          students: '40 Mahasiswa Terdaftar',
          meetings: [
            {
              id: 'p1',
              category: 'pertemuan',
              badgeLabel: 'Pertemuan 1',
              title: 'Konsep Dasar Matriks & Operasi Aljabar Linear',
              taskTitle: 'Tugas 1 — Operasi Dasar & Determinan Matriks',
              uploadedDate: '08 Nov 2026',
              uploadedTimestamp: 1762560000000,
              deadline: '25 Des 2026, 23:59 WIB',
              deadlineISO: '2026-12-25T23:59:00+07:00',
              taskDesc: 'Pelajari modul pengantar matriks terlampir, kemudian kerjakan latihan soal nomor 1–5 dan unggah laporan Anda melalui panel Tugas Anda.',
              attachments: [
                { type: 'drive', name: 'Modul_Pertemuan_01_Matriks.pdf', sub: 'Google Drive · Materi Dosen', url: 'https://drive.google.com' }
              ]
            },
            {
              id: 'p2',
              category: 'pertemuan',
              badgeLabel: 'Pertemuan 2',
              title: 'Aplikasi Matriks & Transformasi Linear',
              taskTitle: 'Tugas 2 — Aplikasi Matriks & Transformasi Linear',
              uploadedDate: '22 Nov 2026',
              uploadedTimestamp: 1763769600000,
              deadline: '20 Des 2026, 23:59 WIB',
              deadlineISO: '2026-11-20T23:59:00+07:00',
              taskDesc: 'Silakan pelajari modul praktikum terlampir, kemudian kumpulkan laporan praktikum beserta kode program Anda melalui panel Tugas Anda.',
              attachments: [
                { type: 'drive', name: 'Modul_Praktikum_Pertemuan_2.pdf', sub: 'Google Drive · Materi Dosen', url: 'https://drive.google.com' },
                { type: 'docs', name: 'Template_Laporan_Praktikum.docx', sub: 'Google Docs · Format Laporan', url: 'https://docs.google.com/document/u/0/' }
              ]
            },
            {
              id: 'late-1',
              category: 'keterlambatan',
              badgeLabel: 'Keterlambatan',
              title: 'Susulan Pengumpulan Tugas 1 & 2 (Perpanjangan Waktu)',
              taskTitle: 'Slot Keterlambatan — Pengumpulan Susulan Matriks',
              uploadedDate: '01 Des 2026',
              uploadedTimestamp: 1764547200000,
              deadline: '08 Des 2026, 23:59 WIB',
              deadlineISO: '2026-12-08T23:59:00+07:00',
              taskDesc: 'Slot khusus dibuka oleh dosen bagi mahasiswa yang terlambat mengumpulkan atau melewati batas waktu pada Tugas 1 dan Tugas 2. Silakan unggah berkas susulan Anda sebelum masa berakhir.',
              attachments: [
                { type: 'docs', name: 'Format_Surat_Keterangan_Susulan.docx', sub: 'Google Docs · Lampiran Opsional', url: 'https://docs.google.com/document/u/0/' }
              ]
            },
            {
              id: 'diskusi-1',
              category: 'diskusi',
              badgeLabel: 'Diskusi',
              title: 'Penerapan Eigenvalue pada Pengolahan Citra Digital',
              taskTitle: 'Forum Diskusi Kelas — 100 Poin Keaktifan',
              uploadedDate: '01 Des 2026',
              uploadedTimestamp: 1764558000000,
              deadline: '09 Des 2026, 23:59 WIB',
              deadlineISO: '2026-12-09T23:59:00+07:00',
              taskDesc: 'Bagaimana konsep matriks transformasi dan eigenvalue digunakan untuk melakukan rotasi serta penskalaan objek pada grafika komputer? Tuliskan analisis singkat Anda di kolom diskusi di bawah.',
              attachments: [],
              hasDiscussionForm: true
            },
            {
              id: 'quiz-1',
              category: 'quiz',
              badgeLabel: 'Quiz 1',
              title: 'Evaluasi Tengah Modul: Determinan, Invers & SPL',
              taskTitle: 'Quiz 1 — Aljabar Linear & Eliminasi Gauss-Jordan',
              uploadedDate: '01 Des 2026',
              uploadedTimestamp: 1764568800000,
              deadline: '10 Des 2026, 21:00 WIB',
              deadlineISO: '2026-12-10T21:00:00+07:00',
              durationMinutes: 15,
              taskDesc: 'Soal ditampilkan 1 per 1 dengan urutan acak unik per akun. Jika Anda keluar halaman atau mengambil screenshot, soal akan otomatis diganti & dipindahkan.',
              questionSlots: [
                {
                  slotId: 'mtk_s1',
                  variants: [
                    {
                      question: 'Diketahui matriks A = [[4, 3], [2, 5]]. Berapakah nilai determinan matriks A (det(A))?',
                      options: [
                        { key: 'a', text: '14' },
                        { key: 'b', text: '26' },
                        { key: 'c', text: '12' },
                        { key: 'd', text: '20' }
                      ],
                      correctKey: 'a'
                    },
                    {
                      question: 'Diketahui matriks B = [[6, 2], [4, 3]]. Berapakah nilai determinan matriks B (det(B))?',
                      options: [
                        { key: 'a', text: '10' },
                        { key: 'b', text: '26' },
                        { key: 'c', text: '18' },
                        { key: 'd', text: '8' }
                      ],
                      correctKey: 'a'
                    },
                    {
                      question: 'Diketahui matriks C = [[5, 4], [3, 4]]. Berapakah nilai determinan matriks C (det(C))?',
                      options: [
                        { key: 'a', text: '8' },
                        { key: 'b', text: '32' },
                        { key: 'c', text: '20' },
                        { key: 'd', text: '12' }
                      ],
                      correctKey: 'a'
                    }
                  ]
                },
                {
                  slotId: 'mtk_s2',
                  variants: [
                    {
                      question: 'Jika matriks A berordo 3 × 4 dan matriks B berordo 4 × 2, maka ordo hasil perkalian matriks A × B adalah...',
                      options: [
                        { key: 'a', text: '3 × 2' },
                        { key: 'b', text: '4 × 4' },
                        { key: 'c', text: '2 × 3' },
                        { key: 'd', text: '3 × 4' }
                      ],
                      correctKey: 'a'
                    },
                    {
                      question: 'Jika matriks P berordo 2 × 5 dan matriks Q berordo 5 × 3, maka ordo hasil perkalian matriks P × Q adalah...',
                      options: [
                        { key: 'a', text: '2 × 3' },
                        { key: 'b', text: '5 × 5' },
                        { key: 'c', text: '3 × 2' },
                        { key: 'd', text: '2 × 5' }
                      ],
                      correctKey: 'a'
                    },
                    {
                      question: 'Jika matriks M berordo 4 × 3 dan matriks N berordo 3 × 5, maka ordo hasil perkalian matriks M × N adalah...',
                      options: [
                        { key: 'a', text: '4 × 5' },
                        { key: 'b', text: '3 × 3' },
                        { key: 'c', text: '5 × 4' },
                        { key: 'd', text: '4 × 3' }
                      ],
                      correctKey: 'a'
                    }
                  ]
                },
                {
                  slotId: 'mtk_s3',
                  variants: [
                    {
                      question: 'Tujuan utama metode eliminasi Gauss-Jordan pada Sistem Persamaan Linear (SPL) adalah mengubah matriks augmented menjadi...',
                      options: [
                        { key: 'a', text: 'Matriks eselon baris tereduksi' },
                        { key: 'b', text: 'Matriks segitiga bawah murni' },
                        { key: 'c', text: 'Matriks transpos simetris' },
                        { key: 'd', text: 'Matriks skalar kelipatan dua' }
                      ],
                      correctKey: 'a'
                    },
                    {
                      question: 'Ciri sistem persamaan linear tidak memiliki solusi pada bentuk matriks eselon tereduksi adalah munculnya baris berbentuk...',
                      options: [
                        { key: 'a', text: '[ 0  0  0 | k ] dengan k ≠ 0' },
                        { key: 'b', text: '[ 1  0  0 | 0 ]' },
                        { key: 'c', text: '[ 0  1  0 | 5 ]' },
                        { key: 'd', text: '[ 0  0  0 | 0 ]' }
                      ],
                      correctKey: 'a'
                    },
                    {
                      question: 'Jika determinan suatu matriks persegi A bernilai 0 (det(A) = 0), maka matriks A disebut sebagai...',
                      options: [
                        { key: 'a', text: 'Matriks singular dan tidak memiliki invers' },
                        { key: 'b', text: 'Matriks identitas' },
                        { key: 'c', text: 'Matriks ortogonal' },
                        { key: 'd', text: 'Matriks diagonal utama' }
                      ],
                      correctKey: 'a'
                    }
                  ]
                },
                {
                  slotId: 'mtk_s4',
                  variants: [
                    {
                      question: 'Diketahui vektor u = (2, -1, 3) dan v = (4, 2, 1). Berapakah hasil dot product u · v?',
                      options: [
                        { key: 'a', text: '9' },
                        { key: 'b', text: '13' },
                        { key: 'c', text: '7' },
                        { key: 'd', text: '11' }
                      ],
                      correctKey: 'a'
                    },
                    {
                      question: 'Diketahui vektor a = (3, 2, -1) dan b = (2, 4, 2). Berapakah hasil dot product a · b?',
                      options: [
                        { key: 'a', text: '12' },
                        { key: 'b', text: '16' },
                        { key: 'c', text: '10' },
                        { key: 'd', text: '14' }
                      ],
                      correctKey: 'a'
                    },
                    {
                      question: 'Diketahui vektor p = (5, -2, 4) dan q = (1, 3, 2). Berapakah hasil dot product p · q?',
                      options: [
                        { key: 'a', text: '7' },
                        { key: 'b', text: '19' },
                        { key: 'c', text: '13' },
                        { key: 'd', text: '5' }
                      ],
                      correctKey: 'a'
                    }
                  ]
                }
              ]
            }
          ]
        },
        '2': {
          name: 'Pemrograman Dasar',
          lecturer: 'Laksmi Anindyati',
          students: '38 Mahasiswa Terdaftar',
          meetings: [
            {
              id: 'p1',
              category: 'pertemuan',
              badgeLabel: 'Pertemuan 1',
              title: 'Pengenalan Algoritma, Tipe Data & Struktur Kontrol',
              taskTitle: 'Praktikum 1 — Percabangan & Perulangan Java',
              uploadedDate: '1 Jan 2027',
              uploadedTimestamp: 1762646400000,
              deadline: '1 Jan 2027, 23:59 WIB',
              deadlineISO: '2027-01-01T23:59:00+07:00',
              taskDesc: 'Buat program Java berbasis konsol untuk menghitung indeks prestasi mahasiswa menggunakan percabangan dan perulangan.',
              attachments: [
                { type: 'drive', name: 'Modul_01_Dasar_Java.pdf', sub: 'Google Drive · Materi Dosen', url: 'https://drive.google.com' }
              ]
            },
            {
              id: 'p2',
              category: 'pertemuan',
              badgeLabel: 'Pertemuan 2',
              title: 'Modularisasi Fungsi & Struktur Data Array',
              taskTitle: 'Pengambilan Nilai Praktikum — Modularisasi & Struktur Data',
              uploadedDate: '23 Nov 2026',
              uploadedTimestamp: 1763856000000,
              deadline: '30 Des 2026, 23:59 WIB',
              deadlineISO: '2026-12-30T23:59:00+07:00',
              taskDesc: 'Silakan pelajari modul praktikum terlampir, kemudian kumpulkan laporan praktikum beserta kode program Anda melalui panel Tugas Anda.',
              attachments: [
                { type: 'drive', name: 'Modul_Praktikum_Pertemuan_2.pdf', sub: 'Google Drive · Materi Dosen', url: 'https://drive.google.com' },
                { type: 'docs', name: 'Template_Laporan_Praktikum.docx', sub: 'Google Docs · Format Laporan', url: 'https://docs.google.com/document/u/0/' }
              ]
            },
            {
              id: 'late-1',
              category: 'keterlambatan',
              badgeLabel: 'Keterlambatan',
              title: 'Susulan Praktikum 1 & 2 (Habis Waktu Pengumpulan)',
              taskTitle: 'Slot Keterlambatan — Susulan Kode Program Java',
              uploadedDate: '01 Des 2026',
              uploadedTimestamp: 1764547200000,
              deadline: '17 Des 2026, 23:59 WIB',
              deadlineISO: '2026-12-17T23:59:00+07:00',
              taskDesc: 'Slot keterlambatan yang dibuka dosen bagi mahasiswa yang terlewat deadline Praktikum 1 atau 2. Unggah file .java / .zip beserta laporan PDF Anda.',
              attachments: []
            },
            {
              id: 'diskusi-1',
              category: 'diskusi',
              badgeLabel: 'Diskusi',
              title: 'Efisiensi Pencarian Linear vs Biner pada Dataset Besar',
              taskTitle: 'Diskusi Kelas — Analisis Kompleksitas Waktu',
              uploadedDate: '01 Des 2026',
              uploadedTimestamp: Date.parse('2027-01-08T08:00:00+07:00'),
              deadline: '08 Jan 2027, 23:59 WIB',
              deadlineISO: '2027-01-08T23:59:00+07:00',
              taskDesc: 'Jelaskan perbedaan kompleksitas waktu antara pencarian linear dan pencarian biner, serta berikan contoh penerapannya pada aplikasi kampus!',
              attachments: [],
              hasDiscussionForm: true
            },
            {
              id: 'quiz-1',
              category: 'quiz',
              badgeLabel: 'Quiz 1',
              title: 'Quiz Logika Pemrograman, Array & Method Java',
              taskTitle: 'Quiz 1 — Pemrograman Dasar Java',
              uploadedDate: '01 Des 2026',
              uploadedTimestamp: 1764568800000,
              deadline: '10 Des 2026, 20:00 WIB',
              deadlineISO: '2026-12-10T20:00:00+07:00',
              durationMinutes: 15,
              taskDesc: 'Kerjakan soal pilihan ganda satu per satu. Jika Anda keluar atau screenshot layar, soal otomatis berpindah & diganti varian lain.',
              questionSlots: [
                {
                  slotId: 'pd_s1',
                  variants: [
                    {
                      question: 'Berapakah output dari ekspresi Java: System.out.println(17 % 5 + 2 * 3); ?',
                      options: [
                        { key: 'a', text: '8' },
                        { key: 'b', text: '12' },
                        { key: 'c', text: '9' },
                        { key: 'd', text: '15' }
                      ],
                      correctKey: 'a'
                    },
                    {
                      question: 'Berapakah output dari ekspresi Java: System.out.println(23 % 4 + 3 * 2); ?',
                      options: [
                        { key: 'a', text: '9' },
                        { key: 'b', text: '12' },
                        { key: 'c', text: '11' },
                        { key: 'd', text: '6' }
                      ],
                      correctKey: 'a'
                    },
                    {
                      question: 'Berapakah output dari ekspresi Java: System.out.println(19 % 6 + 4 * 2); ?',
                      options: [
                        { key: 'a', text: '9' },
                        { key: 'b', text: '10' },
                        { key: 'c', text: '14' },
                        { key: 'd', text: '8' }
                      ],
                      correctKey: 'a'
                    }
                  ]
                },
                {
                  slotId: 'pd_s2',
                  variants: [
                    {
                      question: 'Diketahui int[] data = {14, 27, 35, 42, 59};. Nilai dari data[3] adalah...',
                      options: [
                        { key: 'a', text: '42' },
                        { key: 'b', text: '35' },
                        { key: 'c', text: '59' },
                        { key: 'd', text: '27' }
                      ],
                      correctKey: 'a'
                    },
                    {
                      question: 'Diketahui int[] nilai = {80, 75, 92, 68, 88};. Nilai dari nilai[2] adalah...',
                      options: [
                        { key: 'a', text: '92' },
                        { key: 'b', text: '75' },
                        { key: 'c', text: '68' },
                        { key: 'd', text: '80' }
                      ],
                      correctKey: 'a'
                    },
                    {
                      question: 'Diketahui int[] angka = {11, 22, 33, 44, 55};. Nilai dari angka[4] adalah...',
                      options: [
                        { key: 'a', text: '55' },
                        { key: 'b', text: '44' },
                        { key: 'c', text: '33' },
                        { key: 'd', text: '11' }
                      ],
                      correctKey: 'a'
                    }
                  ]
                },
                {
                  slotId: 'pd_s3',
                  variants: [
                    {
                      question: 'Keyword pada method Java yang menandakan bahwa method tersebut tidak mengembalikan nilai balik adalah...',
                      options: [
                        { key: 'a', text: 'void' },
                        { key: 'b', text: 'static' },
                        { key: 'c', text: 'return' },
                        { key: 'd', text: 'final' }
                      ],
                      correctKey: 'a'
                    },
                    {
                      question: 'Perintah di dalam perulangan Java yang digunakan untuk menghentikan loop secara langsung sebelum kondisi berakhir adalah...',
                      options: [
                        { key: 'a', text: 'break' },
                        { key: 'b', text: 'continue' },
                        { key: 'c', text: 'switch' },
                        { key: 'd', text: 'default' }
                      ],
                      correctKey: 'a'
                    },
                    {
                      question: 'Tipe data primitif di Java yang digunakan untuk menyimpan nilai logika true atau false adalah...',
                      options: [
                        { key: 'a', text: 'boolean' },
                        { key: 'b', text: 'char' },
                        { key: 'c', text: 'double' },
                        { key: 'd', text: 'String' }
                      ],
                      correctKey: 'a'
                    }
                  ]
                },
                {
                  slotId: 'pd_s4',
                  variants: [
                    {
                      question: 'Syarat mutlak sebelum menjalankan algoritma Binary Search pada sebuah array adalah...',
                      options: [
                        { key: 'a', text: 'Elemen array harus sudah dalam keadaan terurut' },
                        { key: 'b', text: 'Panjang array harus bilangan genap' },
                        { key: 'c', text: 'Array hanya berisi bilangan positif' },
                        { key: 'd', text: 'Array harus bertipe String' }
                      ],
                      correctKey: 'a'
                    },
                    {
                      question: 'Kompleksitas waktu rata-rata algoritma Binary Search pada array terurut berukuran n elemen adalah...',
                      options: [
                        { key: 'a', text: 'O(log n)' },
                        { key: 'b', text: 'O(n²)' },
                        { key: 'c', text: 'O(n!)' },
                        { key: 'd', text: 'O(n³)' }
                      ],
                      correctKey: 'a'
                    },
                    {
                      question: 'Algoritma pengurutan yang membandingkan dan menukar dua elemen bersebelahan secara berulang disebut...',
                      options: [
                        { key: 'a', text: 'Bubble Sort' },
                        { key: 'b', text: 'Binary Search' },
                        { key: 'c', text: 'Linear Search' },
                        { key: 'd', text: 'Hashing' }
                      ],
                      correctKey: 'a'
                    }
                  ]
                }
              ]
            }
          ]
        },
        '3': {
          name: 'Rekayasa Perangkat Lunak',
          lecturer: 'Dwi Prasetyo',
          students: '36 Mahasiswa Terdaftar',
          meetings: [
            {
              id: 'p1',
              category: 'pertemuan',
              badgeLabel: 'Pertemuan 1',
              title: 'Software Development Life Cycle (SDLC) & Agile',
              taskTitle: 'Tugas 1 — Perbandingan Model Waterfall dan Scrum',
              uploadedDate: '10 Nov 2026',
              uploadedTimestamp: 1762732800000,
              deadline: '18 Nov 2026, 23:59 WIB',
              deadlineISO: '2026-11-18T23:59:00+07:00',
              taskDesc: 'Analisis studi kasus pengembangan sistem akademik dan tentukan metodologi SDLC yang paling sesuai beserta alasannya.',
              attachments: [
                { type: 'slides', name: 'Materi_01_SDLC_Agile.pptx', sub: 'Google Slides · Slide Kuliah', url: 'https://docs.google.com/presentation/u/0/' }
              ]
            },
            {
              id: 'p2',
              category: 'pertemuan',
              badgeLabel: 'Pertemuan 2',
              title: 'Analisis Kebutuhan & Pemodelan UML (Use Case)',
              taskTitle: 'Praktikum 2 — Penyusunan Dokumen SRS & Use Case',
              uploadedDate: '23 Nov 2026',
              uploadedTimestamp: 1763856000000,
              deadline: '30 Nov 2026, 23:59 WIB',
              deadlineISO: '2026-11-30T23:59:00+07:00',
              taskDesc: 'Susun spesifikasi kebutuhan perangkat lunak (SRS) lengkap dengan diagram Use Case dan skenario aktor utama.',
              attachments: [
                { type: 'docs', name: 'Template_Dokumen_SRS.docx', sub: 'Google Docs · Template Resmi', url: 'https://docs.google.com/document/u/0/' }
              ]
            },
            {
              id: 'late-1',
              category: 'keterlambatan',
              badgeLabel: 'Keterlambatan',
              title: 'Susulan Dokumen SRS & Diagram Use Case',
              taskTitle: 'Slot Keterlambatan — Pengumpulan Susulan SRS',
              uploadedDate: '01 Des 2026',
              uploadedTimestamp: 1764547200000,
              deadline: '07 Des 2026, 23:59 WIB',
              deadlineISO: '2026-12-07T23:59:00+07:00',
              taskDesc: 'Slot susulan bagi kelompok atau mahasiswa yang melewati batas waktu pengumpulan dokumen SRS.',
              attachments: []
            },
            {
              id: 'diskusi-1',
              category: 'diskusi',
              badgeLabel: 'Diskusi',
              title: 'Kebutuhan Fungsional vs Non-Fungsional Sistem Akademik',
              taskTitle: 'Diskusi Kelas — Spesifikasi Kebutuhan Sistem',
              uploadedDate: '01 Des 2026',
              uploadedTimestamp: 1764558000000,
              deadline: '09 Des 2026, 23:59 WIB',
              deadlineISO: '2026-12-09T23:59:00+07:00',
              taskDesc: 'Sebutkan 3 contoh kebutuhan non-fungsional krusial saat merancang sistem informasi akademik berbasis web!',
              attachments: [],
              hasDiscussionForm: true
            },
            {
              id: 'quiz-1',
              category: 'quiz',
              badgeLabel: 'Quiz 1',
              title: 'Quiz Pemodelan UML & Normalisasi Database',
              taskTitle: 'Quiz 1 — Rekayasa Perangkat Lunak',
              uploadedDate: '01 Des 2026',
              uploadedTimestamp: 1764568800000,
              deadline: '11 Des 2026, 21:00 WIB',
              deadlineISO: '2026-12-11T21:00:00+07:00',
              durationMinutes: 15,
              taskDesc: 'Jawab pertanyaan pilihan ganda satu per satu. Keluar halaman atau screenshot akan langsung mengganti & menjauhkan soal.',
              questionSlots: [
                {
                  slotId: 'rpl_s1',
                  variants: [
                    {
                      question: 'Diagram UML yang menggambarkan interaksi antara aktor dengan fitur-fitur utama sistem disebut...',
                      options: [
                        { key: 'a', text: 'Use Case Diagram' },
                        { key: 'b', text: 'Deployment Diagram' },
                        { key: 'c', text: 'Component Diagram' },
                        { key: 'd', text: 'Package Diagram' }
                      ],
                      correctKey: 'a'
                    },
                    {
                      question: 'Diagram UML yang memodelkan urutan pengiriman pesan antar objek berdasarkan urutan waktu adalah...',
                      options: [
                        { key: 'a', text: 'Sequence Diagram' },
                        { key: 'b', text: 'Use Case Diagram' },
                        { key: 'c', text: 'Deployment Diagram' },
                        { key: 'd', text: 'Object Diagram' }
                      ],
                      correctKey: 'a'
                    }
                  ]
                },
                {
                  slotId: 'rpl_s2',
                  variants: [
                    {
                      question: 'Pernyataan "Sistem harus mampu merespons permintaan login dalam waktu kurang dari 2 detik" termasuk kebutuhan...',
                      options: [
                        { key: 'a', text: 'Kebutuhan Non-Fungsional (Performance)' },
                        { key: 'b', text: 'Kebutuhan Fungsional' },
                        { key: 'c', text: 'Kebutuhan Antarmuka Perangkat Keras' },
                        { key: 'd', text: 'Aturan Bisnis Keuangan' }
                      ],
                      correctKey: 'a'
                    },
                    {
                      question: 'Pernyataan "Dosen dapat mengunggah modul PDF dan membuat jadwal kuis mingguan" termasuk kategori...',
                      options: [
                        { key: 'a', text: 'Kebutuhan Fungsional' },
                        { key: 'b', text: 'Kebutuhan Non-Fungsional' },
                        { key: 'c', text: 'Batasan Perangkat Keras' },
                        { key: 'd', text: 'Lisensi Perangkat Lunak' }
                      ],
                      correctKey: 'a'
                    }
                  ]
                },
                {
                  slotId: 'rpl_s3',
                  variants: [
                    {
                      question: 'Pertemuan evaluasi di akhir setiap siklus Sprint pada kerangka kerja Scrum disebut...',
                      options: [
                        { key: 'a', text: 'Sprint Retrospective' },
                        { key: 'b', text: 'Daily Standup' },
                        { key: 'c', text: 'Backlog Grooming' },
                        { key: 'd', text: 'Waterfall Sign-off' }
                      ],
                      correctKey: 'a'
                    },
                    {
                      question: 'Peran dalam Scrum yang bertanggung jawab memaksimalkan nilai produk dan mengelola Product Backlog adalah...',
                      options: [
                        { key: 'a', text: 'Product Owner' },
                        { key: 'b', text: 'Database Administrator' },
                        { key: 'c', text: 'Quality Assurance Tester' },
                        { key: 'd', text: 'Network Engineer' }
                      ],
                      correctKey: 'a'
                    }
                  ]
                }
              ]
            }
          ]
        }
      };

      const params = new URLSearchParams(window.location.search);
      const kelasId = params.get('kelasId') || '2';
      const initialMeetingId = params.get('pertemuan') || null;
      const activeCourse = coursesData[kelasId] || coursesData['2'];

      document.querySelectorAll('[data-kelas-nav]').forEach((el) => {
        if (el.dataset.kelasNav === kelasId) el.classList.add('active');
      });

      // SIDEBAR & IDENTITAS UNIK PER AKUN + DEVICE FINGERPRINT
      const sidebar = document.getElementById('sidebar');
      const sidebarOverlay = document.getElementById('sidebarOverlay');
      const menuToggleBtn = document.getElementById('menuToggleBtn');
      const logoutBtn = document.getElementById('logoutBtn');

      const userRaw = localStorage.getItem('user');
      let userObj = null;
      if (userRaw) { try { userObj = JSON.parse(userRaw); } catch (e) {} }
      const savedName = (userObj && userObj.namaLengkap) || localStorage.getItem('lms_user') || 'Mahasiswa POLTEK CWE';

      let deviceNonce = localStorage.getItem('lms_device_quiz_nonce');
      if (!deviceNonce) {
        deviceNonce = `${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
        localStorage.setItem('lms_device_quiz_nonce', deviceNonce);
      }

      const rawAccountId = (userObj && (userObj.email || userObj.nim || userObj.id)) || savedName;
      const uniqueStudentSeed = `${rawAccountId}::${deviceNonce}::${navigator.userAgent.slice(0, 32)}`;

      menuToggleBtn.addEventListener('click', () => { sidebar.classList.toggle('open'); sidebarOverlay.classList.toggle('active'); });
      sidebarOverlay.addEventListener('click', () => { sidebar.classList.remove('open'); sidebarOverlay.classList.remove('active'); });
      logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('lms_role'); localStorage.removeItem('lms_user'); localStorage.removeItem('lms_avatar'); localStorage.removeItem('user');
        document.body.classList.add('is-leaving');
        setTimeout(() => { window.location.href = '../../index.html'; }, 230);
      });

      // DOM REFERENCES
      const listWrapper = document.getElementById('pertemuanListWrapper');
      const listView = document.getElementById('pertemuanListView');
      const detailView = document.getElementById('pertemuanDetailView');
      const detailClassGrid = document.getElementById('detailClassGrid');
      const detailFeedStack = document.getElementById('detailFeedStack');
      const detailSubmissionPanel = document.getElementById('detailSubmissionPanel');
      const heroClassBadge = document.getElementById('heroClassBadge');
      const heroCourseTitle = document.getElementById('heroCourseTitle');
      const heroCourseDesc = document.getElementById('heroCourseDesc');
      const heroLecturerName = document.getElementById('heroLecturerName');
      const heroStudentCount = document.getElementById('heroStudentCount');
      const localFileInput = document.getElementById('localFileInput');
      const privacyShieldOverlay = document.getElementById('privacyShieldOverlay');

      // SORT & FILTER STATE
      const sortTriggerBtn = document.getElementById('sortTriggerBtn');
      const sortDropdownMenu = document.getElementById('sortDropdownMenu');
      const sortActiveLabel = document.getElementById('sortActiveLabel');
      const listCountCaption = document.getElementById('listCountCaption');

      let currentMeetingId = initialMeetingId;
      let activeSortOrder = 'oldest';
      let activeCategoryFilter = 'semua';
      let quizCountdownInterval = null;
      let isQuizProtectionActive = false;
      let activeQuizMeetingRef = null;
      let lastViewportHeight = window.innerHeight;
      let lastViolationTs = 0;

      const filterLabelMap = {
        semua: 'Semua',
        pertemuan: 'Pertemuan',
        keterlambatan: 'Keterlambatan',
        diskusi: 'Diskusi',
        quiz: 'Quiz',
        belum: 'Belum Dikerjakan'
      };

      // =====================================================================
      // ALGORITMA PENGACAKAN DETERMINISTIK UNIK SETIAP AKUN / ORANG
      // =====================================================================
      function hashStringSeed(str) {
        let h = 2166136261 >>> 0;
        for (let i = 0; i < str.length; i++) {
          h ^= str.charCodeAt(i);
          h = Math.imul(h, 16777619);
        }
        return h >>> 0;
      }

      function mulberry32(a) {
        return function() {
          let t = a += 0x6D2B79F5;
          t = Math.imul(t ^ (t >>> 15), t | 1);
          t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
          return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
      }

      function shuffleUniquePerStudent(array, salt) {
        const copy = [...array];
        const rand = mulberry32(hashStringSeed(`${uniqueStudentSeed}::${salt}`));
        for (let i = copy.length - 1; i > 0; i--) {
          const j = Math.floor(rand() * (i + 1));
          [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
      }

      // =====================================================================
      // HELPER STORAGE
      // =====================================================================
      function isDeadlinePassed(meeting) {
        if (!meeting.deadlineISO) return false;
        return Date.now() > new Date(meeting.deadlineISO).getTime();
      }

      function getSubStorageKey(meetingId) {
        return `lms_sub_${kelasId}_${meetingId}`;
      }
      function getSubmissionState(meetingId) {
        return JSON.parse(localStorage.getItem(getSubStorageKey(meetingId)) || '{"submitted":false,"items":[]}');
      }
      function saveSubmissionState(meetingId, state) {
        localStorage.setItem(getSubStorageKey(meetingId), JSON.stringify(state));
        if (currentMeetingId === meetingId) {
          renderDetailPage(meetingId);
        } else {
          renderListPage();
        }
      }

      function getQuizStorageKey(meetingId) {
        return `lms_quiz_v3_${kelasId}_${meetingId}_${hashStringSeed(uniqueStudentSeed)}`;
      }
      function getQuizState(meetingId) {
        return JSON.parse(localStorage.getItem(getQuizStorageKey(meetingId)) || '{"started":false,"submitted":false,"slotOrder":[],"variantMap":{},"currentPos":0,"answers":{},"skipped":[],"endTime":null,"score":0,"swapAlert":false}');
      }
      function saveQuizState(meetingId, state) {
        localStorage.setItem(getQuizStorageKey(meetingId), JSON.stringify(state));
      }

      function getAnsStorageKey(meetingId) {
        return `lms_ans_${kelasId}_${meetingId}`;
      }
      function getAnswers(meetingId) {
        return JSON.parse(localStorage.getItem(getAnsStorageKey(meetingId)) || '[]');
      }
      function saveAnswers(meetingId, list) {
        localStorage.setItem(getAnsStorageKey(meetingId), JSON.stringify(list));
        renderDetailPage(meetingId);
      }

      // =====================================================================
      // AUTO-SWAP & JAUHKAN SOAL SAAT KELUAR / SCREENSHOT DI HP ATAU LAPTOP
      // =====================================================================
      function triggerPrivacyShieldAndSwapQuestion() {
        if (!isQuizProtectionActive || !activeQuizMeetingRef) return;

        const now = Date.now();
        if (now - lastViolationTs < 700) {
          privacyShieldOverlay.classList.add('active');
          return;
        }
        lastViolationTs = now;

        const m = activeQuizMeetingRef;
        const st = getQuizState(m.id);

        if (st.started && !st.submitted && Array.isArray(st.slotOrder) && st.slotOrder.length > 0) {
          const curPos = st.currentPos || 0;
          const exposedSlotId = st.slotOrder[curPos];
          const slotDef = (m.questionSlots || []).find((s) => s.slotId === exposedSlotId);

          if (slotDef && slotDef.variants && slotDef.variants.length > 1) {
            const oldVarIdx = st.variantMap[exposedSlotId] || 0;
            const nextVarIdx = (oldVarIdx + 1) % slotDef.variants.length;
            st.variantMap[exposedSlotId] = nextVarIdx;
            delete st.answers[exposedSlotId];
          }

          const unansweredPositions = [];
          st.slotOrder.forEach((sid, idx) => {
            if (!st.answers[sid]) unansweredPositions.push(idx);
          });

          if (unansweredPositions.length > 1) {
            const [removedSlot] = st.slotOrder.splice(curPos, 1);
            st.slotOrder.push(removedSlot);

            if (!(st.skipped || []).includes(removedSlot)) {
              st.skipped = [...(st.skipped || []), removedSlot];
            }

            const nextUnansweredPos = st.slotOrder.findIndex((sid) => !st.answers[sid]);
            st.currentPos = nextUnansweredPos !== -1 ? nextUnansweredPos : 0;
          }

          st.swapAlert = true;
          saveQuizState(m.id, st);
        }

        privacyShieldOverlay.classList.add('active');
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText('Soal telah diperbarui.');
          }
        } catch (e) {}
      }

      document.getElementById('resumeQuizBtn').addEventListener('click', () => {
        privacyShieldOverlay.classList.remove('active');
        lastViewportHeight = window.innerHeight;
        if (activeQuizMeetingRef) {
          renderDetailPage(activeQuizMeetingRef.id);
        }
      });

      document.addEventListener('touchstart', (e) => {
        if (!isQuizProtectionActive) return;
        if (e.touches && e.touches.length >= 3) {
          triggerPrivacyShieldAndSwapQuestion();
        }
      }, { passive: true });

      document.addEventListener('keyup', (e) => {
        if (!isQuizProtectionActive) return;
        if (['PrintScreen', 'AudioVolumeDown', 'AudioVolumeUp', 'VolumeDown', 'VolumeUp'].includes(e.key)) {
          triggerPrivacyShieldAndSwapQuestion();
        }
      });

      document.addEventListener('keydown', (e) => {
        if (!isQuizProtectionActive) return;
        const key = (e.key || '').toLowerCase();
        if (
          ['PrintScreen', 'AudioVolumeDown', 'AudioVolumeUp', 'VolumeDown', 'VolumeUp'].includes(e.key) ||
          (e.metaKey && e.shiftKey && ['3', '4', '5', 's'].includes(key)) ||
          (e.ctrlKey && e.shiftKey && ['s', 'i', 'j', 'c'].includes(key)) ||
          (e.ctrlKey && ['p', 's', 'u', 'c'].includes(key)) ||
          e.key === 'F12'
        ) {
          e.preventDefault();
          triggerPrivacyShieldAndSwapQuestion();
        }
      });

      window.addEventListener('resize', () => {
        if (!isQuizProtectionActive) return;
        const diff = Math.abs(window.innerHeight - lastViewportHeight);
        if (diff > 65) {
          triggerPrivacyShieldAndSwapQuestion();
        }
        lastViewportHeight = window.innerHeight;
      });

      if (window.visualViewport) {
        window.visualViewport.addEventListener('resize', () => {
          if (!isQuizProtectionActive) return;
          triggerPrivacyShieldAndSwapQuestion();
        });
      }

      document.addEventListener('contextmenu', (e) => {
        if (isQuizProtectionActive) e.preventDefault();
      });

      window.addEventListener('blur', () => {
        if (isQuizProtectionActive) triggerPrivacyShieldAndSwapQuestion();
      });

      window.addEventListener('pagehide', () => {
        if (isQuizProtectionActive) triggerPrivacyShieldAndSwapQuestion();
      });

      document.addEventListener('visibilitychange', () => {
        if (isQuizProtectionActive && document.hidden) {
          triggerPrivacyShieldAndSwapQuestion();
        }
      });

      function enableQuizSecurity(enable, meetingObj = null) {
        isQuizProtectionActive = enable;
        activeQuizMeetingRef = enable ? meetingObj : null;
        lastViewportHeight = window.innerHeight;
        if (enable) {
          document.body.classList.add('quiz-protected-mode');
        } else {
          document.body.classList.remove('quiz-protected-mode');
          privacyShieldOverlay.classList.remove('active');
        }
      }

      function stopQuizTimer() {
        if (quizCountdownInterval) {
          clearInterval(quizCountdownInterval);
          quizCountdownInterval = null;
        }
      }

      function renderAttachmentLeading(item) {
        if (googleIcons[item.type]) {
          return `<img class="google-app-logo" src="${googleIcons[item.type]}" alt="${item.type}">`;
        }
        return `<span class="att-badge-text">${item.badge || 'FILE'}</span>`;
      }

      function updateUrlParam(meetingId) {
        const url = new URL(window.location.href);
        if (meetingId) {
          url.searchParams.set('pertemuan', meetingId);
        } else {
          url.searchParams.delete('pertemuan');
        }
        window.history.pushState({ pertemuan: meetingId }, '', url.toString());
      }

      function getBadgeStyleClass(category) {
        if (category === 'keterlambatan') return 'badge-late';
        if (category === 'diskusi') return 'badge-diskusi';
        if (category === 'quiz') return 'badge-quiz';
        return '';
      }

      function updateSortIndicator() {
        const orderText = activeSortOrder === 'oldest' ? 'Terlama' : 'Terbaru';
        const catText = filterLabelMap[activeCategoryFilter] || 'Semua';
        sortActiveLabel.textContent = `${catText} · ${orderText}`;
      }

      // =====================================================================
      // VIEW 1: DAFTAR PERTEMUAN, KETERLAMBATAN, DISKUSI & QUIZ
      // =====================================================================
      function renderListPage() {
        stopQuizTimer();
        enableQuizSecurity(false);
        currentMeetingId = null;

        document.title = `${activeCourse.name} | LMS POLTEK CWE`;
        heroClassBadge.textContent = `TRPL 2024 · SEMESTER AKTIF`;
        heroCourseTitle.textContent = activeCourse.name;
        heroCourseDesc.textContent = `Pilih sortir atau klik salah satu daftar di bawah untuk masuk ke halaman materi, diskusi, quiz, dan pengumpulan tugas.`;
        heroLecturerName.textContent = activeCourse.lecturer;
        heroStudentCount.textContent = activeCourse.students;

        detailView.style.display = 'none';
        listWrapper.style.display = 'block';
        updateSortIndicator();

        let items = activeCourse.meetings.filter((m) => {
          const isDone = m.category === 'quiz'
            ? getQuizState(m.id).submitted
            : getSubmissionState(m.id).submitted;

          if (activeCategoryFilter === 'semua') return true;
          if (activeCategoryFilter === 'belum') return !isDone;
          return m.category === activeCategoryFilter;
        });

        items = items.sort((a, b) => {
          return activeSortOrder === 'oldest'
            ? a.uploadedTimestamp - b.uploadedTimestamp
            : b.uploadedTimestamp - a.uploadedTimestamp;
        });

        listCountCaption.textContent = `Menampilkan ${items.length} daftar`;

        if (items.length === 0) {
          listView.innerHTML = `
            <div style="background:#ffffff;border:1px solid #dbe4f0;border-radius:16px;padding:28px;text-align:center;color:#64748b;font-size:13.5px;">
              Tidak ada item untuk filter <strong>${filterLabelMap[activeCategoryFilter]}</strong>.
            </div>
          `;
          return;
        }

        listView.innerHTML = items.map((m) => {
          const isQuiz = m.category === 'quiz';
          const isLate = m.category === 'keterlambatan';
          const expired = isDeadlinePassed(m);
          const quizState = isQuiz ? getQuizState(m.id) : null;
          const subState = !isQuiz ? getSubmissionState(m.id) : null;
          const isCompleted = isQuiz ? quizState.submitted : subState.submitted;

          let statusLabel = isQuiz ? 'Siap Dikerjakan' : 'Ditugaskan';
          let statusClass = '';
          if (isCompleted) {
            statusLabel = isQuiz ? `Selesai · Nilai ${quizState.score}` : 'Sudah Diserahkan';
            statusClass = 'done';
          } else if (expired) {
            statusLabel = 'Waktu Habis';
            statusClass = 'expired-tag';
          } else if (isLate) {
            statusLabel = 'Slot Susulan Aktif';
            statusClass = 'late-tag';
          }

          return `
            <button type="button" class="pertemuan-card-link ${isLate ? 'is-late-slot' : ''}" data-open-mid="${m.id}">
              <div class="pertemuan-title-group">
                <span class="pertemuan-badge ${getBadgeStyleClass(m.category)}">${m.badgeLabel}</span>
                <div class="pertemuan-info-col">
                  <h2 class="pertemuan-judul">${m.title}</h2>
                  <div class="pertemuan-dates-row">
                    <span>Diupload: <strong>${m.uploadedDate}</strong></span>
                    <span class="date-dot">•</span>
                    <span class="${expired && !isCompleted ? 'deadline-text-expired' : ''}">
                      Berakhir: <strong>${m.deadline}</strong>
                    </span>
                  </div>
                </div>
              </div>
              <div class="pertemuan-right-meta">
                <span class="pertemuan-status-mini ${statusClass}">
                  ${statusLabel}
                </span>
                <span class="pertemuan-arrow-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>
                </span>
              </div>
            </button>
          `;
        }).join('');
      }

      // =====================================================================
      // VIEW 2A: RENDER QUIZ 1 PER 1 + TOMBOL SKIP + AUTO-SWAP SOAL SAAT KELUAR/SS
      // =====================================================================
      function renderQuizDetail(m, expired) {
        detailClassGrid.classList.add('single-col-quiz');
        detailView.classList.remove('has-fixed-panel');
        detailSubmissionPanel.style.display = 'none';

        const qState = getQuizState(m.id);
        const durationSec = (m.durationMinutes || 15) * 60;
        const letters = ['A', 'B', 'C', 'D'];
        const slots = m.questionSlots || [];
        const totalQ = slots.length;

        function getActiveQuestionForSlot(slotId, variantMap) {
          const slotDef = slots.find((s) => s.slotId === slotId) || slots[0];
          const vIdx = (variantMap && typeof variantMap[slotId] === 'number') ? variantMap[slotId] : 0;
          const variant = slotDef.variants[vIdx % slotDef.variants.length];
          return {
            slotId: slotDef.slotId,
            variantIdx: vIdx,
            question: variant.question,
            correctKey: variant.correctKey,
            shuffledOptions: shuffleUniquePerStudent(variant.options, `${m.id}_${slotDef.slotId}_v${vIdx}`)
          };
        }

        function findNextUnansweredPos(fromPos, stateObj) {
          for (let step = 1; step <= totalQ; step++) {
            const candidatePos = (fromPos + step) % totalQ;
            const sId = stateObj.slotOrder[candidatePos];
            if (!stateObj.answers[sId]) {
              return candidatePos;
            }
          }
          return -1;
        }

        function submitQuizNow() {
          stopQuizTimer();
          enableQuizSecurity(false);
          const latest = getQuizState(m.id);
          if (latest.submitted) return;

          let correctCount = 0;
          (latest.slotOrder || []).forEach((sId) => {
            const qObj = getActiveQuestionForSlot(sId, latest.variantMap);
            if (latest.answers[sId] === qObj.correctKey) correctCount++;
          });
          const finalScore = totalQ > 0 ? Math.round((correctCount / totalQ) * 100) : 0;

          latest.submitted = true;
          latest.score = finalScore;
          saveQuizState(m.id, latest);
          renderDetailPage(m.id);
        }

        // 1. HALAMAN AWAL SEBELUM MULAI QUIZ
        if (!qState.started && !qState.submitted) {
          enableQuizSecurity(false);
          detailFeedStack.innerHTML = `
            <article class="feed-card quiz-card">
              <div class="feed-header">
                <div class="feed-title-wrap">
                  <h3>${m.taskTitle}</h3>
                  <small>Diposting ${m.uploadedDate} oleh ${activeCourse.lecturer} · Berakhir: ${m.deadline}</small>
                </div>
                <span class="feed-type-pill quiz">${m.badgeLabel}</span>
              </div>
              <div class="feed-body">${m.taskDesc}</div>

              <div style="padding:16px 18px;border-radius:12px;background:#f5f3ff;border:1px solid #ddd6fe;margin-bottom:18px;font-size:13px;color:#4c1d95;">
                <strong>Ketentuan Pengerjaan Quiz:</strong>
                <ul style="margin:6px 0 0 18px;line-height:1.7;">
                  <li>Jumlah soal: <strong>${totalQ} Soal Pilihan Ganda</strong> (ditampilkan <strong>1 soal per layar</strong>).</li>
                  <li>Gunakan tombol <strong>Skip Soal</strong> jika ingin melewati soal terlebih dahulu.</li>
                  <li><strong>Anti-AI & Anti-Screenshot (HP & Laptop):</strong> Jika Anda mengambil tangkapan layar atau berpindah tab/aplikasi saat soal tampil, soal tersebut otomatis <strong>diganti dengan soal varian baru & dijauhkan ke akhir</strong>.</li>
                  <li>Durasi pengerjaan: <strong>${m.durationMinutes || 15} Menit</strong>.</li>
                </ul>
              </div>

              ${expired
                ? `<button type="button" class="btn-submit-work expired-disabled" disabled>Batas Waktu Quiz Berakhir</button>`
                : `<button type="button" class="btn-submit-work" id="startQuizBtn" style="background:linear-gradient(135deg,#6d28d9 0%,#312e81 100%);">Mulai Quiz Sekarang (${m.durationMinutes || 15} Menit)</button>`
              }
            </article>
          `;

          const startBtn = document.getElementById('startQuizBtn');
          if (startBtn) {
            startBtn.addEventListener('click', () => {
              const shuffledSlots = shuffleUniquePerStudent(slots.map((s) => s.slotId), `${m.id}_initial_order`);
              const initVariants = {};
              shuffledSlots.forEach((sId, i) => {
                const slotDef = slots.find((s) => s.slotId === sId);
                const seedIdx = hashStringSeed(`${uniqueStudentSeed}::${sId}::${i}`) % slotDef.variants.length;
                initVariants[sId] = seedIdx;
              });

              const st = {
                started: true,
                submitted: false,
                slotOrder: shuffledSlots,
                variantMap: initVariants,
                currentPos: 0,
                answers: {},
                skipped: [],
                endTime: Date.now() + durationSec * 1000,
                score: 0,
                swapAlert: false
              };
              saveQuizState(m.id, st);
              renderDetailPage(m.id);
            });
          }
          return;
        }

        // 2. HALAMAN HASIL SETELAH QUIZ SELESAI DIKUMPULKAN
        if (qState.submitted) {
          enableQuizSecurity(false);
          const orderList = (qState.slotOrder && qState.slotOrder.length > 0)
            ? qState.slotOrder
            : slots.map((s) => s.slotId);

          const reviewHtml = orderList.map((sId, idx) => {
            const qObj = getActiveQuestionForSlot(sId, qState.variantMap);
            const userPick = qState.answers[sId] || '';
            const optionsHtml = qObj.shuffledOptions.map((opt, oIdx) => {
              const isSelected = userPick === opt.key;
              let stateClass = '';
              if (opt.key === qObj.correctKey) stateClass = 'correct-ans';
              else if (isSelected && opt.key !== qObj.correctKey) stateClass = 'wrong-ans';

              return `
                <div class="quiz-option-label ${stateClass}" style="cursor:default;">
                  <span class="quiz-opt-letter">${letters[oIdx]}</span>
                  <span class="quiz-opt-text">${opt.text}</span>
                </div>
              `;
            }).join('');

            return `
              <div class="quiz-q-card" style="margin-bottom:14px;">
                <div class="quiz-q-header">
                  <span class="quiz-q-num">Soal ${idx + 1} dari ${totalQ}</span>
                  <span style="font-size:12px;font-weight:700;color:${userPick === qObj.correctKey ? '#15803d' : '#b91c1c'};">
                    ${userPick === qObj.correctKey ? 'Jawaban Benar' : (userPick ? 'Jawaban Kurang Tepat' : 'Tidak Dijawab')}
                  </span>
                </div>
                <div class="quiz-q-text">${qObj.question}</div>
                <div class="quiz-options-list">${optionsHtml}</div>
              </div>
            `;
          }).join('');

          detailFeedStack.innerHTML = `
            <div class="quiz-score-banner">
              <div>
                <span style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.6px;color:#6d28d9;">Hasil Evaluasi Quiz</span>
                <h3 style="font-family:'Plus Jakarta Sans',sans-serif;font-size:18px;font-weight:800;color:#0b1f3a;margin-top:2px;">Seluruh Jawaban Telah Dikumpulkan</h3>
                <p style="font-size:12.5px;color:#475569;">Peserta: <strong>${savedName}</strong> (${rawAccountId})</p>
              </div>
              <div style="text-align:right;">
                <div style="font-size:11.5px;font-weight:600;color:#64748b;">Nilai Akhir</div>
                <div class="quiz-score-num">${qState.score} / 100</div>
              </div>
            </div>
            ${reviewHtml}
          `;
          return;
        }

        // 3. MODE PENGERJAAN AKTIF: TAMPILKAN 1 SOAL PER LAYAR
        enableQuizSecurity(true, m);

        if (!qState.slotOrder || qState.slotOrder.length === 0) {
          qState.slotOrder = slots.map((s) => s.slotId);
          saveQuizState(m.id, qState);
        }

        let curPos = typeof qState.currentPos === 'number' ? qState.currentPos : 0;
        if (curPos < 0 || curPos >= totalQ) curPos = 0;

        const currentSlotId = qState.slotOrder[curPos];
        const currentQuestion = getActiveQuestionForSlot(currentSlotId, qState.variantMap);
        const currentPick = qState.answers[currentSlotId] || '';
        const answeredCount = Object.keys(qState.answers).length;
        const remainingUnansweredCount = totalQ - answeredCount;
        const isLastRemainingQuestion = remainingUnansweredCount === 0 || (remainingUnansweredCount === 1 && !currentPick);
        const canSkip = remainingUnansweredCount > 1;
        const isPreviouslySkipped = (qState.skipped || []).includes(currentSlotId);

        const showSwapBanner = Boolean(qState.swapAlert);
        if (showSwapBanner) {
          qState.swapAlert = false;
          saveQuizState(m.id, qState);
        }

        const stepDotsHtml = qState.slotOrder.map((sId, idx) => {
          let cls = '';
          if (idx === curPos) cls = 'current';
          else if (qState.answers[sId]) cls = 'answered';
          else if ((qState.skipped || []).includes(sId)) cls = 'skipped';
          return `<span class="q-step-dot ${cls}">${idx + 1}</span>`;
        }).join('');

        function buildDynamicWatermarks() {
          const nowStr = new Date().toLocaleTimeString('id-ID', { hour12: false });
          return Array.from({ length: 18 })
            .map(() => `<span class="quiz-watermark-text">${savedName} · ${rawAccountId} · ${nowStr}</span>`)
            .join('');
        }

        const optionsHtml = currentQuestion.shuffledOptions.map((opt, oIdx) => {
          const isSelected = currentPick === opt.key;
          return `
            <label class="quiz-option-label ${isSelected ? 'selected' : ''}">
              <input type="radio" name="active_quiz_opt" value="${opt.key}" ${isSelected ? 'checked' : ''}>
              <span class="quiz-opt-letter">${letters[oIdx]}</span>
              <span class="quiz-opt-text">${opt.text}</span>
            </label>
          `;
        }).join('');

        detailFeedStack.innerHTML = `
          <div class="quiz-shield-container" id="quizShieldArea">
            <div class="quiz-sticky-bar">
              <div class="quiz-timer-box">
                <span style="font-size:12.5px;font-weight:600;color:rgba(255,255,255,0.85);">Sisa Waktu:</span>
                <span class="quiz-timer-badge" id="quizCountdownDisplay">--:--</span>
              </div>
              <div class="quiz-progress-pills" title="Indikator nomor soal">
                ${stepDotsHtml}
              </div>
            </div>

            ${showSwapBanner ? `
              <div class="quiz-swap-notice">
                <span>Soal sebelumnya telah dipindahkan ke urutan akhir dan diganti soal baru karena terdeteksi keluar layar / screenshot.</span>
              </div>
            ` : ''}

            <div class="quiz-q-card">
              <div class="quiz-watermark-layer" id="dynamicWatermarkLayer">${buildDynamicWatermarks()}</div>

              <div class="quiz-q-header">
                <span class="quiz-q-num">Soal ${curPos + 1} dari ${totalQ}</span>
                ${isPreviouslySkipped ? `<span class="quiz-skipped-tag">Soal yang Dilewati / Diacak Ulang</span>` : `<span style="font-size:12px;color:#64748b;">Terjawab: <strong>${answeredCount}/${totalQ}</strong></span>`}
              </div>

              <div class="quiz-q-text">${currentQuestion.question}</div>

              <div class="quiz-options-list">${optionsHtml}</div>

              <div class="quiz-nav-actions">
                <button type="button" class="btn-skip-soal" id="skipQuestionBtn" ${!canSkip ? 'disabled title="Tidak ada soal lain untuk dilewati"' : ''}>
                  Lewati / Skip Soal Ini
                </button>

                <button type="button" class="btn-next-soal" id="nextOrFinishBtn" ${!currentPick ? 'disabled' : ''}>
                  ${isLastRemainingQuestion ? 'Selesai & Kumpulkan Quiz' : 'Simpan & Lanjut Soal Berikutnya'}
                </button>
              </div>
            </div>
          </div>
        `;

        const nextOrFinishBtn = document.getElementById('nextOrFinishBtn');
        detailFeedStack.querySelectorAll('input[name="active_quiz_opt"]').forEach((radio) => {
          radio.addEventListener('change', () => {
            const st = getQuizState(m.id);
            st.answers[currentSlotId] = radio.value;
            st.skipped = (st.skipped || []).filter((id) => id !== currentSlotId);
            saveQuizState(m.id, st);

            detailFeedStack.querySelectorAll('.quiz-option-label').forEach((lbl) => lbl.classList.remove('selected'));
            radio.closest('.quiz-option-label').classList.add('selected');
            nextOrFinishBtn.disabled = false;
          });
        });

        const skipBtn = document.getElementById('skipQuestionBtn');
        if (skipBtn && canSkip) {
          skipBtn.addEventListener('click', () => {
            const st = getQuizState(m.id);
            if (!st.answers[currentSlotId] && !(st.skipped || []).includes(currentSlotId)) {
              st.skipped = [...(st.skipped || []), currentSlotId];
            }
            const nextPos = findNextUnansweredPos(curPos, st);
            if (nextPos !== -1) {
              st.currentPos = nextPos;
              saveQuizState(m.id, st);
              renderDetailPage(m.id);
            }
          });
        }

        nextOrFinishBtn.addEventListener('click', () => {
          const st = getQuizState(m.id);
          if (!st.answers[currentSlotId]) return;

          const nextPos = findNextUnansweredPos(curPos, st);
          if (nextPos === -1) {
            submitQuizNow();
          } else {
            st.currentPos = nextPos;
            saveQuizState(m.id, st);
            renderDetailPage(m.id);
          }
        });

        const timerEl = document.getElementById('quizCountdownDisplay');
        const wmLayerEl = document.getElementById('dynamicWatermarkLayer');
        function tickTimer() {
          const st = getQuizState(m.id);
          if (!st.endTime || st.submitted) {
            stopQuizTimer();
            return;
          }
          if (wmLayerEl) {
            wmLayerEl.innerHTML = buildDynamicWatermarks();
          }
          const remainingMs = st.endTime - Date.now();
          if (remainingMs <= 0) {
            if (timerEl) timerEl.textContent = '00:00';
            submitQuizNow();
            return;
          }
          const totalSec = Math.ceil(remainingMs / 1000);
          const mins = String(Math.floor(totalSec / 60)).padStart(2, '0');
          const secs = String(totalSec % 60).padStart(2, '0');
          if (timerEl) {
            timerEl.textContent = `${mins}:${secs}`;
            if (totalSec <= 120) timerEl.classList.add('warning');
          }
        }

        tickTimer();
        stopQuizTimer();
        quizCountdownInterval = setInterval(tickTimer, 1000);
      }

      // =====================================================================
      // VIEW 2: HALAMAN KHUSUS ITEM YANG DIKLIK
      // =====================================================================
      function renderDetailPage(meetingId) {
        const m = activeCourse.meetings.find((item) => item.id === meetingId);
        if (!m) {
          renderListPage();
          return;
        }

        stopQuizTimer();
        currentMeetingId = m.id;
        const isLate = m.category === 'keterlambatan';
        const isQuiz = m.category === 'quiz';
        const expired = isDeadlinePassed(m);

        document.title = `${m.badgeLabel} - ${activeCourse.name} | LMS POLTEK CWE`;
        heroClassBadge.textContent = `${activeCourse.name.toUpperCase()} · ${m.badgeLabel.toUpperCase()}`;
        heroCourseTitle.textContent = m.title;
        heroCourseDesc.textContent = isLate
          ? `Slot keterlambatan dibuka dosen untuk pengumpulan susulan sebelum masa berakhir.`
          : `Diupload ${m.uploadedDate} · Berakhir ${m.deadline}`;
        heroLecturerName.textContent = activeCourse.lecturer;
        heroStudentCount.textContent = activeCourse.students;

        listWrapper.style.display = 'none';
        detailView.style.display = 'block';

        if (isQuiz) {
          renderQuizDetail(m, expired);
          return;
        }

        enableQuizSecurity(false);
        detailClassGrid.classList.remove('single-col-quiz');
        detailView.classList.add('has-fixed-panel');
        detailSubmissionPanel.style.display = 'block';

        const subState = getSubmissionState(m.id);
        const answers = getAnswers(m.id);

        const attachmentsHtml = (m.attachments || []).map((att) => `
          <a href="${att.url}" target="_blank" rel="noopener" class="lec-file-chip">
            <img class="google-app-logo" src="${googleIcons[att.type]}" alt="${att.type}">
            <div class="lec-file-info">
              <b>${att.name}</b>
              <small>${att.sub}</small>
            </div>
          </a>
        `).join('');

        const answersHtml = answers.map((ans) => `
          <div class="answer-item">
            <b>${ans.author}</b> · <small style="color:#64748b;">${ans.time}</small>
            <div style="margin-top:3px;">${ans.text}</div>
          </div>
        `).join('');

        detailFeedStack.innerHTML = `
          <article class="feed-card ${isLate ? 'late-card' : ''}">
            <div class="feed-header">
              <div class="feed-title-wrap">
                <h3>${m.taskTitle}</h3>
                <small>Diposting ${m.uploadedDate} oleh ${activeCourse.lecturer} · Berakhir: ${m.deadline}</small>
              </div>
              <span class="feed-type-pill ${isLate ? 'late' : ''}">${m.badgeLabel}</span>
            </div>
            <div class="feed-body">${m.taskDesc}</div>
            ${attachmentsHtml ? `<div class="lecturer-attachments">${attachmentsHtml}</div>` : ''}
            ${m.hasDiscussionForm ? `
              <div class="question-box" style="margin-top:14px;">
                <div class="answer-list">${answersHtml}</div>
                <form class="question-input-row" id="activeQuestionForm">
                  <input type="text" class="question-input" placeholder="${expired ? 'Waktu diskusi telah berakhir' : 'Tulis tanggapan atau jawaban diskusi Anda...'}" ${expired ? 'disabled' : 'required'}>
                  <button type="submit" class="btn-primary-sm" ${expired ? 'disabled' : ''}>Kirim Jawaban</button>
                </form>
              </div>
            ` : ''}
          </article>
        `;

        const studentItemsHtml = subState.items.length === 0
          ? `<div class="empty-attach-box">${expired && !subState.submitted ? 'Tidak ada tugas yang dikumpulkan sebelum batas waktu.' : 'Belum ada file atau tautan yang dilampirkan.'}</div>`
          : `<div class="attached-items-list">` + subState.items.map((item, idx) => `
              <div class="attached-item">
                <a href="${item.url || '#'}" ${item.url ? 'target="_blank" rel="noopener"' : ''} class="attached-item-left" style="text-decoration:none;flex:1;">
                  ${renderAttachmentLeading(item)}
                  <div class="att-meta">
                    <b>${item.name}</b>
                    <small>${item.subtitle}</small>
                  </div>
                </a>
                ${(!subState.submitted && !expired) ? `<button type="button" class="att-remove-btn" data-remove-idx="${idx}" title="Hapus lampiran">✕</button>` : ''}
              </div>
            `).join('') + `</div>`;

        let statusBadgeText = 'Ditugaskan';
        let statusBadgeClass = '';
        if (subState.submitted) {
          statusBadgeText = 'Diserahkan';
          statusBadgeClass = 'submitted';
        } else if (expired) {
          statusBadgeText = 'Waktu Habis';
          statusBadgeClass = 'expired';
        } else if (isLate) {
          statusBadgeText = 'Susulan';
        }

        let submitBtnText = subState.items.length > 0 ? 'Serahkan Tugas' : 'Tandai Selesai';
        let submitBtnClass = '';
        let submitBtnDisabled = false;

        if (expired) {
          submitBtnText = subState.submitted ? 'Sudah Diserahkan (Terkunci)' : 'Batas Waktu Berakhir';
          submitBtnClass = 'expired-disabled';
          submitBtnDisabled = true;
        } else if (subState.submitted) {
          submitBtnText = 'Batalkan Pengiriman';
          submitBtnClass = 'unsubmit';
        }

        detailSubmissionPanel.innerHTML = `
          <div class="sub-panel-header">
            <h2>Tugas Anda</h2>
            <span class="sub-status-pill ${statusBadgeClass}">
              ${statusBadgeText}
            </span>
          </div>
          <p class="sub-task-caption">${m.taskTitle}</p>
          <div class="sub-deadline-box ${expired ? 'expired' : ''}">
            <span>${expired ? 'Masa pengumpulan berakhir pada:' : 'Batas akhir pengumpulan:'} <strong>${m.deadline}</strong></span>
          </div>

          ${studentItemsHtml}

          ${(!subState.submitted && !expired) ? `
            <div class="add-create-wrapper">
              <button type="button" class="btn-add-create" id="toggleAddMenuBtn">
                <span>+ Tambah atau buat</span>
              </button>

              <div class="add-create-menu" id="addCreateMenu">
                <div class="menu-group-title">Lampirkan dari</div>
                <button type="button" class="menu-option" data-action="drive">
                  <img src="${googleIcons.drive}" alt="Google Drive">
                  <span>Google Drive</span>
                </button>
                <button type="button" class="menu-option" data-action="link">
                  <span class="menu-tag">URL</span>
                  <span>Link / Tautan</span>
                </button>
                <button type="button" class="menu-option" data-action="file">
                  <span class="menu-tag">FILE</span>
                  <span>Upload File dari Perangkat</span>
                </button>

                <div class="menu-divider"></div>
                <div class="menu-group-title">Buat baru (Google Workspace)</div>

                <button type="button" class="menu-option" data-action="create-docs">
                  <img src="${googleIcons.docs}" alt="Google Docs">
                  <span>Google Dokumen</span>
                </button>
                <button type="button" class="menu-option" data-action="create-sheets">
                  <img src="${googleIcons.sheets}" alt="Google Sheets">
                  <span>Google Spreadsheet</span>
                </button>
                <button type="button" class="menu-option" data-action="create-slides">
                  <img src="${googleIcons.slides}" alt="Google Slides">
                  <span>Google Slide</span>
                </button>
              </div>
            </div>
          ` : ''}

          <button type="button" class="btn-submit-work ${submitBtnClass}" id="submitWorkBtn" ${submitBtnDisabled ? 'disabled' : ''}>
            ${submitBtnText}
          </button>
        `;

        const qForm = document.getElementById('activeQuestionForm');
        if (qForm && !expired) {
          qForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = qForm.querySelector('.question-input');
            const text = input.value.trim();
            if (!text) return;
            const list = getAnswers(m.id);
            list.push({ author: savedName, time: 'Baru saja', text });
            saveAnswers(m.id, list);
          });
        }

        detailSubmissionPanel.querySelectorAll('[data-remove-idx]').forEach((btn) => {
          btn.addEventListener('click', () => {
            if (expired) return;
            const idx = Number(btn.dataset.removeIdx);
            const state = getSubmissionState(m.id);
            state.items.splice(idx, 1);
            saveSubmissionState(m.id, state);
          });
        });

        const toggleMenuBtn = document.getElementById('toggleAddMenuBtn');
        const addCreateMenu = document.getElementById('addCreateMenu');
        if (toggleMenuBtn && addCreateMenu) {
          toggleMenuBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            addCreateMenu.classList.toggle('open');
          });
        }

        detailSubmissionPanel.querySelectorAll('.menu-option').forEach((opt) => {
          opt.addEventListener('click', () => {
            if (expired) return;
            const action = opt.dataset.action;
            if (addCreateMenu) addCreateMenu.classList.remove('open');

            if (action === 'file') {
              localFileInput.click();
            } else if (action === 'link') {
              openModal('link');
            } else if (action === 'drive') {
              openModal('drive');
            } else if (action === 'create-docs') {
              const state = getSubmissionState(m.id);
              state.items.push({
                type: 'docs',
                name: `${savedName} - Laporan ${m.badgeLabel}`,
                subtitle: 'Google Dokumen',
                url: 'https://docs.google.com/document/create'
              });
              saveSubmissionState(m.id, state);
              window.open('https://docs.google.com/document/create', '_blank', 'noopener');
            } else if (action === 'create-sheets') {
              const state = getSubmissionState(m.id);
              state.items.push({
                type: 'sheets',
                name: `${savedName} - Spreadsheet ${m.badgeLabel}`,
                subtitle: 'Google Spreadsheet',
                url: 'https://docs.google.com/spreadsheets/create'
              });
              saveSubmissionState(m.id, state);
              window.open('https://docs.google.com/spreadsheets/create', '_blank', 'noopener');
            } else if (action === 'create-slides') {
              const state = getSubmissionState(m.id);
              state.items.push({
                type: 'slides',
                name: `${savedName} - Presentasi ${m.badgeLabel}`,
                subtitle: 'Google Slide',
                url: 'https://docs.google.com/presentation/create'
              });
              saveSubmissionState(m.id, state);
              window.open('https://docs.google.com/presentation/create', '_blank', 'noopener');
            }
          });
        });

        const submitWorkBtn = document.getElementById('submitWorkBtn');
        if (submitWorkBtn && !expired) {
          submitWorkBtn.addEventListener('click', () => {
            const state = getSubmissionState(m.id);
            state.submitted = !state.submitted;
            saveSubmissionState(m.id, state);
          });
        }
      }

      // EVENT 1 TOMBOL DROPDOWN SORTIR & FILTER
      sortTriggerBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        sortDropdownMenu.classList.toggle('open');
      });

      sortDropdownMenu.querySelectorAll('[data-sort-order]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeSortOrder = btn.dataset.sortOrder;
          sortDropdownMenu.querySelectorAll('[data-sort-order]').forEach((b) => {
            const isSel = b.dataset.sortOrder === activeSortOrder;
            b.classList.toggle('selected', isSel);
            b.querySelector('.sort-check').textContent = isSel ? '✓' : '';
          });
          sortDropdownMenu.classList.remove('open');
          renderListPage();
        });
      });

      sortDropdownMenu.querySelectorAll('[data-filter-cat]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeCategoryFilter = btn.dataset.filterCat;
          sortDropdownMenu.querySelectorAll('[data-filter-cat]').forEach((b) => {
            const isSel = b.dataset.filterCat === activeCategoryFilter;
            b.classList.toggle('selected', isSel);
            b.querySelector('.sort-check').textContent = isSel ? '✓' : '';
          });
          sortDropdownMenu.classList.remove('open');
          renderListPage();
        });
      });

      listView.addEventListener('click', (e) => {
        const cardBtn = e.target.closest('[data-open-mid]');
        if (!cardBtn) return;
        const mid = cardBtn.dataset.openMid;
        updateUrlParam(mid);
        renderDetailPage(mid);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });

      document.getElementById('backToMeetingsBtn').addEventListener('click', () => {
        updateUrlParam(null);
        renderListPage();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });

      window.addEventListener('popstate', () => {
        const p = new URLSearchParams(window.location.search).get('pertemuan');
        if (p) {
          renderDetailPage(p);
        } else {
          renderListPage();
        }
      });

      document.addEventListener('click', () => {
        const menu = document.getElementById('addCreateMenu');
        if (menu) menu.classList.remove('open');
        sortDropdownMenu.classList.remove('open');
      });

      // MODAL LINK & GOOGLE DRIVE
      const modal = document.getElementById('attachmentModal');
      const modalTitle = document.getElementById('modalTitle');
      const modalDesc = document.getElementById('modalDesc');
      const modalGoogleIcon = document.getElementById('modalGoogleIcon');
      const linkFormSection = document.getElementById('linkFormSection');
      const drivePickerSection = document.getElementById('drivePickerSection');
      let currentModalMode = 'link';

      function openModal(mode) {
        currentModalMode = mode;
        if (mode === 'link') {
          modalGoogleIcon.style.display = 'none';
          modalTitle.textContent = 'Tambahkan Tautan / Link';
          modalDesc.textContent = 'Masukkan tautan dokumen, Google Drive, atau repository kode Anda.';
          linkFormSection.style.display = 'block';
          drivePickerSection.style.display = 'none';
          document.getElementById('linkTitleInput').value = '';
          document.getElementById('linkUrlInput').value = '';
        } else {
          modalGoogleIcon.style.display = 'block';
          modalTitle.textContent = 'Sisipkan dari Google Drive';
          modalDesc.textContent = 'Pilih file dari Google Drive Anda atau tempelkan tautan file Drive.';
          linkFormSection.style.display = 'none';
          drivePickerSection.style.display = 'block';
          document.getElementById('customDriveUrl').value = '';
        }
        modal.classList.add('open');
      }

      document.getElementById('closeModalBtn').addEventListener('click', () => modal.classList.remove('open'));

      document.querySelectorAll('.drive-item-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (!currentMeetingId) return;
          const state = getSubmissionState(currentMeetingId);
          state.items.push({
            type: btn.dataset.driveType,
            name: btn.dataset.driveName,
            subtitle: 'Google Drive',
            url: btn.dataset.driveUrl
          });
          modal.classList.remove('open');
          saveSubmissionState(currentMeetingId, state);
        });
      });

      document.getElementById('confirmModalBtn').addEventListener('click', () => {
        if (!currentMeetingId) return;
        const state = getSubmissionState(currentMeetingId);
        if (currentModalMode === 'link') {
          const title = document.getElementById('linkTitleInput').value.trim() || 'Tautan Tugas Mahasiswa';
          const url = document.getElementById('linkUrlInput').value.trim();
          if (!url) return;
          state.items.push({
            type: 'link',
            badge: 'LINK',
            name: title,
            subtitle: url,
            url
          });
        } else {
          const driveUrl = document.getElementById('customDriveUrl').value.trim();
          if (!driveUrl) return;
          state.items.push({
            type: 'drive',
            name: 'Lampiran Google Drive',
            subtitle: driveUrl,
            url: driveUrl
          });
        }
        modal.classList.remove('open');
        saveSubmissionState(currentMeetingId, state);
      });

      localFileInput.addEventListener('change', (e) => {
        if (!currentMeetingId) return;
        const state = getSubmissionState(currentMeetingId);
        const files = Array.from(e.target.files || []);
        files.forEach((f) => {
          const sizeKB = Math.max(1, Math.round(f.size / 1024));
          const ext = (f.name.split('.').pop() || 'FILE').toUpperCase().slice(0, 4);
          state.items.push({
            type: 'file',
            badge: ext,
            name: f.name,
            subtitle: `File Perangkat · ${sizeKB} KB`,
            url: URL.createObjectURL(f)
          });
        });
        localFileInput.value = '';
        saveSubmissionState(currentMeetingId, state);
      });

      if (initialMeetingId) {
        renderDetailPage(initialMeetingId);
      } else {
        renderListPage();
      }

      setTimeout(() => document.body.classList.remove('is-loading'), 420);
    });

    (function () {
      const CUSTOM_CLASSES_KEY = 'lms_custom_classes_v1';
      const CLASS_ITEMS_KEY = 'lms_class_items_v1';
      const QUIZ_SUBMISSIONS_KEY = 'lms_quiz_submissions_v1';

      function readArray(key) {
        try {
          const val = JSON.parse(localStorage.getItem(key) || '[]');
          return Array.isArray(val) ? val : [];
        } catch (_) {
          return [];
        }
      }

      function readObject(key) {
        try {
          const val = JSON.parse(localStorage.getItem(key) || '{}');
          return val && typeof val === 'object' ? val : {};
        } catch (_) {
          return {};
        }
      }

      const kelasId = new URLSearchParams(window.location.search).get('kelasId') || '2';
      const itemsStore = readObject(CLASS_ITEMS_KEY);
      const allSyncedItems = Array.isArray(itemsStore[kelasId]) ? itemsStore[kelasId] : [];

      function formatDeadline(isoVal, fallback) {
        if (!isoVal) return fallback || 'Tanpa batas waktu';
        const dt = new Date(isoVal);
        if (Number.isNaN(dt.getTime())) return isoVal;
        const bulan = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
        const tgl = String(dt.getDate()).padStart(2, '0');
        const bln = bulan[dt.getMonth()];
        const thn = dt.getFullYear();
        const jam = String(dt.getHours()).padStart(2, '0');
        const mnt = String(dt.getMinutes()).padStart(2, '0');
        return `Berakhir: ${tgl} ${bln} ${thn}, ${jam}:${mnt} WIB`;
      }

      function ensureStudentViewerModal() {
        if (document.getElementById('mhsContentModal')) return;

        const modal = document.createElement('div');
        modal.id = 'mhsContentModal';
        modal.style.cssText = [
          'position:fixed', 'inset:0', 'z-index:9999', 'display:none',
          'align-items:center', 'justify-content:center', 'padding:20px',
          'background:rgba(11,31,58,0.62)', 'backdrop-filter:blur(4px)', 'overflow-y:auto'
        ].join(';');

        modal.innerHTML = `
          <div id="mhsModalCard" style="width:100%;max-width:740px;max-height:88vh;overflow-y:auto;background:#ffffff;color:#0f172a;border-radius:18px;padding:24px 26px;box-shadow:0 24px 48px rgba(15,23,42,0.28);font-family:'Inter',sans-serif;margin:auto;">
            <div id="mhsModalBody"></div>
          </div>
        `;
        document.body.appendChild(modal);
      }

      let activeTimerInterval = null;

      function closeStudentModal() {
        if (activeTimerInterval) {
          clearInterval(activeTimerInterval);
          activeTimerInterval = null;
        }
        const modal = document.getElementById('mhsContentModal');
        if (modal) modal.style.display = 'none';
      }

      function openItemDetailOrQuiz(targetKelasId, item) {
        ensureStudentViewerModal();
        const modal = document.getElementById('mhsContentModal');
        const body = document.getElementById('mhsModalBody');
        if (!modal || !body) return;

        if (activeTimerInterval) {
          clearInterval(activeTimerInterval);
          activeTimerInterval = null;
        }

        const typeLower = String(item.type || '').toLowerCase();

        // 1. JIKA ITEM ADALAH QUIZ -> BUKA LAYAR PENGERJAAN QUIZ
        if (typeLower === 'quiz') {
          const cfg = item.quizConfig || {};
          const questions = Array.isArray(cfg.questions) ? cfg.questions : [];
          const durationMin = parseInt(cfg.durationMinutes, 10) || 0;
          const showPoints = cfg.showPoints !== 'hide';
          const showScoreAfter = cfg.showScoreAfter !== 'hide';

          const subs = readObject(QUIZ_SUBMISSIONS_KEY);
          const subKey = `${targetKelasId}_${item.id}`;
          const existingSub = subs[subKey];

          if (existingSub) {
            body.innerHTML = `
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
                <span style="padding:4px 11px;border-radius:8px;background:#f3e8ff;color:#7e22ce;font-size:12px;font-weight:700;">Quiz Selesai</span>
                <button type="button" id="mhsCloseModalBtn" style="border:none;background:#f1f5f9;color:#334155;padding:6px 12px;border-radius:8px;font-weight:600;cursor:pointer;">Tutup</button>
              </div>
              <h2 style="font-family:'Plus Jakarta Sans',sans-serif;font-size:21px;font-weight:800;color:#0b1f3a;margin-bottom:6px;">${item.title}</h2>
              <p style="font-size:13px;color:#64748b;margin-bottom:18px;">Anda sudah mengumpulkan jawaban pada ${existingSub.submittedAt}.</p>
              ${showScoreAfter ? `
                <div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:14px;padding:18px;margin-bottom:16px;">
                  <div style="font-size:12px;font-weight:700;color:#1d4ed8;text-transform:uppercase;">Nilai Pilihan Ganda Anda</div>
                  <div style="font-family:'Plus Jakarta Sans',sans-serif;font-size:32px;font-weight:800;color:#0b1f3a;margin-top:4px;">${existingSub.earnedPoints} / ${existingSub.maxAutoPoints} Poin</div>
                  ${existingSub.hasEssay ? '<div style="font-size:12px;color:#475569;margin-top:4px;">*Soal esai akan ditambahkan setelah dikoreksi dosen.</div>' : ''}
                </div>
              ` : `
                <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:16px;font-size:13px;color:#475569;">
                  Jawaban Anda telah tersimpan. Dosen menyembunyikan nilai otomatis sampai proses koreksi selesai.
                </div>
              `}
            `;
            modal.style.display = 'flex';
            document.getElementById('mhsCloseModalBtn')?.addEventListener('click', closeStudentModal);
            return;
          }

          if (!questions.length) {
            body.innerHTML = `
              <h3 style="font-size:18px;font-weight:800;margin-bottom:8px;">${item.title}</h3>
              <p style="font-size:13.5px;color:#64748b;margin-bottom:16px;">Dosen belum menambahkan butir soal pada quiz ini.</p>
              <button type="button" id="mhsCloseModalBtn" style="border:none;background:#1d4ed8;color:#fff;padding:9px 16px;border-radius:9px;font-weight:600;cursor:pointer;">Tutup</button>
            `;
            modal.style.display = 'flex';
            document.getElementById('mhsCloseModalBtn')?.addEventListener('click', closeStudentModal);
            return;
          }

          body.innerHTML = `
            <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;padding-bottom:14px;border-bottom:1px solid #e2e8f0;margin-bottom:16px;">
              <div>
                <span style="padding:4px 10px;border-radius:7px;background:#f3e8ff;color:#7e22ce;font-size:11.5px;font-weight:700;">QUIZ AKTIF</span>
                <h2 style="font-family:'Plus Jakarta Sans',sans-serif;font-size:20px;font-weight:800;color:#0b1f3a;margin-top:6px;">${item.title}</h2>
                ${item.description ? `<p style="font-size:13px;color:#475569;margin-top:4px;">${item.description}</p>` : ''}
              </div>
              <div style="display:flex;align-items:center;gap:10px;">
                ${durationMin > 0 ? `
                  <div id="mhsQuizTimerBox" style="padding:8px 14px;border-radius:10px;background:#fef2f2;border:1px solid #fecaca;color:#dc2626;font-family:'Plus Jakarta Sans',sans-serif;font-size:14px;font-weight:800;">
                    Sisa Waktu: <span id="mhsQuizTimerText">${String(durationMin).padStart(2, '0')}:00</span>
                  </div>
                ` : ''}
                <button type="button" id="mhsCloseModalBtn" style="border:1px solid #e2e8f0;background:#fff;color:#475569;padding:8px 12px;border-radius:9px;font-size:12.5px;font-weight:600;cursor:pointer;">Keluar</button>
              </div>
            </div>

            <form id="mhsQuizForm" style="display:flex;flex-direction:column;gap:16px;">
              ${questions.map((q, idx) => {
                const isMC = q.qType === 'multiple_choice';
                return `
                  <div style="border:1px solid #e2e8f0;border-left:4px solid #2563eb;border-radius:12px;padding:16px 18px;background:#ffffff;">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
                      <span style="font-size:12px;font-weight:700;color:#64748b;">Soal ${idx + 1} ${q.required ? '<span style="color:#dc2626;">*</span>' : ''}</span>
                      ${showPoints ? `<span style="padding:2px 9px;border-radius:999px;background:#eff6ff;color:#1d4ed8;font-size:11.5px;font-weight:700;">${q.points || 0} Poin</span>` : ''}
                    </div>
                    <div style="font-size:14.5px;font-weight:600;color:#0f172a;margin-bottom:12px;">${q.question}</div>
                    ${q.imageDataUrl ? `<img src="${q.imageDataUrl}" alt="Gambar Soal" style="max-height:180px;border-radius:8px;border:1px solid #e2e8f0;margin-bottom:12px;display:block;">` : ''}
                    ${isMC ? `
                      <div style="display:flex;flex-direction:column;gap:8px;">
                        ${(q.options || []).map((opt, oIdx) => `
                          <label style="display:flex;align-items:center;gap:10px;padding:9px 12px;border:1px solid #e2e8f0;border-radius:9px;cursor:pointer;font-size:13.5px;">
                            <input type="radio" name="ans_q_${idx}" value="${oIdx}" style="accent-color:#2563eb;width:16px;height:16px;">
                            <span>${opt}</span>
                          </label>
                        `).join('')}
                      </div>
                    ` : `
                      <textarea name="ans_q_${idx}" rows="3" placeholder="Tulis jawaban esai Anda di sini..." style="width:100%;padding:10px 12px;border:1.5px solid #cbd5e1;border-radius:9px;font-family:inherit;font-size:13.5px;"></textarea>
                    `}
                  </div>
                `;
              }).join('')}

              <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:6px;">
                <button type="submit" style="padding:11px 22px;border:none;border-radius:10px;background:linear-gradient(135deg,#2563eb 0%,#3b28cc 100%);color:#fff;font-size:13.5px;font-weight:700;cursor:pointer;">
                  Kumpulkan Jawaban Quiz
                </button>
              </div>
            </form>
          `;

          modal.style.display = 'flex';
          document.getElementById('mhsCloseModalBtn')?.addEventListener('click', closeStudentModal);

          const submitQuizAnswers = (isAutoTimeout) => {
            const form = document.getElementById('mhsQuizForm');
            if (!form) return;

            let earnedPoints = 0;
            let maxAutoPoints = 0;
            let hasEssay = false;

            for (let i = 0; i < questions.length; i++) {
              const q = questions[i];
              const pts = parseInt(q.points, 10) || 0;
              if (q.qType === 'multiple_choice') {
                maxAutoPoints += pts;
                const checked = form.querySelector(`input[name="ans_q_${i}"]:checked`);
                if (!isAutoTimeout && q.required && !checked) {
                  alert(`Soal nomor ${i + 1} wajib dijawab sebelum mengumpulkan.`);
                  return;
                }
                if (checked && parseInt(checked.value, 10) === parseInt(q.correctOptionIndex, 10)) {
                  earnedPoints += pts;
                }
              } else {
                hasEssay = true;
                const ta = form.querySelector(`textarea[name="ans_q_${i}"]`);
                if (!isAutoTimeout && q.required && (!ta || !ta.value.trim())) {
                  alert(`Soal esai nomor ${i + 1} wajib diisi.`);
                  return;
                }
              }
            }

            if (activeTimerInterval) {
              clearInterval(activeTimerInterval);
              activeTimerInterval = null;
            }

            const allSubs = readObject(QUIZ_SUBMISSIONS_KEY);
            allSubs[subKey] = {
              earnedPoints,
              maxAutoPoints,
              hasEssay,
              submittedAt: new Date().toLocaleString('id-ID')
            };
            localStorage.setItem(QUIZ_SUBMISSIONS_KEY, JSON.stringify(allSubs));

            applyDosenSyncToMahasiswa();
            openItemDetailOrQuiz(targetKelasId, item);
          };

          document.getElementById('mhsQuizForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            submitQuizAnswers(false);
          });

          if (durationMin > 0) {
            let remainingSec = durationMin * 60;
            const timerText = document.getElementById('mhsQuizTimerText');
            activeTimerInterval = setInterval(() => {
              remainingSec -= 1;
              if (remainingSec <= 0) {
                clearInterval(activeTimerInterval);
                activeTimerInterval = null;
                submitQuizAnswers(true);
                return;
              }
              const mm = String(Math.floor(remainingSec / 60)).padStart(2, '0');
              const ss = String(remainingSec % 60).padStart(2, '0');
              if (timerText) timerText.textContent = `${mm}:${ss}`;
            }, 1000);
          }

          return;
        }

        // 2. JIKA MODUL / DISKUSI / KETERLAMBATAN -> TAMPILKAN DETAIL
        const fileHtml = item.attachment && item.attachment.name
          ? (item.attachment.dataUrl
              ? `<a href="${item.attachment.dataUrl}" download="${item.attachment.name}" style="display:inline-flex;align-items:center;gap:8px;padding:10px 14px;border-radius:10px;background:#eff6ff;border:1px solid #bfdbfe;color:#1d4ed8;font-size:13px;font-weight:700;text-decoration:none;margin-top:12px;">📎 Unduh Lampiran: ${item.attachment.name}</a>`
              : `<div style="padding:10px 14px;border-radius:10px;background:#f8fafc;border:1px solid #e2e8f0;font-size:13px;margin-top:12px;">📎 Lampiran: <strong>${item.attachment.name}</strong></div>`)
          : '';

        body.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <span style="padding:4px 11px;border-radius:8px;background:#eff6ff;color:#1d4ed8;font-size:12px;font-weight:700;">${item.type || 'Materi'}</span>
            <button type="button" id="mhsCloseModalBtn" style="border:none;background:#f1f5f9;color:#334155;padding:6px 12px;border-radius:8px;font-weight:600;cursor:pointer;">Tutup</button>
          </div>
          <h2 style="font-family:'Plus Jakarta Sans',sans-serif;font-size:21px;font-weight:800;color:#0b1f3a;margin-bottom:6px;">${item.title}</h2>
          <div style="font-size:12.5px;color:#dc2626;font-weight:600;margin-bottom:14px;">${formatDeadline(item.deadlineRaw, item.note)}</div>
          <div style="font-size:14px;color:#334155;line-height:1.65;white-space:pre-line;background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:14px 16px;">
            ${item.description || 'Tidak ada deskripsi tambahan dari dosen.'}
          </div>
          ${fileHtml}
        `;
        modal.style.display = 'flex';
        document.getElementById('mhsCloseModalBtn')?.addEventListener('click', closeStudentModal);
      }

      function applyDosenSyncToMahasiswa() {
        const currentKelasId = new URLSearchParams(window.location.search).get('kelasId') || '2';

        const customClasses = readArray(CUSTOM_CLASSES_KEY);
        const activeClass = customClasses.find((c) => String(c.id) === String(currentKelasId));
        const latestItemsStore = readObject(CLASS_ITEMS_KEY);
        const dosenItems = Array.isArray(latestItemsStore[currentKelasId])
          ? latestItemsStore[currentKelasId]
          : allSyncedItems;

        if (activeClass) {
          const className = activeClass.name || 'Kelas';
          const teacherName = activeClass.teacher || 'Erwin Pebriansyah';
          const studentCount = parseInt(activeClass.students, 10) || 0;
          const rombel = activeClass.code || 'TRPL 2024';

          document.title = `${className} | LMS POLTEK CWE`;
          const heroCard =
            document.querySelector('.class-banner, .course-banner, .hero-banner, .banner-kelas, [class*="banner"]') ||
            document.querySelector('main');
          const h1 = heroCard ? heroCard.querySelector('h1') : document.querySelector('h1');
          if (h1) h1.textContent = className;

          if (heroCard) {
            heroCard.querySelectorAll('p, span, div, small, strong, b').forEach((el) => {
              if (el.children.length > 0) return;
              const txt = (el.textContent || '').trim();
              if (/laksmi anindyati/i.test(txt)) {
                el.textContent = teacherName;
              } else if (/\d+\s*mahasiswa\s*terdaftar/i.test(txt)) {
                el.textContent = `${studentCount} Mahasiswa Terdaftar`;
              } else if (/semester aktif/i.test(txt)) {
                el.textContent = `${rombel} · ${activeClass.courseCode || 'KELAS AKTIF'}`;
              }
            });
          }
        }

        if (!dosenItems.length) return;

        const sampleCard =
          document.querySelector('.pertemuan-card, .pertemuan-card-link, .task-card, .item-card, .assignment-card, .stream-item, [class*="pertemuan"], [class*="tugas-item"]');
        let listContainer = sampleCard ? sampleCard.parentElement : null;

        if (!listContainer) {
          const candidates = Array.from(document.querySelectorAll('main div, main section'));
          listContainer = candidates.find((el) => {
            const cards = Array.from(el.children).filter((ch) => /pertemuan|tugas|diskusi|quiz|keterlambatan|modul/i.test(ch.textContent || ''));
            return cards.length >= 2;
          }) || null;
        }

        if (!listContainer) return;

        Array.from(listContainer.children).forEach((child) => {
          if (child.id !== 'dosenSyncedStream') {
            child.style.display = 'none';
          }
        });

        let syncedBox = document.getElementById('dosenSyncedStream');
        if (!syncedBox) {
          syncedBox = document.createElement('div');
          syncedBox.id = 'dosenSyncedStream';
          syncedBox.style.cssText = 'display:flex;flex-direction:column;gap:12px;';
          listContainer.appendChild(syncedBox);
        }

        const subs = readObject(QUIZ_SUBMISSIONS_KEY);

        syncedBox.innerHTML = dosenItems.map((it, idx) => {
          const lower = String(it.type || 'Modul').toLowerCase();
          const pillStyle = lower === 'quiz'
            ? 'background:#f3e8ff;color:#7e22ce;'
            : lower === 'keterlambatan'
              ? 'background:#fee2e2;color:#dc2626;'
              : lower === 'diskusi'
                ? 'background:#ecfdf5;color:#059669;'
                : 'background:#eff6ff;color:#1d4ed8;';

          const isQuizDone = lower === 'quiz' && subs[`${currentKelasId}_${it.id}`];
          const actionLabel = lower === 'quiz'
            ? (isQuizDone ? 'Selesai ✓' : 'Kerjakan Quiz →')
            : 'Buka →';

          return `
            <div class="mhs-clickable-item" data-item-idx="${idx}" style="background:#ffffff;border:1px solid #e2e8f0;border-radius:14px;padding:18px 22px;display:flex;align-items:center;justify-content:space-between;gap:16px;box-shadow:0 2px 8px rgba(15,23,42,0.03);cursor:pointer;transition:transform 0.18s ease,box-shadow 0.18s ease;">
              <div style="display:flex;align-items:center;gap:14px;min-width:0;">
                <span style="padding:5px 11px;border-radius:8px;font-size:11.5px;font-weight:700;white-space:nowrap;${pillStyle}">
                  ${it.type || 'Modul'}
                </span>
                <div style="min-width:0;">
                  <div style="font-family:'Plus Jakarta Sans',sans-serif;font-size:15px;font-weight:700;color:#0b1f3a;">
                    ${it.title}
                  </div>
                  <div style="font-size:12px;color:#64748b;margin-top:2px;">
                    ${formatDeadline(it.deadlineRaw, it.note)}
                  </div>
                </div>
              </div>
              <span style="padding:5px 13px;border-radius:999px;background:#eff6ff;color:#1d4ed8;font-size:12px;font-weight:700;white-space:nowrap;">
                ${actionLabel}
              </span>
            </div>
          `;
        }).join('');

        syncedBox.querySelectorAll('.mhs-clickable-item').forEach((card) => {
          card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-2px)';
            card.style.boxShadow = '0 8px 20px rgba(15,23,42,0.07)';
          });
          card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
            card.style.boxShadow = '0 2px 8px rgba(15,23,42,0.03)';
          });
          card.addEventListener('click', () => {
            const idx = parseInt(card.getAttribute('data-item-idx'), 10);
            const targetItem = dosenItems[idx];
            if (targetItem) openItemDetailOrQuiz(currentKelasId, targetItem);
          });
        });

        document.querySelectorAll('span, p, div, small').forEach((el) => {
          if (el.children.length === 0 && /menampilkan\s+\d+\s+daftar/i.test((el.textContent || '').trim())) {
            el.textContent = `Menampilkan ${dosenItems.length} daftar`;
          }
        });
      }

      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', applyDosenSyncToMahasiswa);
      } else {
        applyDosenSyncToMahasiswa();
      }

      window.addEventListener('storage', (e) => {
        if (e.key === CUSTOM_CLASSES_KEY || e.key === CLASS_ITEMS_KEY || e.key === QUIZ_SUBMISSIONS_KEY) {
          applyDosenSyncToMahasiswa();
        }
      });
    })();