export const PROFILE = {
  name: 'Muhammad Iqbal Gibrany',
  shortName: 'Muhammad Iqbal',
  initials: 'IG',
  photo: './iqbal-photo.jpg',
  year: '2026',
  location: 'Bandung, Indonesia',
  university: 'Telkom University',
  major: {
    id: 'D3 Rekayasa Perangkat Lunak Aplikasi · 2024 – Sekarang · IPK 3,49/4,00',
    en: 'D3 Application Software Engineering · 2024 – Present · GPA 3.49/4.00',
  },
  rolePill: {
    id: 'Software Engineer · UI/UX · Creative Tech',
    en: 'Software Engineer · UI/UX · Creative Tech',
  },
  bio: {
    id: 'Mahasiswa D3 Rekayasa Perangkat Lunak Aplikasi di Telkom University dengan fokus pada pengembangan aplikasi Android, Web, UI/UX Design, serta Game/VR & AR interaktif. Terbiasa merancang produk dari riset & prototipe di Figma hingga implementasi kode nyata menggunakan Kotlin, Java, Firebase, React, Unity, TouchDesigner, dan Effect House.',
    en: 'Application Software Engineering student at Telkom University focused on Android, Web, UI/UX Design, and interactive Game/VR & AR development. Experienced in taking products from Figma research & prototyping through production code using Kotlin, Java, Firebase, React, Unity, TouchDesigner, and Effect House.',
  },
  links: {
    whatsapp: '085783783673',
    whatsappUrl: 'https://wa.me/6285783783673',
    github: 'https://github.com/Cibayy',
    githubLabel: 'github.com/Cibayy',
    linkedin: 'https://www.linkedin.com/in/muhammad-iqbal-b747b3307/',
    linkedinLabel: 'linkedin.com/in/muhammad-iqbal',
    itch: 'https://muhammadiqbalgibrany.itch.io/aksara-loka',
    certDrive: 'https://drive.google.com/drive/folders/1GrTiczdtS8hpqQyh26EJWxa6VbbtKdXc?usp=sharing',
  },
}

export const SUMMARY_CARDS = {
  experience: {
    title: { id: 'Pengalaman & Organisasi', en: 'Experience & Org' },
    items: [
      { name: 'Master of Ceremony (MC) — 5+ Event', period: '2023 – 2025' },
      { name: 'Koordinator Humas — ONION 13URN', period: '2025' },
      { name: 'Staff Panitia — Secomp, PRADA, Diesnatalis', period: '2025' },
      { name: 'Volunteer — Bencana Sumedang & Dira Mengabdi', period: '2024' },
    ],
  },
  achievements: {
    title: { id: 'Prestasi & Sertifikasi', en: 'Awards & Certifications' },
    items: [
      { name: 'Seleksi Internal GEMASTIK XVIII (Game Dev)', period: '2025' },
      { name: 'Associate Data Scientist + Python (Nasional)', period: 'Sem 4' },
      { name: 'Data Scientist Supervisor (Nasional)', period: 'Sem 4' },
      { name: 'Fundamental of Deep Learning (Nasional)', period: 'Sem 4' },
    ],
  },
  projects: {
    title: { id: 'Proyek Pilihan', en: 'Featured Projects' },
    items: [
      { name: 'Jasun Store — Android Click & Collect', period: 'On-Going' },
      { name: 'Aksara-Loka — 2D Game (Rilis Itch.io)', period: 'Sem 4' },
      { name: 'Sportify Field & Food Apps (Figma UI/UX)', period: 'Sem 3–4' },
      { name: 'SmartCRM Auth (SSO/MFA) & WishKu Android', period: 'Sem 4' },
    ],
  },
}

export const TECH_STACK = [
  { name: 'Kotlin / Android', abbr: 'KT', color: '#7F52FF' },
  { name: 'Firebase', abbr: 'FB', color: '#DD2C00' },
  { name: 'Figma', abbr: 'FG', color: '#0ACF83' },
  { name: 'React / Web', abbr: 'RE', color: '#0284C7' },
  { name: 'Unity 3D / VR', abbr: 'UN', color: '#1E293B' },
  { name: 'TouchDesigner', abbr: 'TD', color: '#0F766E' },
  { name: 'Effect House', abbr: 'EH', color: '#E11D48' },
  { name: 'Java & Python', abbr: 'JP', color: '#B45309' },
]

