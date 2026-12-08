/**
 * ═══════════════════════════════════════════════════════════════
 * DATA SERTIFIKAT — Rizky Eka Ferdiansyah
 * ═══════════════════════════════════════════════════════════════
 *
 * FIELD LENGKAP (semua field opsional KECUALI yang bertanda *)
 *
 *   id*           — ID unik, lanjutkan urutan
 *   title*        — Nama lengkap sertifikat / piagam
 *   issuer*       — Lembaga / organisasi penerbit
 *   date*         — Bulan + Tahun (contoh: "Mar 2022")
 *   category*     — Kategori untuk filter (bebas, konsisten)
 *   description*  — Keterangan singkat (~1-2 kalimat)
 *   file*         — Path gambar (.jpg/.png/.webp) atau PDF (.pdf)
 *                   Simpan ke: assets/certificates/
 *   credentialUrl — Link verifikasi online (kosongkan "" jika tidak ada)
 *
 *   -- FIELD TAMBAHAN untuk Kepanitiaan & Kepengurusan --
 *   type          — Jenis sertifikat:
 *                   "Kompetensi" | "Kepanitiaan" | "Kepengurusan"
 *                   | "Penghargaan" | "Keanggotaan"
 *                   (jika kosong/tidak ada → tidak ditampilkan)
 *   role          — Jabatan / peran / divisi
 *                   contoh: "Ketua OSIS", "Panitia Acara", "Anggota"
 *   organization  — Nama organisasi atau nama event
 *                   contoh: "HMP Informatika UPY", "Seminar Digital Marketing"
 *   period        — Periode atau tanggal pelaksanaan
 *                   contoh: "2021–2022", "15 Maret 2022"
 *
 * KATEGORI YANG SUDAH ADA:
 *   "Software Engineering" | "Web Dev" | "Mobile Dev"
 *   "Organisasi" | "Kepanitiaan" | "Penghargaan" | "Other"
 *   → Tambah kategori baru bebas, filter muncul otomatis.
 *
 * CARA MENAMBAH SERTIFIKAT BARU:
 * 1. Simpan file ke assets/certificates/
 * 2. Salin blok objek, tempelkan sebelum kurung ] penutup
 * 3. Isi field, pastikan koma antar objek sudah benar
 *    (objek TERAKHIR tidak perlu koma)
 * ═══════════════════════════════════════════════════════════════
 */

