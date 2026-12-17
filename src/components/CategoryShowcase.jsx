import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Maximize2,
} from 'lucide-react'
import { FOLDER_PROJECTS, FOLDERS } from '../data/portfolioV2'

function PhoneMockupCarousel({ screens, onOpenLightbox }) {
  const [idx, setIdx] = useState(0)
  const prevIdx = (idx - 1 + screens.length) % screens.length
  const nextIdx = (idx + 1) % screens.length

  return (
    <div className="space-y-4">
      <div className="relative flex items-center justify-center py-4 overflow-hidden">
        {/* Left Navigation */}
        <button
          type="button"
          onClick={() => setIdx(prevIdx)}
          aria-label="Sebelumnya"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border-strong)',
          }}
          className="z-30 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border shadow-md hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        {/* Coverflow Stage */}
        <div className="relative mx-2 sm:mx-6 flex h-[410px] sm:h-[450px] w-full max-w-2xl items-center justify-center">
          {/* Left Background Screen */}
          {screens.length > 1 && (
            <motion.button
              type="button"
              onClick={() => setIdx(prevIdx)}
              animate={{ x: -165, scale: 0.8, opacity: 0.55 }}
              transition={{ type: 'spring', stiffness: 260, damping: 26 }}
              className="hidden sm:block absolute h-[340px] w-[170px] overflow-hidden rounded-[24px] border border-[var(--border-strong)] bg-black shadow-lg cursor-pointer hover:opacity-80"
            >
              <img
                src={screens[prevIdx].src}
                alt={screens[prevIdx].caption}
                className="h-full w-full object-cover object-top"
              />
            </motion.button>
          )}

          {/* Right Background Screen */}
          {screens.length > 2 && (
            <motion.button
              type="button"
              onClick={() => setIdx(nextIdx)}
              animate={{ x: 165, scale: 0.8, opacity: 0.55 }}
              transition={{ type: 'spring', stiffness: 260, damping: 26 }}
              className="hidden sm:block absolute h-[340px] w-[170px] overflow-hidden rounded-[24px] border border-[var(--border-strong)] bg-black shadow-lg cursor-pointer hover:opacity-80"
            >
              <img
                src={screens[nextIdx].src}
                alt={screens[nextIdx].caption}
                className="h-full w-full object-cover object-top"
              />
            </motion.button>
          )}

          {/* Active Center Smartphone Frame */}
          <div className="relative z-20 flex h-[400px] sm:h-[440px] w-[205px] sm:w-[228px] flex-col rounded-[34px] border-[6px] border-[#1E293B] bg-[#0F172A] p-1.5 shadow-2xl">
            {/* Notch */}
            <div className="mx-auto mb-1 h-3.5 w-20 rounded-full bg-[#1E293B]" />
            {/* Screen Viewport */}
            <div className="group relative flex-1 overflow-hidden rounded-[24px] bg-white">
              <AnimatePresence mode="wait">
                <motion.img
                  key={screens[idx].src}
                  src={screens[idx].src}
                  alt={screens[idx].caption}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => onOpenLightbox(screens, idx)}
                  className="h-full w-full object-cover object-top cursor-zoom-in"
                />
              </AnimatePresence>
              <button
                type="button"
                onClick={() => onOpenLightbox(screens, idx)}
                className="absolute bottom-2.5 right-2.5 flex items-center gap-1 rounded-full bg-black/70 px-2.5 py-1 text-[10px] font-semibold text-white opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
              >
                <Maximize2 className="h-3 w-3" />
                Zoom
              </button>
            </div>
          </div>
        </div>

        {/* Right Navigation */}
        <button
          type="button"
          onClick={() => setIdx(nextIdx)}
          aria-label="Berikutnya"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border-strong)',
          }}
          className="z-30 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border shadow-md hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Caption & Dot Indicators */}
      <div className="flex flex-col items-center gap-2">
        <p className="text-xs font-semibold text-[var(--ink-muted)]">
          {screens[idx].caption}
        </p>
        <div className="flex items-center gap-1.5">
          {screens.map((s, i) => (
            <button
              key={s.src}
              type="button"
              onClick={() => setIdx(i)}
              style={{
                backgroundColor: i === idx ? 'var(--accent)' : 'var(--border-strong)',
              }}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                i === idx ? 'w-6' : 'w-2'
              }`}
              aria-label={`Layar ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

function BrowserMockupCarousel({ screens, onOpenLightbox }) {
  const [idx, setIdx] = useState(0)

  return (
    <div className="space-y-4">
      <div
        style={{
          backgroundColor: 'var(--bg-elevated)',
          borderColor: 'var(--border-strong)',
        }}
        className="overflow-hidden rounded-2xl border shadow-xl"
      >
        {/* Browser Chrome */}
        <div
          style={{
            backgroundColor: 'var(--bg-subtle)',
            borderColor: 'var(--border)',
          }}
          className="flex items-center justify-between border-b px-4 py-2.5"
        >
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </div>
          <span className="font-mono-code text-[11px] text-[var(--ink-muted)] truncate max-w-[240px]">
            {screens[idx].caption}
          </span>
          <button
            type="button"
            onClick={() => onOpenLightbox(screens, idx)}
            className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--accent)] hover:underline cursor-pointer"
          >
            <Maximize2 className="h-3 w-3" />
            Zoom
          </button>
        </div>

        {/* Viewport */}
        <div className="relative flex items-center justify-center bg-black/5 p-3 sm:p-5">
          <button
            type="button"
            onClick={() => setIdx((idx - 1 + screens.length) % screens.length)}
            className="absolute left-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80 cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <AnimatePresence mode="wait">
            <motion.img
              key={screens[idx].src}
              src={screens[idx].src}
              alt={screens[idx].caption}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.22 }}
              onClick={() => onOpenLightbox(screens, idx)}
              className="max-h-[420px] w-auto rounded-lg object-contain shadow-md cursor-zoom-in"
            />
          </AnimatePresence>

          <button
            type="button"
            onClick={() => setIdx((idx + 1) % screens.length)}
            className="absolute right-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80 cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Thumbnails */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {screens.map((s, i) => (
          <button
            key={s.src}
            type="button"
            onClick={() => setIdx(i)}
            style={{
              borderColor: i === idx ? 'var(--accent)' : 'var(--border)',
            }}
            className={`rounded-lg border-2 px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
              i === idx
                ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
            }`}
          >
            {i + 1}. {s.caption.split('—')[0]}
          </button>
        ))}
      </div>
    </div>
  )
}

