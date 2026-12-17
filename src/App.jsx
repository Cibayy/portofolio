import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowDownRight,
  ArrowUpRight,
  Award,
  Check,
  Copy,
  Gamepad2,
  Github,
  Linkedin,
  MessageCircle,
  Sparkles,
} from 'lucide-react'
import Navbar from './components/Navbar'
import FolderCard from './components/FolderCard'
import CategoryShowcase from './components/CategoryShowcase'
import LightboxModal from './components/LightboxModal'
import {
  FOLDERS,
  INTERESTS,
  PROFILE,
  SUMMARY_CARDS,
  TECH_STACK,
} from './data/portfolioV2'

export default function App() {
  const [lang, setLang] = useState('id')
  const [theme, setTheme] = useState('light')
  const [activeFolder, setActiveFolder] = useState(null)
  const [toast, setToast] = useState(null)
  const [lightbox, setLightbox] = useState({ screens: [], index: null })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const handleNavigateSection = (sectionId) => {
    if (activeFolder) {
      setActiveFolder(null)
      setTimeout(() => {
        if (sectionId === 'hero') {
          window.scrollTo({ top: 0, behavior: 'smooth' })
        } else {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
        }
      }, 120)
    } else if (sectionId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleOpenFolder = (folderId) => {
    setActiveFolder(folderId)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleCopy = (label, value) => {
    navigator.clipboard?.writeText(value)
    setToast(lang === 'id' ? `${label} tersalin!` : `${label} copied!`)
    setTimeout(() => setToast(null), 2000)
  }

  return (
    <div className="tech-grid-bg min-h-screen flex flex-col">
      <Navbar
        lang={lang}
        onChangeLang={setLang}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
        activeFolder={activeFolder}
        onNavigateSection={handleNavigateSection}
      />

      <LightboxModal
        screens={lightbox.screens}
        currentIndex={lightbox.index}
        onClose={() => setLightbox({ screens: [], index: null })}
        onNavigate={(nextIdx) => setLightbox((prev) => ({ ...prev, index: nextIdx }))}
      />

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.94 }}
            style={{ backgroundColor: 'var(--accent)' }}
            className="fixed bottom-6 left-1/2 z-[700] -translate-x-1/2 flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold text-white shadow-xl"
          >
            <Check className="h-3.5 w-3.5" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          {activeFolder ? (
            <CategoryShowcase
              key={activeFolder}
              folderId={activeFolder}
              lang={lang}
              onBack={() => {
                setActiveFolder(null)
                setTimeout(() => {
                  document.getElementById('karya')?.scrollIntoView({ behavior: 'smooth' })
                }, 80)
              }}
              onSelectFolder={handleOpenFolder}
              onOpenLightbox={(screens, index) => setLightbox({ screens, index })}
            />
          ) : (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="mx-auto max-w-5xl px-4 pt-28 pb-20 space-y-24"
            >
              {/* 1. HERO SECTION */}
              <section className="relative pt-6 sm:pt-12 pb-4 text-center">
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45 }}
                  className="relative mx-auto inline-block"
                >
                  {/* Floating Year Badge */}
                  <div className="mb-3 flex items-center justify-center sm:justify-start gap-2 sm:pl-2">
                    <span
                      style={{
                        backgroundColor: 'var(--bg-elevated)',
                        borderColor: 'var(--border-strong)',
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono-code text-xs font-semibold shadow-xs"
                    >
                      <span
                        style={{ backgroundColor: 'var(--accent)' }}
                        className="h-2 w-2 rounded-full animate-pulse"
                      />
                      {PROFILE.year} · {lang === 'id' ? 'Terbuka untuk Magang' : 'Open for Internship'}
                    </span>
                  </div>

                  {/* Giant Editorial PORTOFOLIO Display */}
                  <div className="relative select-none">
                    <h1 className="font-display text-[56px] sm:text-[104px] md:text-[132px] font-bold leading-[0.9] tracking-[-0.04em] text-[var(--ink)]">
                      {lang === 'id' ? 'PORTOFOLIO' : 'PORTFOLIO'}
                    </h1>

                    {/* Floating Role Pill overlapping the display typography */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.18, duration: 0.35 }}
                      style={{
                        backgroundColor: 'var(--bg-elevated)',
                        borderColor: 'var(--border-strong)',
                      }}
                      className="mt-4 sm:mt-0 sm:absolute sm:left-4 sm:top-1/2 sm:-translate-y-1/2 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs sm:text-sm font-bold shadow-lg backdrop-blur-md"
                    >
                      <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" />
                      <span>{PROFILE.rolePill[lang]}</span>
                    </motion.div>

                    {/* Floating Name Tag bottom right */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.25, duration: 0.35 }}
                      className="mt-3 sm:mt-4 flex justify-center sm:justify-end"
                    >
                      <span
                        style={{
                          backgroundColor: 'var(--accent)',
                        }}
                        className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold text-white shadow-md"
                      >
                        {PROFILE.name}
                      </span>
                    </motion.div>
                  </div>
                </motion.div>

                {/* Quick Hero CTAs */}
                <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleNavigateSection('karya')}
                    style={{ backgroundColor: 'var(--ink)', color: 'var(--bg)' }}
                    className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs sm:text-sm font-bold shadow-md hover:opacity-90 transition-all cursor-pointer"
                  >
                    {lang === 'id' ? 'Jelajahi Karya & Proyek' : 'Explore Works & Projects'}
                    <ArrowDownRight className="h-4 w-4" />
                  </button>
                  <a
                    href={PROFILE.links.itch}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      borderColor: 'var(--border-strong)',
                    }}
                    className="inline-flex items-center gap-2 rounded-full border px-5 py-3 text-xs sm:text-sm font-bold hover:border-[var(--accent)] transition-colors"
                  >
                    <Gamepad2 className="h-4 w-4 text-[var(--accent)]" />
                    Aksara Loka (Itch.io)
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </section>

              {/* 2. PROFIL DIRI + 3 SUMMARY CARDS + TECH STACK */}
              <section id="profil" className="scroll-mt-24 space-y-6">
                {/* Profile Card */}
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35 }}
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    borderColor: 'var(--border)',
                  }}
                  className="grid grid-cols-1 md:grid-cols-12 items-center gap-6 sm:gap-8 rounded-3xl border p-6 sm:p-8 shadow-sm"
                >
                  {/* Photo */}
                  <div className="md:col-span-4 flex justify-center">
                    <div
                      style={{ borderColor: 'var(--border-strong)' }}
                      className="relative h-56 w-56 sm:h-60 sm:w-60 overflow-hidden rounded-3xl border-2 shadow-lg"
                    >
                      <img
                        src={PROFILE.photo}
                        alt={PROFILE.name}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                  </div>

                  {/* Bio & Education */}
                  <div className="md:col-span-8 space-y-4">
                    <div className="inline-flex items-center gap-2 font-mono-code text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
                      <span className="h-2 w-2 rounded-full bg-current" />
                      {lang === 'id' ? 'Profil Diri' : 'About Me'}
                    </div>
                    <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                      {PROFILE.name}
                    </h2>
                    <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
                      {PROFILE.bio[lang]}
                    </p>
                    <div
                      style={{
                        backgroundColor: 'var(--accent-soft)',
                        borderColor: 'var(--border)',
                      }}
                      className="inline-flex flex-wrap items-center gap-2 rounded-2xl border px-4 py-2.5 text-xs font-semibold"
                    >
                      <span className="font-bold text-[var(--accent)]">{PROFILE.university}</span>
                      <span className="opacity-40">•</span>
                      <span>{PROFILE.major[lang]}</span>
                    </div>
                  </div>
                </motion.div>

                {/* 3 Summary Columns (Experience / Achievements / Featured Projects) */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {Object.entries(SUMMARY_CARDS).map(([key, block], idx) => (
                    <motion.div
                      key={key}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.3, delay: idx * 0.06 }}
                      style={{
                        backgroundColor: 'var(--bg-elevated)',
                        borderColor: 'var(--border)',
                      }}
                      className="rounded-3xl border p-5 sm:p-6 shadow-sm space-y-4"
                    >
                      <h3 className="font-display text-lg font-bold text-[var(--accent)]">
                        {block.title[lang]}
                      </h3>
                      <ul className="space-y-3">
                        {block.items.map((item) => (
                          <li
                            key={item.name}
                            className="flex items-start justify-between gap-3 text-xs leading-snug"
                          >
                            <span className="font-medium text-[var(--ink)]">{item.name}</span>
                            <span className="shrink-0 font-mono-code text-[11px] text-[var(--ink-muted)]">
                              {item.period}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>

                {/* Tech Stack & Interests */}
                <div
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    borderColor: 'var(--border)',
                  }}
                  className="rounded-3xl border p-6 sm:p-8 shadow-sm space-y-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-lg font-bold">
                        {lang === 'id' ? 'Tech Stack & Tools' : 'Tech Stack & Tools'}
                      </h3>
                      <span className="font-mono-code text-[11px] text-[var(--ink-muted)]">
                        8+ Tools
                      </span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {TECH_STACK.map((tool) => (
                        <motion.div
                          key={tool.name}
                          whileHover={{ y: -3 }}
                          style={{
                            backgroundColor: 'var(--bg-subtle)',
                            borderColor: 'var(--border)',
                          }}
                          className="flex items-center gap-3 rounded-2xl border p-3 transition-colors hover:border-[var(--accent)]"
                        >
                          <span
                            style={{ backgroundColor: tool.color }}
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-mono-code text-xs font-bold text-white shadow-xs"
                          >
                            {tool.abbr}
                          </span>
                          <span className="text-xs font-bold leading-tight">{tool.name}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-[var(--border)] pt-5 space-y-3">
                    <h4 className="font-mono-code text-[11px] font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                      {lang === 'id' ? 'Minat & Fokus' : 'Focus & Interests'}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {INTERESTS[lang].map((tag) => (
                        <span
                          key={tag}
                          style={{
                            backgroundColor: 'var(--accent-soft)',
                            color: 'var(--accent)',
                          }}
                          className="rounded-full px-3.5 py-1.5 text-xs font-bold"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              {/* 3. PENGALAMAN & SERTIFIKASI */}
              <section id="pengalaman" className="scroll-mt-24 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                  <div>
                    <p className="inline-flex items-center gap-2 font-mono-code text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
                      <span className="h-2 w-2 rounded-full bg-current" />
                      {lang === 'id' ? 'Sertifikasi & Kompetisi' : 'Certifications & Competition'}
                    </p>
                    <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mt-1">
                      {lang === 'id' ? 'Validasi & Pengalaman' : 'Credentials & Track Record'}
                    </h2>
                  </div>

                  <a
                    href={PROFILE.links.certDrive}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      borderColor: 'var(--border-strong)',
                    }}
                    className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-full border px-4 py-2 text-xs font-bold hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                  >
                    <Award className="h-4 w-4" />
                    {lang === 'id' ? 'Buka Folder Sertifikat (Google Drive)' : 'View Certificates (Google Drive)'}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    {
                      badge: 'GEMASTIK XVIII',
                      title: 'Game Development Selection',
                      sub: 'Telkom University · Aksara-Loka (2025)',
                    },
                    {
                      badge: 'NASIONAL',
                      title: 'Associate Data Scientist + Python',
                      sub: 'Sertifikasi Kompetensi · Semester 4',
                    },
                    {
                      badge: 'NASIONAL',
                      title: 'Data Scientist Supervisor',
                      sub: 'Sertifikasi Kompetensi · Semester 4',
                    },
                    {
                      badge: 'NASIONAL',
                      title: 'Fundamental of Deep Learning',
                      sub: 'Sertifikasi Kompetensi · Semester 4',
                    },
                  ].map((cert) => (
                    <div
                      key={cert.title}
                      style={{
                        backgroundColor: 'var(--bg-elevated)',
                        borderColor: 'var(--border)',
                      }}
                      className="flex flex-col justify-between rounded-2xl border p-5 shadow-sm"
                    >
                      <span className="font-mono-code text-[10px] font-bold tracking-widest text-[var(--accent)]">
                        {cert.badge}
                      </span>
                      <div className="mt-3">
                        <h3 className="font-display text-base font-bold leading-snug">
                          {cert.title}
                        </h3>
                        <p className="mt-1 text-xs text-[var(--ink-muted)]">{cert.sub}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* 4. KARYA — 3 INTERACTIVE 3D FOLDERS */}
              <section id="karya" className="scroll-mt-24 space-y-8">
                <div className="space-y-2">
                  <p className="inline-flex items-center gap-2 font-mono-code text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
                    <span className="h-2 w-2 rounded-full bg-current" />
                    {lang === 'id' ? 'Karya & Proyek' : 'Selected Works'}
                  </p>
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                    <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                      {lang === 'id'
                        ? 'Pilih Folder untuk Melihat Proyek'
                        : 'Select a Folder to Explore Projects'}
                    </h2>
                    <p className="text-xs text-[var(--ink-muted)]">
                      {lang === 'id'
                        ? 'Arahkan kursor atau klik folder untuk melihat tampilan desain asli & detailnya'
                        : 'Hover or click any folder to inspect real screens & project details'}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
                  {FOLDERS.map((folder) => (
                    <FolderCard
                      key={folder.id}
                      folder={folder}
                      lang={lang}
                      onOpen={handleOpenFolder}
                    />
                  ))}
                </div>
              </section>

              {/* 5. KONTAK — MARI BEKERJA SAMA */}
              <section id="kontak" className="scroll-mt-24">
                <div
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    borderColor: 'var(--border)',
                  }}
                  className="grid grid-cols-1 md:grid-cols-12 gap-8 rounded-3xl border p-6 sm:p-10 shadow-sm"
                >
                  <div className="md:col-span-5 flex flex-col justify-between space-y-4">
                    <div>
                      <p className="inline-flex items-center gap-2 font-mono-code text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
                        <span className="h-2 w-2 rounded-full bg-current" />
                        {lang === 'id' ? 'Kontak' : 'Contact'}
                      </p>
                      <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mt-2">
                        {lang === 'id' ? 'Mari bekerja sama' : "Let's work together"}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
                        {lang === 'id'
                          ? 'Terbuka untuk peluang magang di bidang Software Engineering, Android, UI/UX Design, maupun Game/VR & AR.'
                          : 'Open for internship opportunities in Software Engineering, Android, UI/UX Design, and Game/VR & AR.'}
                      </p>
                    </div>
                  </div>

                  <div className="md:col-span-7 space-y-3">
                    {[
                      {
                        label: 'WhatsApp',
                        value: PROFILE.links.whatsapp,
                        href: PROFILE.links.whatsappUrl,
                        Icon: MessageCircle,
                      },
                      {
                        label: 'LinkedIn',
                        value: PROFILE.links.linkedinLabel,
                        href: PROFILE.links.linkedin,
                        Icon: Linkedin,
                      },
                      {
                        label: 'GitHub',
                        value: PROFILE.links.githubLabel,
                        href: PROFILE.links.github,
                        Icon: Github,
                      },
                      {
                        label: 'Itch.io (Aksara Loka)',
                        value: 'muhammadiqbalgibrany.itch.io/aksara-loka',
                        href: PROFILE.links.itch,
                        Icon: Gamepad2,
                      },
                    ].map(({ label, value, href, Icon }) => (
                      <div
                        key={label}
                        style={{
                          backgroundColor: 'var(--bg-subtle)',
                          borderColor: 'var(--border)',
                        }}
                        className="flex items-center justify-between gap-3 rounded-2xl border px-4 py-3"
                      >
                        <a
                          href={href}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-3 min-w-0 group"
                        >
                          <span
                            style={{ backgroundColor: 'var(--bg-elevated)' }}
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] text-[var(--accent)]"
                          >
                            <Icon className="h-4 w-4" />
                          </span>
                          <div className="min-w-0">
                            <p className="font-mono-code text-[10px] font-bold uppercase text-[var(--ink-muted)]">
                              {label}
                            </p>
                            <p className="truncate text-xs sm:text-sm font-semibold group-hover:text-[var(--accent)] transition-colors">
                              {value}
                            </p>
                          </div>
                        </a>

                        <button
                          type="button"
                          onClick={() => handleCopy(label, value)}
                          style={{
                            backgroundColor: 'var(--bg-elevated)',
                            borderColor: 'var(--border-strong)',
                          }}
                          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                        >
                          <Copy className="h-3 w-3" />
                          {lang === 'id' ? 'Salin' : 'Copy'}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--border)] py-6 px-4">
        <div className="mx-auto flex max-w-5xl flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
          <span>© 2026 {PROFILE.name}</span>
          <span>Software Engineer & UI/UX · {PROFILE.location}</span>
        </div>
      </footer>
    </div>
  )
}
