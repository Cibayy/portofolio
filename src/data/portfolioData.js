export const PROFILE = {
  name: 'Muhammad Iqbal Gibrany',
  shortName: 'Iqbal',
  handle: '@Cibayy',
  photo: './iqbal-photo.jpg',
  role: 'Software Engineer · Generalist',
  subRoles: ['Web & Backend', 'Android Dev', 'Unity Game / VR', 'UI/UX Design'],
  university: 'Telkom University',
  major: 'D3 Rekayasa Perangkat Lunak Aplikasi (D3 RPLA)',
  gpa: '3,49',
  status: 'Terbuka untuk Magang',
  location: 'Bandung, Indonesia',
  whatsapp: '085783783673',
  whatsappLink: 'https://wa.me/6285783783673',
  github: 'https://github.com/Cibayy',
  linkedin: 'https://www.linkedin.com/in/muhammad-iqbal-b747b3307/',
  itchUrl: 'https://muhammadiqbalgibrany.itch.io/aksara-loka',
  certDrive: 'https://drive.google.com/drive/folders/1GrTiczdtS8hpqQyh26EJWxa6VbbtKdXc?usp=sharing',
  bio: 'Mahasiswa D3 Rekayasa Perangkat Lunak Aplikasi di Telkom University dengan ketertarikan kuat pada pengembangan perangkat lunak lintas platform. Terbiasa membangun solusi dari riset UI/UX di Figma hingga implementasi nyata di Web, Android (Jetpack Compose), Java OOP, dan Unity Game/VR.',
  highlights: [
    { label: 'IPK Saat Ini', value: '3,49 / 4,00' },
    { label: 'Proyek Karya', value: '9 Proyek' },
    { label: 'Sertifikasi Nasional', value: '3 Sertifikat' },
    { label: 'Kompetisi', value: 'GEMASTIK XVIII' },
  ],
}

export const SKILLS = [
  {
    group: 'Bahasa & Core',
    items: ['Java', 'Kotlin', 'C#', 'Python', 'JavaScript', 'SQL'],
  },
  {
    group: 'Platform & Framework',
    items: ['Jetpack Compose', 'Room Database', 'Firebase', 'Unity Engine', 'React', 'Google OAuth / MFA'],
  },
  {
    group: '3D, AR & Creative Tech',
    items: ['TouchDesigner', 'Effect House (TikTok AR)', 'Unity VR SDK', '3D & Interactive Visuals'],
  },
  {
    group: 'UI/UX & Lainnya',
    items: ['Figma', 'Design System', 'Prototyping', 'OOP & RBAC', 'Data Science & Deep Learning', 'Public Speaking / MC'],
  },
]

