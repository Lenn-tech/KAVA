import type { SiteContent } from "@/lib/content";

const HEARTCARE_SCREEN = { width: 1080, height: 2340 } as const;

/**
 * Indonesian content.
 *
 * Same shape as the English file, so a missing translation fails type checking.
 * Product names, tool names, and the GitHub URL stay as-is; no facts are added
 * beyond what the English content states.
 */
export const idContent: SiteContent = {
  meta: {
    description:
      "KAVA adalah portofolio Valent, full-stack developer yang membangun produk digital berfokus layanan kesehatan — dari antarmuka hingga logika backend dan data di baliknya.",
    keywords: [
      "KAVA",
      "Valent",
      "Full-Stack Developer",
      "Flutter",
      "Firebase",
      "Next.js",
      "TypeScript",
      "Manajemen Informasi Kesehatan",
      "Portofolio",
    ],
  },

  hero: {
    role: "Full-Stack Developer",
    portfolioLabel: "Portofolio / 2026",
    title: {
      lead: "Sistem kompleks.",
      accent: "Pengalaman",
      accentAlt: "tanpa hambatan.",
    },
    description:
      "Saya membangun produk digital dari ujung ke ujung, dengan fokus pada alur kerja layanan kesehatan — antarmuka yang jelas, didukung data dan logika aplikasi yang andal.",
    primaryCta: "Jelajahi kemampuan",
    secondaryCta: "Lihat stack",
    focusLabel: "Area fokus",
    layers: ["Antarmuka", "Sistem", "Data", "Rilis"],
    scroll: "Gulir untuk menjelajah",
    footnote: "Full-stack / ujung ke ujung",
    headerTagline:
      "Produk digital yang cepat dan matang — dari antarmuka pertama hingga sistem di baliknya.",
  },

  systemCanvas: {
    systemMap: "Peta sistem",
    layersCore: "04 lapisan / 01 inti",
    profileMeta: "typed / full-stack",
    chipTitle: "Ujung ke ujung",
    chipSubtitle: "sesuai rancangan",
    codeLabel: "Cuplikan kode profil KAVA",
    nodes: {
      interface: "Antarmuka",
      systems: "Sistem",
      data: "Data",
      delivery: "Rilis",
    },
  },

  sections: {
    top: { label: "Ringkasan", navLabel: "Ringkasan" },
    about: { label: "Tentang Saya", navLabel: "Tentang" },
    capabilities: { label: "Kemampuan", navLabel: "Kemampuan" },
    projects: { label: "Proyek", navLabel: "Proyek" },
    "tech-stack": { label: "Teknologi", navLabel: "Stack" },
    experience: { label: "Pengalaman", navLabel: "Pengalaman" },
    contact: { label: "Kontak", navLabel: "Kontak" },
    stack: { label: "Stack Situs", navLabel: "Stack Situs" },
  },

  about: {
    heading: {
      lead: "Membangun dengan",
      accent: "niat dan ketelitian.",
    },
    intro: [
      "Saya Valent, full-stack developer dan mahasiswa semester enam Program Studi Manajemen Informasi Kesehatan di Politeknik Negeri Jember. Saya membangun produk dari ujung ke ujung — antarmuka yang digunakan orang, model data di baliknya, dan logika aplikasi yang menghubungkan keduanya.",
      "Pekerjaan saya berada di persimpangan antara operasional layanan kesehatan dan perangkat lunak. Saya peduli pada sistem yang jelas, rekam medis yang andal, dan antarmuka yang memudahkan pekerjaan sehari-hari.",
    ],
    principles: [
      {
        title: "Kejelasan dulu",
        description:
          "Saya menyederhanakan alur kerja yang kompleks sebelum menulis kode, agar produk tetap mudah dipahami oleh pengguna maupun pengembang berikutnya.",
      },
      {
        title: "Data yang konsisten",
        description:
          "Saya memodelkan data dan aturan akses dengan hati-hati, terutama ketika rekam medis, peran, dan izin harus tetap konsisten.",
      },
      {
        title: "Tuntas sampai akhir",
        description:
          "Saya memperhatikan detail yang membuat sebuah produk terasa selesai: tata letak responsif, interaksi yang aksesibel, dan perilaku yang dapat diprediksi.",
      },
    ],
    facts: [
      { label: "Studi", value: "Manajemen Informasi Kesehatan" },
      { label: "Semester", value: "Semester 6" },
      { label: "Fokus", value: "Pengembangan full-stack" },
    ],
    portrait: null,
    resume: null,
  },

  aboutCopy: {
    eyebrow: "Tentang saya",
    title: "Membangun dengan",
    accent: "niat dan ketelitian.",
    description:
      "Pengantar singkat tentang developer di balik KAVA — perspektif, prinsip, dan prioritas yang membentuk karya ini.",
    profileLabel: "Profil",
    profileMeta: "Full-stack / ujung ke ujung",
    glanceLabel: "Sekilas",
  },

  capabilities: {
    eyebrow: "Kemampuan",
    title: "Satu developer.",
    accent: "Semua lapisan.",
    description:
      "Praktik full-stack yang mencakup seluruh produk: antarmuka yang disentuh pengguna, sistem yang menopangnya, dan detail yang menjaga keandalannya.",
    tagsLabel: "area fokus",
    items: [
      {
        id: "interface",
        title: "Antarmuka",
        description:
          "Antarmuka responsif yang dibangun dengan Flutter dan Next.js, dengan tata letak, tipografi, dan interaksi yang tetap jelas di setiap layar.",
        tags: ["Flutter", "Next.js", "Aksesibilitas"],
      },
      {
        id: "systems",
        title: "Sistem",
        description:
          "Logika backend dan aliran data di Firebase — autentikasi, akses berbasis peran, aturan Firestore, dan Cloud Functions.",
        tags: ["Firebase", "Firestore", "Cloud Functions"],
      },
      {
        id: "delivery",
        title: "Rilis",
        description:
          "Tahap akhir sebuah build: menyambungkan fitur, memeriksa alur dari awal sampai akhir, dan menjaga basis kode tetap mudah dipahami.",
        tags: ["Git", "GitHub", "Ujung ke ujung"],
      },
    ],
  },

  projects: [
    {
      slug: "heartcare",
      status: "published",
      featured: true,
      order: 1,
      title: "HeartCare",
      tagline:
        "Skrining risiko kardiovaskular, rekam pasien, dan konsultasi dokter dalam satu aplikasi kesehatan.",
      summary:
        "Proyek tim akademik di Politeknik Negeri Jember yang menyatukan skrining kardiovaskular, rekam pasien, dan konsultasi dokter dalam satu aplikasi Flutter. Saya membangun backend Firebase dan logika inti aplikasinya.",
      projectType: "Proyek Tim Akademik",
      institution: "Politeknik Negeri Jember",
      role: "Pengembang Backend & Pengembang Inti Aplikasi",
      tech: [
        "Flutter",
        "Dart",
        "Firebase Authentication",
        "Cloud Firestore",
        "Firebase Cloud Functions",
        "Python",
        "Regresi Logistik",
        "CNN",
      ],
      highlights: [
        "Membangun logika backend Firebase, termasuk autentikasi dan akses berbasis peran untuk pasien dan dokter.",
        "Merancang data dan aturan keamanan Cloud Firestore serta mengimplementasikan Cloud Functions.",
        "Mengimplementasikan pemesanan dan penjadwalan dokter, siklus hidup chat konsultasi, dan pembatasan aksesnya.",
        "Mengintegrasikan model regresi logistik dan CNN yang sudah ada ke dalam alur skrining kardiovaskular.",
      ],
      cover: {
        src: "/images/projects/heartcare/welcome.png",
        alt: "Layar selamat datang HeartCare dengan logo HeartCare, pesan 'Jaga Detak Sehat Jantung Anda', serta pilihan untuk memulai atau membuat akun.",
        ...HEARTCARE_SCREEN,
      },
      links: { live: null, repo: null },
      sections: [
        {
          id: "context",
          heading: "Konteks",
          paragraphs: [
            "HeartCare adalah proyek tim akademik di Politeknik Negeri Jember. Produk ini menyatukan tiga alur: skrining risiko kardiovaskular, rekam pasien, dan konsultasi dengan dokter.",
            "Tujuannya adalah satu aplikasi Flutter tempat pasien dapat memeriksa risiko, menyimpan rekamannya di satu tempat, serta memesan dan mengelola konsultasi.",
          ],
        },
        {
          id: "approach",
          heading: "Pendekatan",
          paragraphs: [
            "Saya bekerja sebagai pengembang backend dan pengembang inti aplikasi. Fokus saya adalah lapisan Firebase dan logika aplikasi yang menghubungkan layar-layar ke lapisan tersebut.",
            "Autentikasi dan akses berbasis peran menentukan apa yang dapat dilihat dan dilakukan pasien maupun dokter. Aturan data dan keamanan Firestore menjaga rekam dan percakapan tetap pada pengguna yang tepat, sementara Cloud Functions menangani pekerjaan sisi server.",
          ],
          bullets: [
            "Firebase Authentication dengan akses berbasis peran untuk pasien dan dokter.",
            "Model data dan aturan keamanan Cloud Firestore untuk rekam, pemesanan, dan konsultasi.",
            "Cloud Functions untuk logika aplikasi sisi server.",
            "Pemesanan dan penjadwalan dokter, termasuk siklus hidup chat konsultasi dan pembatasan aksesnya.",
            "Integrasi model regresi logistik dan CNN yang sudah ada ke dalam alur skrining kardiovaskular.",
          ],
        },
        {
          id: "outcome",
          heading: "Hasil",
          paragraphs: [
            "Proyek ini menyatukan skrining, rekam pasien, dan konsultasi dokter dalam satu alur. Kontribusi saya adalah backend dan logika inti aplikasi di balik alur tersebut.",
            "Model AI/ML merupakan aset yang sudah ada dan diintegrasikan ke dalam aplikasi; proyek ini tidak mengembangkannya dari nol.",
            "Layar-layar di galeri menampilkan alur pasien dengan data demo sintetis; bukan rekam pasien nyata.",
          ],
        },
      ],
      gallery: [
        {
          id: "welcome",
          src: "/images/projects/heartcare/welcome.png",
          alt: "Layar selamat datang HeartCare dengan logo HeartCare, pesan 'Jaga Detak Sehat Jantung Anda', tiga ubin fitur, serta pilihan untuk memulai atau membuat akun.",
          title: "Layar selamat datang",
          caption:
            "Layar pembuka memperkenalkan fitur skrining, kardiologi, dan pengingat HeartCare, dengan tombol untuk memulai atau mendaftar akun baru.",
          ...HEARTCARE_SCREEN,
        },
        {
          id: "login",
          src: "/images/projects/heartcare/login.png",
          alt: "Layar masuk HeartCare dengan tab Masuk Pasien dan Masuk Dokter di atas kolom email dan kata sandi yang kosong.",
          title: "Masuk berbasis peran",
          caption:
            "Pintu masuk terpisah untuk pasien dan dokter, dengan email, kata sandi, dan akses pemulihan akun.",
          ...HEARTCARE_SCREEN,
        },
        {
          id: "patient-home",
          src: "/images/projects/heartcare/patient-home.png",
          alt: "Layar beranda pasien HeartCare yang menampilkan kartu skrining AI, ubin layanan pengingat obat, konsultasi dokter, dan edukasi kesehatan, kartu jadwal contoh, serta navigasi bawah.",
          title: "Beranda pasien",
          caption:
            "Dasbor pasien setelah masuk, dengan pintu masuk skrining AI, ubin layanan, dan navigasi bawah.",
          ...HEARTCARE_SCREEN,
        },
        {
          id: "screening-form",
          src: "/images/projects/heartcare/screening-form.png",
          alt: "Formulir skrining HeartCare langkah 5 dari 5 yang menanyakan jumlah pembuluh darah yang terlihat saat pemeriksaan dan hasil pemeriksaan thal.",
          title: "Input skrining",
          caption:
            "Langkah 5 dari kuesioner skrining terstruktur untuk mencatat observasi klinis dan hasil pemeriksaan.",
          ...HEARTCARE_SCREEN,
        },
        {
          id: "screening-data",
          src: "/images/projects/heartcare/screening-data.png",
          alt: "Layar tinjau data HeartCare yang menampilkan usia, jenis kelamin, jenis nyeri dada, tekanan darah, kolesterol, gula darah puasa, EKG, detak jantung maksimum, dan nilai skrining lainnya.",
          title: "Tinjau data",
          caption:
            "Ringkasan nilai skrining yang dimasukkan untuk dikonfirmasi sebelum hasil risiko dihasilkan.",
          ...HEARTCARE_SCREEN,
        },
        {
          id: "screening-result",
          src: "/images/projects/heartcare/screening-result.png",
          alt: "Layar hasil skrining HeartCare yang menampilkan kartu hijau 'Risiko Rendah', saran, serta tombol untuk berkonsultasi dengan dokter atau kembali ke beranda.",
          title: "Hasil skrining",
          caption:
            "Hasil risiko rendah dengan penjelasan sederhana, saran gaya hidup, dan tombol cepat untuk berkonsultasi dengan dokter.",
          ...HEARTCARE_SCREEN,
        },
        {
          id: "screening-history",
          src: "/images/projects/heartcare/screening-history.png",
          alt: "Layar detail riwayat skrining HeartCare dengan lencana 'Rendah', ringkasan evaluasi risiko rendah, serta kelompok data pengukuran vital dan hasil uji jantung.",
          title: "Riwayat skrining",
          caption:
            "Rekam skrining tersimpan yang menampilkan tingkat risiko, ringkasan evaluasi, dan data yang dimasukkan pada penilaian tersebut.",
          ...HEARTCARE_SCREEN,
        },
        {
          id: "doctor-booking",
          src: "/images/projects/heartcare/doctor-booking.png",
          alt: "Layar pemilihan jadwal HeartCare yang menampilkan kalender September 2026, opsi metode konsultasi, pilihan durasi 15 hingga 60 menit, legenda status slot, dan slot pagi yang tersedia atau sudah dipesan.",
          title: "Penjadwalan dokter",
          caption:
            "Alur pemesanan untuk memilih tanggal konsultasi, durasi sesi, dan slot waktu yang tersedia dari jadwal dokter.",
          ...HEARTCARE_SCREEN,
        },
        {
          id: "consultation-chat",
          src: "/images/projects/heartcare/consultation-chat.png",
          alt: "Layar chat konsultasi HeartCare yang menampilkan pemberitahuan koneksi real-time Firebase, pesan pasien, balasan dokter, kartu hasil skrining risiko rendah yang dibagikan, dan kolom pesan.",
          title: "Chat konsultasi",
          caption:
            "Pesan konsultasi real-time dengan kartu hasil skrining bersama, sehingga dokter dapat meninjau penilaian terbaru pasien dalam konteks.",
          ...HEARTCARE_SCREEN,
        },
      ],
    },
  ],

  projectsCopy: {
    eyebrow: "Proyek pilihan",
    title: "Karya pilihan.",
    accent: "Dibangun menyeluruh.",
    description:
      "Tinjauan lebih dekat pada sebuah proyek — masalahnya, keputusan di baliknya, dan apa yang benar-benar dibangun.",
    empty:
      "Tambahkan setidaknya satu proyek di src/data/content/id.ts untuk mengisi bagian ini.",
    card: {
      caseStudy: "Studi kasus",
      project: "Proyek",
      view: "Lihat studi kasus",
      technologies: "teknologi",
    },
  },

  projectDetail: {
    breadcrumbHome: "Beranda",
    breadcrumbProjects: "Proyek",
    caseStudy: "Studi kasus",
    overview: "Ringkasan proyek",
    placeholder: "Konten sementara",
    projectType: "Jenis proyek",
    institution: "Institusi",
    role: "Peran",
    year: "Tahun",
    timeline: "Linimasa",
    stack: "Stack",
    highlights: "Sorotan",
    snapshot: "Ringkasan",
    allProjects: "Semua proyek",
    gallery: "Galeri",
    galleryEyebrow: "Layar aplikasi",
    galleryDescription:
      "Alur pasien dari masuk hingga konsultasi, ditampilkan dalam proporsi potret asli. Semua nilai kesehatan dan obat adalah data demo sintetis.",
    demoNotice:
      "Semua layar menggunakan data demo sintetis. Tidak ada informasi pasien atau klinis nyata yang ditampilkan.",
    previous: "Proyek sebelumnya",
    next: "Proyek berikutnya",
    viewLive: "Lihat versi live",
    repository: "Repositori",
    opensInNewTab: "terbuka di tab baru",
    technologies: "teknologi",
    preview: "Pratinjau proyek",
    placeholderPreview: "Pratinjau sementara",
    blueprintPreview: "Pratinjau blueprint",
    breadcrumbLabel: "Navigasi breadcrumb",
    caseLabel: "KAVA / Kasus",
    emptyHighlights:
      "Tambahkan sorotan untuk proyek ini di src/data/content/id.ts.",
    emptyNarrative:
      "Tambahkan bagian naratif untuk proyek ini di src/data/content/id.ts.",
    projectNav: "Navigasi proyek",
  },

  techStack: {
    intro:
      "Perangkat yang saya gunakan untuk membangun, menghubungkan, dan merilis produk full-stack — dipilih karena jelas, andal, dan memperpendek jarak dari ide ke perangkat lunak yang berjalan.",
    groups: [
      {
        id: "interface",
        label: "Frontend & mobile",
        summary:
          "Antarmuka dan aplikasi lintas platform yang dibangun dengan Flutter dan Next.js.",
        tools: [
          { name: "Flutter" },
          { name: "Next.js", note: "Digunakan di KAVA" },
          { name: "Tailwind CSS" },
        ],
      },
      {
        id: "systems",
        label: "Bahasa",
        summary:
          "Bahasa yang saya gunakan untuk logika aplikasi, antarmuka, dan pekerjaan data.",
        tools: [
          { name: "Dart" },
          { name: "Java" },
          { name: "Python" },
          { name: "TypeScript" },
          { name: "HTML" },
          { name: "CSS" },
        ],
      },
      {
        id: "data",
        label: "Backend & data",
        summary:
          "Layanan Firebase untuk autentikasi, data, aturan akses, dan logika sisi server.",
        tools: [
          { name: "Firebase Authentication" },
          { name: "Cloud Firestore" },
          { name: "Firebase Cloud Functions" },
        ],
      },
      {
        id: "delivery",
        label: "Perkakas",
        summary:
          "Kontrol versi dan kolaborasi agar pekerjaan tetap dapat ditinjau dan dipulihkan.",
        tools: [{ name: "Git" }, { name: "GitHub" }],
      },
    ],
  },

  techStackCopy: {
    eyebrow: "Teknologi",
    title: "Perangkat yang dipilih.",
    accent: "Untuk produk nyata.",
    layerLabel: "Lapisan",
  },

  experience: [
    {
      id: "experience-citra-husada",
      role: "Magang Staf Rekam Medis",
      organization: "Rumah Sakit Citra Husada Jember",
      location: "Jember, Indonesia",
      type: "Magang",
      start: "1 bulan",
      summary:
        "Mendukung alur kerja rekam medis di sebuah rumah sakit di Jember selama program magang satu bulan.",
      highlights: [
        "Melakukan pendaftaran pasien dan entri data pasien.",
        "Menyusun berkas rekam medis dan memeriksa kelengkapannya.",
        "Membantu pengodean diagnosis.",
        "Menangani penyimpanan dan pengambilan berkas rekam medis.",
        "Mengelola data pasien.",
      ],
      tech: [],
      link: null,
    },
  ],

  education: [
    {
      id: "education-politeknik-negeri-jember",
      credential: "Manajemen Informasi Kesehatan",
      institution: "Politeknik Negeri Jember",
      location: "Jember, Indonesia",
      start: "Semester 6",
      end: "Sedang berjalan",
      details: [
        "Saat ini menempuh semester enam.",
        "Fokus pada manajemen informasi kesehatan dan rekam medis.",
      ],
    },
  ],

  timelineCopy: {
    eyebrow: "Pengalaman & pendidikan",
    title: "Jejak yang dibentuk oleh",
    accent: "membangun dan belajar.",
    description:
      "Peran, kolaborasi, dan pendidikan formal yang melatarbelakangi karya ini.",
    experienceLabel: "Pengalaman",
    educationLabel: "Pendidikan",
    visit: "Kunjungi organisasi",
    technologies: "teknologi",
    counts: {
      role: ["peran", "peran"],
      entry: ["entri", "entri"],
    },
    emptyExperience:
      "Tambahkan entri pengalaman di src/data/content/id.ts.",
    emptyEducation: "Tambahkan entri pendidikan di src/data/content/id.ts.",
  },

  contact: {
    heading: {
      lead: "Mari bangun",
      accent: "sesuatu yang matang.",
    },
    intro:
      "Untuk pertanyaan, kolaborasi, atau melihat kode lebih dekat, hubungi saya melalui GitHub.",
    email: null,
    socials: [
      {
        label: "GitHub",
        href: "https://github.com/Lenn-tech",
        handle: "Lenn-tech",
      },
      { label: "LinkedIn", href: null },
    ],
  },

  contactCopy: {
    eyebrow: "Kontak",
    emailLabel: "Email",
    emailMissing: "Belum dipublikasikan",
    emailMissingNote:
      "Email belum dipublikasikan. Gunakan GitHub untuk menghubungi saya.",
    elsewhereLabel: "Di tempat lain",
    sendEmail: "Kirim email",
    copyEmail: {
      idle: "Salin email",
      copied: "Tersalin",
      error: "Gagal menyalin",
      announcementCopied: "Alamat email disalin ke clipboard.",
      announcementError: "Tidak dapat menyalin alamat email.",
    },
  },

  stack: {
    eyebrow: "Stack",
    title: "Fondasi yang modern.",
    description:
      "Situs ini dibangun dengan perangkat yang terfokus untuk kecepatan, keamanan tipe, dan gerak yang terasa natural.",
    items: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Motion",
      "Lucide React",
    ],
  },

  notFound: {
    metadataTitle: "Halaman tidak ditemukan",
    metadataDescription:
      "Halaman yang Anda cari tidak ada atau sudah dipindahkan.",
    eyebrow: "Halaman tidak ditemukan",
    titleLead: "Halaman ini keluar",
    titleAccent: "dari peta.",
    description:
      "Alamatnya mungkin salah ketik, atau halaman sudah dipindahkan. Kembali ke beranda, atau langsung lihat karya pilihan.",
    home: "Kembali ke beranda",
    projects: "Lihat proyek",
  },

  ui: {
    skipToContent: "Lompat ke konten",
    primaryNav: "Utama",
    mobileNav: "Seluler",
    openMenu: "Buka menu navigasi",
    closeMenu: "Tutup menu navigasi",
    languageNav: "Bahasa",
    switchToEnglish: "Ganti ke English",
    switchToIndonesian: "Ganti ke Bahasa Indonesia",
    logoLabel: "KAVA — kembali ke atas",
    backToTop: "Kembali ke atas",
    opensInNewTab: "terbuka di tab baru",
    rights: "Hak cipta dilindungi.",
  },
};