export default function CategoryShowcase({
  folderId,
  lang,
  onBack,
  onSelectFolder,
  onOpenLightbox,
}) {
  const folder = FOLDERS.find((f) => f.id === folderId)
  const projects = FOLDER_PROJECTS[folderId] || []

  if (!folder) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.28 }}
      className="mx-auto max-w-5xl px-4 pt-28 pb-20 space-y-12"
    >
      {/* Top Bar: Back + Category Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--border)] pb-6">
        <div className="space-y-2">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--ink-muted)] hover:text-[var(--accent)] transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            {lang === 'id' ? 'Kembali ke Beranda' : 'Back to Home'}
          </button>
          <div>
            <p className="font-mono-code text-[11px] font-bold uppercase tracking-widest text-[var(--accent)]">
              {lang === 'id' ? 'KARYA · ' : 'WORKS · '}
              {folder.count[lang]}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight mt-1">
              {folder.title}
            </h1>
          </div>
        </div>

        {/* Quick Folder Switcher */}
        <div className="flex flex-wrap items-center gap-1.5">
          {FOLDERS.map((f) => {
            const active = f.id === folderId
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => onSelectFolder(f.id)}
                style={{
                  borderColor: active ? 'var(--accent)' : 'var(--border)',
                  backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg-elevated)',
                }}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  active ? 'text-[var(--accent)]' : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {f.title}
              </button>
            )
          })}
        </div>
      </div>

      {/* Projects List */}
      <div className="space-y-14">
        {projects.map((project, index) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: index * 0.05 }}
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border)',
            }}
            className="rounded-3xl border p-6 sm:p-8 shadow-sm space-y-6"
          >
            {/* Project Header */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    style={{ backgroundColor: project.accent }}
                    className="h-2.5 w-2.5 rounded-full"
                  />
                  <span className="font-mono-code text-xs font-semibold text-[var(--ink-muted)]">
                    {project.tag} · {project.year}
                  </span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                  {project.title}
                </h2>
                <p className="text-xs font-semibold text-[var(--accent)]">{project.role}</p>
              </div>

              {/* Action Links */}
              <div className="flex flex-wrap items-center gap-2">
                {project.links?.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    style={
                      link.primary
                        ? { backgroundColor: 'var(--accent)', color: '#FFFFFF' }
                        : {
                            backgroundColor: 'var(--bg-subtle)',
                            borderColor: 'var(--border-strong)',
                          }
                    }
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-transform hover:-translate-y-0.5 ${
                      link.primary ? 'shadow-md' : 'border hover:border-[var(--accent)]'
                    }`}
                  >
                    {link.label}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            </div>

            {/* Interactive Device Mockup Carousel (if real Figma screens exist) */}
            {project.deviceType === 'phone' && project.screens && (
              <PhoneMockupCarousel
                screens={project.screens}
                onOpenLightbox={onOpenLightbox}
              />
            )}
            {project.deviceType === 'browser' && project.screens && (
              <BrowserMockupCarousel
                screens={project.screens}
                onOpenLightbox={onOpenLightbox}
              />
            )}

            {/* Description & Highlights */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
              <div className="lg:col-span-7 space-y-3">
                <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
                  {project.summary[lang]}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      style={{
                        backgroundColor: 'var(--bg-subtle)',
                        borderColor: 'var(--border)',
                      }}
                      className="rounded-full border px-3 py-1 font-mono-code text-[11px] font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  borderColor: 'var(--border)',
                }}
                className="lg:col-span-5 rounded-2xl border p-4 space-y-2.5"
              >
                <p className="font-mono-code text-[10px] font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                  {lang === 'id' ? 'Sorotan Utama' : 'Key Highlights'}
                </p>
                <ul className="space-y-2">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-xs leading-relaxed">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--accent)] mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </motion.div>
  )
}