export const PROJECTS = [
  {
    id: 'jasun-store',
    title: 'Jasun Store',
    subtitle: 'E-Commerce Toko Baju Android · Click & Collect (On-Going)',
    semester: 'Sedang Dikembangkan',
    category: 'Android',
    role: 'Android & UI/UX Developer',
    featured: true,
    accent: '#7F1D1D',
    code: 'PRJ-01',
    summary:
      'Aplikasi e-commerce Android untuk brand pakaian Jasun bertema merah maroon dengan fitur unggulan Click & Collect (Kirim ke Rumah atau Ambil di Toko) dan sinkronisasi Firebase real-time.',
    details:
      'Dirancang dengan dua modul terpisah: Modul Pelanggan (autentikasi email, katalog baju dengan pencarian & filter kategori Kaos/Kemeja/Jaket/Celana, keranjang belanja, checkout fleksibel Click & Collect, serta pelacakan status pesanan real-time) dan Modul Admin Toko (CRUD produk, dashboard pesanan masuk berlabel [KIRIM]/[AMBIL], ringkasan analitik penjualan, serta pembaruan status pesanan langsung ke layar pelanggan).',
    highlights: [
      'Checkout fleksibel Click & Collect (Home Delivery / Store Pickup)',
      'Sinkronisasi data & pelacakan status pesanan real-time via Firebase',
      'Dual Modul: Pelanggan (Cart & Filter) + Admin (CRUD & Sales Analytics)',
    ],
    tech: ['Android', 'Firebase', 'Figma', 'Click & Collect', 'CRUD & Analytics'],
    github: 'https://github.com/Cibayy',
    figmaUrl: 'https://www.figma.com/design/n06Y6uSMexBd9B3lhd9gA6/Jasun?node-id=0-1',
    screens: [
      { src: './designs/jasun-home.png', caption: 'Beranda & Katalog Jasun Store (Maroon)' },
      { src: './designs/jasun-detail.png', caption: 'Detail Produk & Pilihan Ukuran' },
      { src: './designs/jasun-checkout.png', caption: 'Checkout Fleksibel — Click & Collect' },
      { src: './designs/jasun-admin.png', caption: 'Dashboard Admin & Analitik Penjualan' },
    ],
  },
  {
    id: 'smartcrm',
    title: 'SmartCRM',
    subtitle: 'Authentication & User Management',
    semester: 'Semester 4',
    category: 'Web & Backend',
    role: 'Backend / Auth Developer',
    featured: true,
    accent: '#D95D39',
    code: 'PRJ-02',
    summary:
      'Platform manajemen hubungan pelanggan (CRM) tingkat enterprise dengan fokus pada sistem autentikasi dan manajemen hak akses yang aman.',
    details:
      'Mengembangkan fitur autentikasi dan manajemen pengguna terintegrasi yang mencakup mekanisme Single Sign-On (SSO) via Google OAuth, Multi-Factor Authentication (MFA), proteksi sesi, serta pembagian hak akses berbasis peran (Role-Based Access Control / RBAC) untuk menjaga keamanan data klien sesuai hierarki pengguna.',
    highlights: [
      'Single Sign-On (SSO) dengan Google OAuth',
      'Multi-Factor Authentication (MFA) & proteksi sesi',
      'Role-Based Access Control (RBAC) tingkat enterprise',
    ],
    tech: ['Google OAuth', 'MFA', 'RBAC', 'Session Security', 'Web Auth'],
    github: 'https://github.com/Cibayy',
  },
  {
    id: 'aksara-loka',
    title: 'Aksara-Loka',
    subtitle: 'Nusantara Chronicles — Game 2D di Itch.io',
    semester: 'Semester 4',
    category: 'Game & VR',
    role: 'Game Developer (Unity)',
    featured: true,
    accent: '#2D6A4F',
    code: 'PRJ-03',
    summary:
      'Gim petualangan 2D Pixel Art bertema budaya Nusantara yang sudah dipublikasikan di Itch.io—mengajak pemain memulihkan aksara daerah Indonesia.',
    details:
      'Dirancang untuk kompetisi GEMASTIK XVIII 2025 dan kini tersedia di Itch.io. Mengisahkan petualangan Darma menjelajahi desa misterius untuk memulihkan bahasa dan mengumpulkan pecahan Aksara kuno yang tersebar di peti, dilengkapi dialog batin interaktif, sistem combat melawan musuh & bos, puzzle aksara Nusantara (Hanacaraka, Lontara, Bali), serta ending sinematik.',
    highlights: [
      'Sudah rilis & bisa diunduh langsung di Itch.io',
      'Petualangan 2D Pixel Art dengan sistem Aksara, Dialog Interaktif & Combat',
      'Karya Seleksi Internal GEMASTIK XVIII Telkom University',
    ],
    tech: ['Unity Engine', 'C#', '2D Pixel Art', 'Game Design', 'Itch.io'],
    github: 'https://github.com/Cibayy',
    liveUrl: 'https://muhammadiqbalgibrany.itch.io/aksara-loka',
    liveLabel: 'Mainkan / Unduh di Itch.io',
    playableApp: 'aksara',
  },
  {
    id: 'wishku',
    title: 'WishKu',
    subtitle: 'Aplikasi Manajemen Wishlist Android',
    semester: 'Semester 4',
    category: 'Android',
    role: 'Android Developer',
    featured: true,
    accent: '#3A6EA5',
    code: 'PRJ-04',
    summary:
      'Aplikasi Android modern untuk mencatat, mengelompokkan, dan memantau daftar barang impian secara terorganisasi.',
    details:
      'Dibangun menggunakan Jetpack Compose untuk antarmuka deklaratif yang responsif dan Room Database untuk penyimpanan lokal yang andal. Dilengkapi integrasi pemotongan gambar (image cropping) untuk foto produk serta fitur Recycle Bin (soft delete) agar data impian yang tidak sengaja terhapus tetap aman dan bisa dipulihkan.',
    highlights: [
      'UI deklaratif modern dengan Jetpack Compose',
      'Penyimpanan lokal terstruktur menggunakan Room Database',
      'Fitur Image Cropping & Recycle Bin (Soft Delete)',
    ],
    tech: ['Kotlin', 'Jetpack Compose', 'Room Database', 'Android', 'State Management'],
    github: 'https://github.com/Cibayy',
  },
  {
    id: 'vr-bowling',
    title: 'VR Bowling Simulator',
    subtitle: 'Game Simulasi Virtual Reality',
    semester: 'Semester 4',
    category: 'Game & VR',
    role: 'VR & Unity Developer',
    featured: false,
    accent: '#8F4F9F',
    code: 'PRJ-05',
    summary:
      'Gim simulasi bowling berbasis Virtual Reality yang imersif dengan fisika lemparan alami dan papan skor real-time.',
    details:
      'Dibangun dengan Unity Engine untuk mata kuliah Teknologi Imersif. Pemain melempar bola secara natural lewat VR controller, didukung collision detection akurat untuk mendeteksi jatuhnya pin, pembaruan skor real-time pada papan skor TV berbasis UI Canvas, serta fitur respawn bola dan manajemen menu.',
    highlights: [
      'Interaksi lemparan bola natural dengan VR Controller',
      'Collision detection pin akurat & papan skor TV real-time',
      'Scripting C# untuk mekanik gim & integrasi aset 3D',
    ],
    tech: ['Unity', 'C#', 'Virtual Reality', '3D Physics', 'UI Canvas'],
    github: 'https://github.com/Cibayy',
  },
  {
    id: 'sportify-field',
    title: 'Sportify Field',
    subtitle: 'Platform Sewa Lapangan Real-Time',
    semester: 'Semester 3',
    category: 'UI/UX',
    role: 'UI/UX Designer',
    featured: true,
    accent: '#0F766E',
    code: 'PRJ-06',
    summary:
      'Perancangan produk end-to-end platform booking lapangan olahraga real-time untuk pengguna sekaligus pengelola venue.',
    details:
      'Bertanggung jawab atas keseluruhan proses desain produk—mulai dari riset pengguna, pembuatan wireframe, perancangan Design System yang konsisten, hingga prototype interaktif berstandar tinggi di Figma untuk menciptakan alur pemesanan yang cepat dan intuitif.',
    highlights: [
      'Riset pengguna & arsitektur informasi end-to-end',
      'Design System modular & komponen reusable di Figma',
      'Prototype interaktif untuk sisi penyewa & pemilik venue',
    ],
    tech: ['Figma', 'User Research', 'Wireframing', 'Design System', 'Prototyping'],
    github: 'https://github.com/Cibayy',
    figmaUrl: 'https://www.figma.com/design/IWw4j6C0JcMb8SP9AupEXz/SPORTIFY-FIELD-BOOKING-APP?node-id=0-1',
    screens: [
      { src: './designs/sportify-dashboard.png', caption: 'Dashboard Utama Sportify Field' },
      { src: './designs/sportify-booking.png', caption: 'Halaman Pemilihan Jadwal & Booking Lapangan' },
      { src: './designs/sportify-payment.png', caption: 'Halaman Konfirmasi & Pembayaran' },
    ],
  },
  {
    id: 'food-apps',
    title: 'Food Apps',
    subtitle: 'Desain Aplikasi Pemesanan Makanan Mobile',
    semester: '2025',
    category: 'UI/UX',
    role: 'UI/UX Designer',
    featured: true,
    accent: '#C2410C',
    code: 'PRJ-07',
    summary:
      'Eksplorasi desain antarmuka aplikasi pemesanan makanan mobile dengan fokus pada katalog hidangan, pencarian cepat, menu favorit, dan riwayat pesanan.',
    details:
      'Dirancang penuh di Figma mencakup alur Sign Up (Email, Google, Facebook), halaman Lobby menu yang menggugah selera, fitur Search & Filter menu, daftar Favorite Menu, hingga Order History dan pengaturan akun/pembayaran.',
    highlights: [
      'Alur onboarding & autentikasi multi-metode (Google & Facebook)',
      'Katalog lobby, pencarian cepat & halaman Menu Favorit',
      'Antarmuka mobile modern siap implementasi Android/iOS',
    ],
    tech: ['Figma', 'Mobile UI', 'Interactive Prototype', 'User Flow'],
    github: 'https://github.com/Cibayy',
    figmaUrl: 'https://www.figma.com/design/ByzeBxYhSB76vHI342kOmn/Food-Apps?node-id=42-2',
    screens: [
      { src: './designs/food-lobby.png', caption: 'Lobby & Katalog Menu Utama' },
      { src: './designs/food-search.png', caption: 'Pencarian & Filter Menu' },
      { src: './designs/food-favorite.png', caption: 'Halaman Menu Favorit' },
    ],
  },
  {
    id: 'warkop-yanti',
    title: 'Warkop Yanti POS',
    subtitle: 'Sistem Informasi Penjualan Berbasis Java',
    semester: 'Semester 3',
    category: 'Web & Backend',
    role: 'Java Developer',
    featured: false,
    accent: '#6F4E37',
    code: 'PRJ-08',
    summary:
      'Modernisasi pencatatan transaksi warung kopi dengan arsitektur OOP modular dan pemisahan hak akses Kasir & Admin.',
    details:
      'Proyek tugas besar Pemrograman Berbasis Objek (PBO) dengan relasi entitas User, Pesanan, DetailPesanan, dan Produk. Menerapkan role-based access control untuk memisahkan fungsi Kasir (pencatatan pesanan hingga cetak invoice) dan Admin (kelola produk, akun pengguna, dan rekap laporan penjualan).',
    highlights: [
      'Arsitektur OOP modular (User, Pesanan, DetailPesanan, Produk)',
      'Role-Based Access Control untuk Kasir & Admin',
      'Cetak invoice transaksi & rekapitulasi laporan penjualan',
    ],
    tech: ['Java', 'OOP', 'RBAC', 'Invoice System', 'Desktop App'],
    github: 'https://github.com/Cibayy',
  },
  {
    id: 'goalsphere',
    title: 'GoalSphere',
    subtitle: 'Web Pencarian & Booking Lapangan Olahraga',
    semester: 'Semester 2',
    category: 'UI/UX',
    role: 'UI/UX Designer',
    featured: false,
    accent: '#2B7A78',
    code: 'PRJ-09',
    summary:
      'Platform website yang memudahkan pengguna mencari informasi lapangan olahraga, memilih jadwal, dan melakukan pemesanan.',
    details:
      'Berfokus pada perancangan antarmuka dan pengalaman pengguna, mulai dari struktur layout, pemilihan palet warna, desain komponen UI, hingga penyederhanaan user flow agar proses pencarian dan booking terasa nyaman.',
    highlights: [
      'Eksplorasi layout & sistem warna modern',
      'Perancangan komponen UI yang bersih dan konsisten',
      'Optimasi alur pencarian hingga konfirmasi booking',
    ],
    tech: ['UI/UX Design', 'Figma', 'User Flow', 'Web Layout'],
    github: 'https://github.com/Cibayy',
  },
]