export const INTERESTS = {
  id: ['Software Engineering', 'Android Development', 'UI/UX Design', 'Game & VR', 'AR & Creative Tech', 'Data Science'],
  en: ['Software Engineering', 'Android Development', 'UI/UX Design', 'Game & VR', 'AR & Creative Tech', 'Data Science'],
}

export const FOLDERS = [
  {
    id: 'mobile-web',
    count: { id: '4 PROYEK', en: '4 PROJECTS' },
    title: 'Mobile & Web Apps',
    subtitle: {
      id: 'Aplikasi Android, Firebase Real-Time, Auth Enterprise & Java OOP',
      en: 'Android Apps, Real-Time Firebase, Enterprise Auth & Java OOP',
    },
    gradient: 'from-[#7F1D1D] via-[#991B1B] to-[#450A0A]',
    tabColor: '#991B1B',
    previews: [
      './designs/jasun-home.png',
      './designs/jasun-checkout.png',
      './designs/jasun-admin.png',
    ],
  },
  {
    id: 'uiux',
    count: { id: '3 PROYEK', en: '3 PROJECTS' },
    title: 'UI/UX & Product Design',
    subtitle: {
      id: 'Riset Pengguna, Design System & Prototipe Interaktif di Figma',
      en: 'User Research, Design Systems & Interactive Figma Prototypes',
    },
    gradient: 'from-[#0F766E] via-[#0D9488] to-[#134E4A]',
    tabColor: '#0D9488',
    previews: [
      './designs/sportify-dashboard.png',
      './designs/food-lobby.png',
      './designs/sportify-booking.png',
    ],
  },
  {
    id: 'game-ar',
    count: { id: '3 KARYA', en: '3 WORKS' },
    title: 'Game, VR & Creative Tech',
    subtitle: {
      id: 'Unity 2D/VR (GEMASTIK & Itch.io), TouchDesigner 3D/AR & Effect House',
      en: 'Unity 2D/VR (GEMASTIK & Itch.io), TouchDesigner 3D/AR & Effect House',
    },
    gradient: 'from-[#1E293B] via-[#334155] to-[#0F172A]',
    tabColor: '#334155',
    previews: [
      './designs/jasun-detail.png',
      './designs/food-search.png',
      './designs/sportify-payment.png',
    ],
  },
]