const CERTIFICATES = [

  /* ── KOMPETENSI / TEKNIS ─────────────────────────────────── */
  {
    id:            "cert-001",
    title:         "RevoU Tech Academy — Data & Software Engineering",
    issuer:        "PT Revolusi Cita Edukasi (RevoU) × Kampus Merdeka",
    date:          "Des 2023",
    category:      "Software Engineering",
    type:          "Kompetensi",
    role:          "Peserta Studi Independen Bersertifikat (MSIB)",
    organization:  "RevoU Tech Academy Batch 12",
    period:        "14 Agustus – 31 Desember 2023",
    description:   "Certificate of Completion — MSIB Kampus Merdeka. Final grade: 84/100 (A). Modul: Data Analytics, Python, SQL, Full-Stack Web Dev. No: CMP/12-23/6143103.",
    file:          "assets/certificates/msib-revou.pdf",
    credentialUrl: ""
  },
  {
    id:            "cert-002",
    title:         "Coding Camp — Full Stack Web Development",
    issuer:        "RevoU",
    date:          "Apr 2026",
    category:      "Web Dev",
    type:          "Kompetensi",
    role:          "Peserta",
    organization:  "RevoU Coding Camp",
    period:        "Apr 2026",
    description:   "Pelatihan intensif full-stack web development mencakup HTML, CSS, JavaScript, dan best practice industri modern.",
    file:          "assets/certificates/coding-camp-revou.pdf",
    credentialUrl: ""
  },
  {
    id:            "cert-003",
    title:         "Microsoft Excel for Warehouse Administration",
    issuer:        "AmanExcel",
    date:          "Nov 2026",
    category:      "Microsoft Office",
    type:          "Kompetensi",
    role:          "Peserta",
    organization:  "AmanExcel Online Class",
    period:        "17 November 2026",
    description:   "Pelatihan online Microsoft Excel for Warehouse Administration. Mempelajari proses administrasi gudang, manajemen database inventaris, pelacakan barang masuk/keluar, dan monitoring stok otomatis menggunakan Microsoft Excel. (2-Hour Training). No: 009/MEUAG/001/XI/2026.",
    file:          "assets/certificates/MS-excel-gudang.jpg",
    credentialUrl: ""
  },

  /* ── KEPENGURUSAN ────────────────────────────────────────── */
  {
    id:            "cert-004",
    title:         "Sertifikat Kepengurusan HMP Informatika",
    issuer:        "Universitas PGRI Yogyakarta",
    date:          "Agt 2022",
    category:      "Organisasi",
    type:          "Kepengurusan",
    role:          "Pengurus HMP Informatika",
    organization:  "HMP Informatika UPY",
    period:        "2021–2022",
    description:   "Sertifikat atas dedikasi sebagai Pengurus HMP Informatika Universitas PGRI Yogyakarta periode 2021–2022. No: A.048/TI/UPY/VIII/22.",
    file:          "assets/certificates/hmp-kepengurusan.jpg",
    credentialUrl: ""
  },
  {
    id:            "cert-005",
    title:         "Penghargaan Anggota OSIS — Ketua OSIS",
    issuer:        "SMA Islam Darussalam",
    date:          "Agt 2020",
    category:      "Organisasi",
    type:          "Kepengurusan",
    role:          "Ketua OSIS",
    organization:  "OSIS SMA Islam Darussalam",
    period:        "2020",
    description:   "Penghargaan sebagai Ketua OSIS SMA Islam Darussalam atas partisipasi dan kepemimpinan pada 17 Agustus 2020. Program Australia-Indonesia BRIDGE.",
    file:          "assets/certificates/osis-ketua.jpeg",
    credentialUrl: ""
  },
  {
    id:            "cert-006",
    title:         "Sertifikat Anggota IPNU — MAKESTA",
    issuer:        "Ikatan Pelajar Nahdlatul Ulama (IPNU)",
    date:          "Mar 2020",
    category:      "Organisasi",
    type:          "Keanggotaan",
    role:          "Anggota",
    organization:  "PC IPNU Kab. Ogan Komering Ilir",
    period:        "15 Maret 2020",
    description:   "Lulus Masa Kesetiaan Anggota (MAKESTA) IPNU dengan Predikat B. Pimpinan Cabang IPNU Kabupaten Ogan Komering Ilir. No: 314/08/mka/7354/III/20.",
    file:          "assets/certificates/ipnu-makesta.jpeg",
    credentialUrl: ""
  },

  /* ── KEPANITIAAN ─────────────────────────────────────────── */
  {
    id:            "cert-007",
    title:         "Panitia Seminar Digital Marketing",
    issuer:        "HMP Informatika — Universitas PGRI Yogyakarta",
    date:          "Mar 2022",
    category:      "Kepanitiaan",
    type:          "Kepanitiaan",
    role:          "Panitia",
    organization:  "Seminar Digital Marketing — \"Pemanfaatan Sosial Media Menjadi Peluang Bisnis\"",
    period:        "15 Maret 2022",
    description:   "Sertifikat atas partisipasi sebagai Panitia dalam Seminar Digital Marketing yang diselenggarakan HMP Informatika UPY. No: A.010/TI/UPY/III/22.",
    file:          "assets/certificates/panitia-seminar-digmark.jpg",
    credentialUrl: ""
  },
  {
    id:            "cert-009",
    title:         "Panitia Desain Grafis",
    issuer:        "HMP Informatika — Universitas PGRI Yogyakarta",
    date:          "Apr 2022",
    category:      "Kepanitiaan",
    type:          "Kepanitiaan",
    role:          "Panitia",
    organization:  "Seminar Desain Grafis — \"Pemanfaatan Sosial Media Menjadi Peluang Bisnis\"",
    period:        "15 Maret 2022",
    description:   "Sertifikat atas partisipasi sebagai Panitia dalam Seminar Digital Marketing yang diselenggarakan HMP Informatika UPY. No: A.010/TI/UPY/III/22.",
    file:          "assets/certificates/panitia-desain-grafis.jpg",
    credentialUrl: ""
  },
  /* ── BAHASA ──────────────────────────────────────────────── */
  {
    id:            "cert-010",
    title:         "English Proficiency Test (EPT)",
    issuer:        "PGRI University of Yogyakarta — Language Training Center",
    date:          "Agt 2024",
    category:      "Bahasa",
    type:          "Kompetensi",
    role:          "Peserta",
    organization:  "Language Training Center UPY",
    period:        "5 Agustus 2024",
    description:   "Certificate of Achievement EPT UPY. Overall Score: 620 (Listening 330, Reading 290). Berlaku hingga 5 Agustus 2026. No: 6708/PUSAT-B/EPT/VIII/2024.",
    file:          "assets/certificates/EPT.pdf",
    credentialUrl: ""
  },

  /* ── SEMINAR & KONFERENSI ─────────────────────────────────── */
  {
    id:            "cert-011",
    title:         "IDCamp Connect Roadshow — Solo",
    issuer:        "Indosat Ooredoo Hutchison Digital Camp (IDCamp)",
    date:          "Okt 2024",
    category:      "Seminar & Konferensi",
    type:          "Keanggotaan",
    role:          "Peserta",
    organization:  "IDCamp Connect Roadshow — Solo",
    period:        "18 Oktober 2024",
    description:   "Sertifikat Kehadiran atas partisipasi pada acara [Offline] IDCamp Connect Roadshow - Solo yang diselenggarakan oleh Indosat Ooredoo Hutchison Digital Camp.",
    file:          "assets/certificates/IDCamp Connect Roadshow.pdf",
    credentialUrl: ""
  },
  {
    id:            "cert-012",
    title:         "UPY-ICCCM International Conference on Information Technology and Engineering 2024",
    issuer:        "Universitas PGRI Yogyakarta × ICCCM",
    date:          "Okt 2024",
    category:      "Seminar & Konferensi",
    type:          "Keanggotaan",
    role:          "Peserta",
    organization:  "The UPY-ICCCM International Conference on Information Technology and Engineering 2024",
    period:        "29 Oktober 2024",
    description:   "Sertifikat kehadiran sebagai Participant pada konferensi internasional bertema \"Utilizing Artificial Intelligence Technology to Improve Efficiency and Productivity in Modern Society\". No: 099/LPPM-UPY/X/2024.",
    file:          "assets/certificates/SERTIF ICCM .pdf",
    credentialUrl: ""
  },

  /* ── KEMAHASISWAAN ───────────────────────────────────────── */
  {
    id:            "cert-013",
    title:         "Sertifikat Soft Skill UPY 2021",
    issuer:        "Universitas PGRI Yogyakarta",
    date:          "Nov 2021",
    category:      "Kemahasiswaan",
    type:          "Keanggotaan",
    role:          "Peserta",
    organization:  "Soft Skill UPY 2021",
    period:        "19–20 November 2021",
    description:   "Sertifikat atas partisipasi sebagai Peserta dalam acara Soft Skill dengan tema \"Regenerasi Tangguh yang Aktif dan Kreatif Menuju UPY APIK\". No: 4802/A/SOFTSKILL/XI/2021.",
    file:          "assets/certificates/SERTIFIKAT SOFTSKILL.pdf",
    credentialUrl: ""
  },
  {
    id:            "cert-014",
    title:         "Latihan Keterampilan Manajemen Mahasiswa Tingkat Dasar (LKKM-TD) 2021",
    issuer:        "Universitas PGRI Yogyakarta",
    date:          "Nov 2021",
    category:      "Kemahasiswaan",
    type:          "Keanggotaan",
    role:          "Peserta",
    organization:  "LKKM-TD UPY 2021",
    period:        "17–18 November 2021",
    description:   "Sertifikat atas partisipasi sebagai Peserta dalam LKKM-TD dengan tema \"Regenerasi Tangguh yang Aktif dan Kreatif Menuju UPY APIK\". No: 1601/A/LKKM-TD/XI/2021.",
    file:          "assets/certificates/Sertifikat LKKM-TD.pdf",
    credentialUrl: ""
  },

  /* ── PENGHARGAAN ─────────────────────────────────────────── */
  {
    id:            "cert-008",
    title:         "Juara II — Senior Under 68 Pemula Putra",
    issuer:        "HIPMI Cup 1 DIY × UTI Pro × World Taekwondo",
    date:          "Mar 2022",
    category:      "Penghargaan",
    type:          "Penghargaan",
    role:          "Atlet Taekwondo",
    organization:  "Kejuaraan Invitasi Taekwondo HIPMI Cup 1 DIY 2022",
    period:        "12–13 Maret 2022",
    description:   "Piagam Penghargaan Juara II Senior Under 68 Pemula Putra dalam Kejuaraan Invitasi Taekwondo HIPMI Cup 1 DIY di Taman Budaya Kulon Progo, Wates.",
    file:          "assets/certificates/taekwondo-juara2.jpeg",
    credentialUrl: ""
  }

];