export const CERTIFICATIONS = [
  {
    title: 'Associate Data Scientist + Python',
    level: 'Nasional',
    period: 'Semester 4',
    link: PROFILE.certDrive,
  },
  {
    title: 'Data Scientist Supervisor',
    level: 'Nasional',
    period: 'Semester 4',
    link: PROFILE.certDrive,
  },
  {
    title: 'Fundamental of Deep Learning',
    level: 'Nasional',
    period: 'Semester 4',
    link: PROFILE.certDrive,
  },
]

export const COMPETITION = {
  title: 'GEMASTIK XVIII — Bidang Game Development',
  organizer: 'Seleksi Internal Telkom University',
  period: 'Semester 4 (2025)',
  description:
    'Mengikuti seleksi internal Telkom University pada cabang Game Development untuk mewakili kampus di ajang Pagelaran Mahasiswa Nasional Bidang TIK (GEMASTIK) lewat karya gim edukasi budaya "Aksara-Loka".',
}

export const ACTIVITIES = [
  {
    role: 'Master of Ceremony (MC)',
    org: 'Berbagai Kegiatan Kampus & Publik',
    period: '2023 – 2025',
    detail:
      'Memandu acara secara interaktif dan kondusif pada First Meet CCI, Welcoming Party (2025), ONION 13URN (2025), Webinar Manajemen Waktu & Konflik (2025), serta Festival Eksplorasi Potensi (2023).',
  },
  {
    role: 'Koordinator Humas',
    org: 'ONION 13URN',
    period: '2025',
    detail:
      'Mengatur strategi publikasi, mengelola komunikasi eksternal organisasi, serta menjalin relasi dengan pihak luar.',
  },
  {
    role: 'Staff Panitia & Divisi',
    org: 'Telkom University',
    period: '2025',
    detail:
      'Aktif di berbagai divisi: Sponsorship (Secomp), Keamanan (Diesnatalis), Acara (Welcoming Party & PRADA), dan Humas (Binda Desa).',
  },
  {
    role: 'Volunteer & Pengabdian Masyarakat',
    org: 'Infaq Berkah Bencana Sumedang & Dira Mengabdi',
    period: '2024',
    detail:
      'Terlibat langsung dalam penyaluran bantuan sosial bencana Sumedang serta bertugas sebagai Qori’ pada pembukaan kegiatan pengabdian masyarakat Dira Mengabdi.',
  },
]