export const FOLDER_PROJECTS = {
  'mobile-web': [
    {
      id: 'jasun-store',
      title: 'Jasun Store',
      tag: 'Android · Firebase · On-Going',
      role: 'Android & UI/UX Developer',
      year: '2026',
      deviceType: 'phone',
      accent: '#7F1D1D',
      summary: {
        id: 'Aplikasi e-commerce Android untuk brand pakaian Jasun dengan fitur unggulan Click & Collect (Kirim ke Rumah atau Ambil di Toko) dan sinkronisasi Firebase real-time. Mencakup dua modul lengkap: Pelanggan (katalog, filter kategori, keranjang belanja, pelacakan pesanan) dan Admin Toko (CRUD produk, dashboard pesanan masuk berlabel [KIRIM]/[AMBIL], serta analitik penjualan).',
        en: 'Android e-commerce app for Jasun fashion brand featuring flexible Click & Collect checkout (Home Delivery or Store Pickup) and real-time Firebase sync. Includes two complete modules: Customer (catalog, category filters, shopping cart, live order tracking) and Store Admin (product CRUD, real-time order dashboard, and sales analytics).',
      },
      highlights: [
        'Click & Collect Checkout (Home Delivery / Store Pickup)',
        'Real-time Firebase Database & Order Status Tracking',
        'Dual Module: Customer App + Admin CRUD & Sales Analytics',
      ],
      tech: ['Android', 'Kotlin', 'Firebase', 'Figma', 'Click & Collect'],
      screens: [
        { src: './designs/jasun-home.png', caption: 'Beranda & Katalog Jasun Store (Maroon Theme)' },
        { src: './designs/jasun-detail.png', caption: 'Detail Produk & Pilihan Ukuran' },
        { src: './designs/jasun-checkout.png', caption: 'Checkout Fleksibel — Click & Collect' },
        { src: './designs/jasun-admin.png', caption: 'Dashboard Admin & Analitik Penjualan' },
      ],
      links: [
        { label: 'Buka Desain Figma', url: 'https://www.figma.com/design/n06Y6uSMexBd9B3lhd9gA6/Jasun?node-id=0-1' },
        { label: 'GitHub Repo', url: 'https://github.com/Cibayy' },
      ],
    },
    {
      id: 'smartcrm',
      title: 'SmartCRM — Auth & User Management',
      tag: 'Web Security · Enterprise',
      role: 'Backend / Auth Developer',
      year: 'Semester 4',
      deviceType: 'card',
      accent: '#991B1B',
      summary: {
        id: 'Modul autentikasi dan manajemen pengguna tingkat enterprise pada platform CRM. Mengimplementasikan Single Sign-On (SSO) via Google OAuth, Multi-Factor Authentication (MFA), proteksi sesi, dan pembagian hak akses Role-Based Access Control (RBAC).',
        en: 'Enterprise-grade authentication and user management module for a CRM platform. Implemented Single Sign-On (SSO) via Google OAuth, Multi-Factor Authentication (MFA), session protection, and hierarchical Role-Based Access Control (RBAC).',
      },
      highlights: [
        'Single Sign-On (SSO) dengan Google OAuth',
        'Multi-Factor Authentication (MFA) & Session Security',
        'Hierarchical Role-Based Access Control (RBAC)',
      ],
      tech: ['Google OAuth', 'MFA', 'RBAC', 'Session Security', 'Web Auth'],
      links: [{ label: 'GitHub', url: 'https://github.com/Cibayy' }],
    },
    {
      id: 'wishku',
      title: 'WishKu — Android Wishlist Manager',
      tag: 'Android · Jetpack Compose',
      role: 'Android Developer',
      year: 'Semester 4',
      deviceType: 'card',
      accent: '#0F766E',
      summary: {
        id: 'Aplikasi manajemen daftar keinginan (wishlist) berbasis Android dengan antarmuka deklaratif Jetpack Compose dan penyimpanan lokal Room Database. Dilengkapi pemotongan gambar produk (image cropping) serta fitur Recycle Bin (soft delete) agar data tetap aman.',
        en: 'Modern Android wishlist manager built with Jetpack Compose and local Room Database persistence. Includes integrated product image cropping and a Recycle Bin (soft delete) flow to protect items from accidental deletion.',
      },
      highlights: [
        'UI deklaratif modern dengan Jetpack Compose',
        'Penyimpanan lokal terstruktur menggunakan Room Database',
        'Image Cropping & Recycle Bin (Soft Delete)',
      ],
      tech: ['Kotlin', 'Jetpack Compose', 'Room Database', 'Android'],
      links: [{ label: 'GitHub', url: 'https://github.com/Cibayy' }],
    },
    {
      id: 'warkop-yanti',
      title: 'Warkop Yanti — Java OOP POS',
      tag: 'Desktop · Java OOP',
      role: 'Java Developer',
      year: 'Semester 3',
      deviceType: 'card',
      accent: '#92400E',
      summary: {
        id: 'Sistem informasi penjualan berbasis Java dengan arsitektur OOP modular (relasi User, Pesanan, DetailPesanan, dan Produk) serta pemisahan hak akses Kasir (pencatatan & cetak invoice) dan Admin (kelola produk, akun, dan rekap laporan penjualan).',
        en: 'Java-based Point of Sale system built with modular OOP architecture (User, Order, OrderDetail, Product) and role-based separation between Cashier (order entry & invoice printing) and Admin (inventory, users, and sales reports).',
      },
      highlights: [
        'Arsitektur Object-Oriented Programming (OOP) modular',
        'Role-Based Access Control: Kasir & Admin',
        'Cetak invoice transaksi & rekapitulasi laporan penjualan',
      ],
      tech: ['Java', 'OOP', 'RBAC', 'Invoice System'],
      links: [{ label: 'GitHub', url: 'https://github.com/Cibayy' }],
    },
  ],
  uiux: [
    {
      id: 'sportify-field',
      title: 'Sportify Field — Venue Booking App',
      tag: 'Web UI/UX · Design System',
      role: 'Lead UI/UX Designer',
      year: 'Semester 3',
      deviceType: 'browser',
      accent: '#0F766E',
      summary: {
        id: 'Platform pemesanan lapangan olahraga real-time untuk penyewa sekaligus pengelola venue. Bertanggung jawab penuh dari riset pengguna, wireframe, perancangan Design System di Figma, hingga prototipe interaktif untuk alur pencarian venue, pemilihan jadwal, dan pembayaran.',
        en: 'Real-time sports venue booking platform for both players and venue owners. Led end-to-end product design from user research, wireframing, and a modular Figma Design System to high-fidelity interactive prototypes covering venue discovery, slot booking, and checkout.',
      },
      highlights: [
        'Riset pengguna, wireframe & Design System modular di Figma',
        'Alur booking lapangan real-time hingga halaman pembayaran',
        'Dashboard terintegrasi untuk pengguna & pemilik venue',
      ],
      tech: ['Figma', 'User Research', 'Design System', 'Prototyping', 'Web UI'],
      screens: [
        { src: './designs/sportify-dashboard.png', caption: 'Dashboard Utama Sportify Field' },
        { src: './designs/sportify-booking.png', caption: 'Halaman Pemilihan Jadwal & Booking Lapangan' },
        { src: './designs/sportify-payment.png', caption: 'Alur Konfirmasi & Pembayaran' },
      ],
      links: [
        { label: 'Buka Desain Figma', url: 'https://www.figma.com/design/IWw4j6C0JcMb8SP9AupEXz/SPORTIFY-FIELD-BOOKING-APP?node-id=0-1' },
      ],
    },
    {
      id: 'food-apps',
      title: 'Food Apps — Mobile Ordering Experience',
      tag: 'Mobile UI/UX · Figma',
      role: 'UI/UX Designer',
      year: '2025',
      deviceType: 'phone',
      accent: '#C2410C',
      summary: {
        id: 'Eksplorasi desain antarmuka aplikasi pemesanan makanan mobile dengan fokus pada kecepatan menemukan menu, tampilan visual hidangan yang menggugah selera, fitur pencarian cerdas, daftar menu favorit, dan riwayat pesanan yang rapi.',
        en: 'Mobile food ordering UI/UX exploration focused on effortless menu discovery, appetizing visual hierarchy, fast search filtering, saved favorites, and clean order history tracking.',
      },
      highlights: [
        'Alur autentikasi lengkap (Email, Google, Facebook)',
        'Lobby menu, pencarian cepat & halaman Favorit',
        'Desain mobile responsif siap implementasi Android/iOS',
      ],
      tech: ['Figma', 'Mobile UI', 'Interactive Prototype', 'User Flow'],
      screens: [
        { src: './designs/food-lobby.png', caption: 'Lobby & Katalog Menu Utama' },
        { src: './designs/food-search.png', caption: 'Pencarian & Filter Menu' },
        { src: './designs/food-favorite.png', caption: 'Halaman Menu Favorit' },
      ],
      links: [
        { label: 'Buka Desain Figma', url: 'https://www.figma.com/design/ByzeBxYhSB76vHI342kOmn/Food-Apps?node-id=42-2' },
      ],
    },
    {
      id: 'goalsphere',
      title: 'GoalSphere — Sports Field Platform',
      tag: 'Web UI/UX · Semester 2',
      role: 'UI/UX Designer',
      year: 'Semester 2',
      deviceType: 'card',
      accent: '#1D4ED8',
      summary: {
        id: 'Platform website pencarian dan penyewaan lapangan olahraga. Berfokus pada penyusunan layout modern, sistem warna yang bersih, desain komponen UI, dan penyederhanaan user flow pemesanan.',
        en: 'Web platform for discovering and reserving sports fields, focused on clean layout hierarchy, balanced color systems, reusable UI components, and streamlined booking flows.',
      },
      highlights: [
        'Perancangan layout & komponen UI web modern',
        'Optimasi alur pencarian hingga konfirmasi jadwal',
      ],
      tech: ['Figma', 'UI/UX Design', 'User Flow', 'Web Layout'],
      links: [{ label: 'GitHub', url: 'https://github.com/Cibayy' }],
    },
  ],
  'game-ar': [
    {
      id: 'aksara-loka',
      title: 'Aksara-Loka (Nusantara Chronicles)',
      tag: 'Unity 2D · GEMASTIK XVIII · Live Itch.io',
      role: 'Game Developer (Unity)',
      year: '2025',
      deviceType: 'card',
      accent: '#15803D',
      summary: {
        id: 'Gim petualangan 2D Pixel Art bertema edukasi budaya Nusantara yang sudah dipublikasikan di Itch.io dan mengikuti seleksi internal GEMASTIK XVIII Telkom University. Pemain menjelajahi desa misterius sebagai Darma untuk memulihkan aksara daerah (Hanacaraka, Lontara, Bali), dilengkapi dialog batin interaktif, sistem combat, dan ending sinematik.',
        en: '2D Pixel Art cultural adventure game published on Itch.io and built for Telkom University’s GEMASTIK XVIII selection. Players explore a mysterious village as Darma to restore Indonesian traditional scripts (Hanacaraka, Lontara, Bali) with interactive dialogues, combat, and cinematic endings.',
      },
      highlights: [
        'Sudah rilis dan bisa dimainkan/diunduh langsung di Itch.io',
        'Karya Seleksi Internal GEMASTIK XVIII Telkom University',
        'Unity 2D Pixel Art, Sistem Aksara, Dialog Interaktif & Combat',
      ],
      tech: ['Unity Engine', 'C#', '2D Pixel Art', 'Game Design', 'Itch.io'],
      links: [
        { label: 'Mainkan / Unduh di Itch.io', url: 'https://muhammadiqbalgibrany.itch.io/aksara-loka', primary: true },
        { label: 'GitHub', url: 'https://github.com/Cibayy' },
      ],
    },
    {
      id: 'vr-bowling',
      title: 'VR Bowling Simulator',
      tag: 'Unity VR · C# Physics',
      role: 'VR & Unity Developer',
      year: 'Semester 4',
      deviceType: 'card',
      accent: '#6D28D9',
      summary: {
        id: 'Gim simulasi bowling berbasis Virtual Reality menggunakan Unity Engine. Pemain melempar bola secara alami lewat VR controller dengan collision detection pin akurat, papan skor TV real-time berbasis UI Canvas, serta sistem respawn & menu interaktif.',
        en: 'Immersive Virtual Reality bowling simulator built in Unity Engine. Supports natural VR controller ball throws, accurate pin collision physics, real-time TV scoreboard via UI Canvas, and ball respawn management.',
      },
      highlights: [
        'Interaksi lemparan bola natural dengan VR Controller',
        'Collision detection pin akurat & papan skor TV real-time',
        'Scripting C# & integrasi aset 3D imersif',
      ],
      tech: ['Unity', 'C#', 'Virtual Reality', '3D Physics', 'UI Canvas'],
      links: [{ label: 'GitHub', url: 'https://github.com/Cibayy' }],
    },
    {
      id: 'creative-ar',
      title: 'TouchDesigner & Effect House AR',
      tag: 'Creative Tech · 3D & TikTok AR',
      role: 'Creative Technologist',
      year: '2025 – 2026',
      deviceType: 'card',
      accent: '#BE123C',
      summary: {
        id: 'Eksplorasi visual interaktif real-time, instalasi 3D/AR menggunakan TouchDesigner, serta pembuatan filter dan efek Augmented Reality (AR) interaktif untuk TikTok menggunakan Effect House.',
        en: 'Real-time interactive visual programming, 3D/AR experiments using TouchDesigner, and interactive TikTok Augmented Reality (AR) filters built with Effect House.',
      },
      highlights: [
        'Node-based real-time 3D & AR visual experiments di TouchDesigner',
        'Pembuatan filter interaktif TikTok dengan Effect House',
        'Menggabungkan logika pemrograman dengan estetika visual',
      ],
      tech: ['TouchDesigner', 'Effect House', 'TikTok AR', '3D Visuals', 'Interactive Media'],
      links: [{ label: 'GitHub', url: 'https://github.com/Cibayy' }],
    },
  ],
}
