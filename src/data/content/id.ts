import type { SiteContent } from "@/lib/content";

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
        "Proyek tim akademik yang menyatukan skrining kardiovaskular, rekam pasien, dan konsultasi dokter dalam satu aplikasi Flutter. Saya membangun backend Firebase dan logika inti aplikasinya.",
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
        "Membangun logika backend Firebase, termasuk autentikasi dan akses berbasis peran.",
        "Merancang aturan data dan keamanan Firestore serta mengimplementasikan Cloud Functions.",
        "Mengimplementasikan pemesanan dan penjadwalan dokter, serta siklus hidup chat konsultasi dan pembatasan aksesnya.",
        "Mengintegrasikan model AI/ML yang sudah ada untuk skrining kardiovaskular ke dalam aplikasi.",
      ],
      cover: null,
      links: { live: null, repo: null },
      sections: [
        {
          id: "context",
          heading: "Konteks",
          paragraphs: [
            "HeartCare adalah proyek tim akademik untuk aplikasi layanan kesehatan. Produk ini menyatukan tiga alur: skrining risiko kardiovaskular, rekam pasien, dan konsultasi dengan dokter.",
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
            "Model data dan aturan keamanan Firestore untuk rekam, pemesanan, dan konsultasi.",
            "Cloud Functions untuk logika aplikasi sisi server.",
            "Pemesanan dan penjadwalan dokter, termasuk siklus hidup chat konsultasi dan pembatasan aksesnya.",
            "Integrasi model regresi logistik dan CNN yang sudah ada ke dalam alur skrining kardiovaskular.",
          ],
        },
        {
          id: "outcome",
          heading: "Hasil",
          paragraphs: [
            "Proyek ini mencakup skrining, rekam pasien, dan konsultasi dokter dari awal sampai akhir. Kontribusi saya adalah backend dan alur inti aplikasi yang menyatukan bagian-bagian tersebut.",
            "Model AI/ML merupakan aset yang sudah ada dan diintegrasikan ke dalam aplikasi; proyek ini tidak mengembangkannya dari nol.",
          ],
        },
      ],
      gallery: [],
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
    role: "Peran",
    year: "Tahun",
    timeline: "Linimasa",
    stack: "Stack",
    highlights: "Sorotan",
    snapshot: "Ringkasan",
    allProjects: "Semua proyek",
    gallery: "Galeri",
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
