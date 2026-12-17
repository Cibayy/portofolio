import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Figma,
  Gamepad2,
  Image as ImageIcon,
  Lock,
  Maximize2,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { PROJECTS } from '../data/portfolioData'
import { playClick, playSuccess } from '../utils/sound'

const CATEGORIES = ['Semua', 'Web & Backend', 'Android', 'Game & VR', 'UI/UX']

function FigmaGalleryCarousel({ screens, accent, onOpenLightbox }) {
  const [idx, setIdx] = useState(0)

  useEffect(() => {
    setIdx(0)
  }, [screens])

  if (!screens || screens.length === 0) return null

  return (
    <div
      style={{
        backgroundColor: 'var(--surface-alt)',
        borderColor: 'var(--border)',
      }}
      className="rounded-md border-2 overflow-hidden"
    >
      {/* Top Bar */}
      <div
        style={{ borderColor: 'var(--border)' }}
        className="flex items-center justify-between border-b px-3 py-1.5 text-[11px]"
      >
        <span className="inline-flex items-center gap-1.5 font-mono-code font-bold text-[var(--ink-muted)] truncate">
          <ImageIcon className="h-3.5 w-3.5 text-[var(--accent)] shrink-0" />
          <span className="truncate">{screens[idx].caption}</span>
        </span>
        <button
          type="button"
          onClick={() => {
            playClick()
            onOpenLightbox(screens, idx)
          }}
          className="inline-flex shrink-0 items-center gap-1 rounded px-2 py-0.5 font-mono-code text-[10px] font-bold text-[var(--accent)] hover:bg-[var(--accent-soft)] cursor-pointer"
        >
          <Maximize2 className="h-3 w-3" />
          Perbesar
        </button>
      </div>

      {/* Main Image Stage */}
      <div
        style={{ backgroundColor: `color-mix(in srgb, ${accent} 10%, var(--surface))` }}
        className="relative flex h-64 items-center justify-center p-3"
      >
        {screens.length > 1 && (
          <button
            type="button"
            onClick={() => {
              playClick()
              setIdx((idx - 1 + screens.length) % screens.length)
            }}
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border)',
            }}
            className="absolute left-2.5 z-10 flex h-8 w-8 items-center justify-center rounded-full border-[1.5px] shadow-[2px_2px_0px_var(--shadow)] hover:bg-[var(--accent-soft)] cursor-pointer"
            aria-label="Layar sebelumnya"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
        )}

        <AnimatePresence mode="wait">
          <motion.img
            key={screens[idx].src}
            src={screens[idx].src}
            alt={screens[idx].caption}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            onClick={() => {
              playClick()
              onOpenLightbox(screens, idx)
            }}
            style={{ borderColor: 'var(--border)' }}
            className="max-h-full max-w-[82%] rounded border bg-white object-contain shadow-md cursor-zoom-in"
          />
        </AnimatePresence>

        {screens.length > 1 && (
          <button
            type="button"
            onClick={() => {
              playClick()
              setIdx((idx + 1) % screens.length)
            }}
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border)',
            }}
            className="absolute right-2.5 z-10 flex h-8 w-8 items-center justify-center rounded-full border-[1.5px] shadow-[2px_2px_0px_var(--shadow)] hover:bg-[var(--accent-soft)] cursor-pointer"
            aria-label="Layar berikutnya"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Thumbnail Strip */}
      <div
        style={{ borderColor: 'var(--border)' }}
        className="flex items-center justify-center gap-2 border-t px-3 py-2 overflow-x-auto"
      >
        {screens.map((s, i) => (
          <button
            key={s.src}
            type="button"
            onClick={() => {
              playClick()
              setIdx(i)
            }}
            style={{
              borderColor: i === idx ? 'var(--accent)' : 'var(--border)',
            }}
            className={`relative h-11 w-14 shrink-0 overflow-hidden rounded border-2 bg-white transition-all cursor-pointer ${
              i === idx ? 'scale-105 opacity-100' : 'opacity-55 hover:opacity-90'
            }`}
          >
            <img
              src={s.src}
              alt={s.caption}
              className="h-full w-full object-cover object-top"
            />
          </button>
        ))}
      </div>
    </div>
  )
}

function InteractiveProjectPreview({ project }) {
  const [authUnlocked, setAuthUnlocked] = useState(false)
  const [wishItems, setWishItems] = useState([
    { label: 'Laptop Kerja', done: true },
    { label: 'Headset VR', done: false },
  ])
  const [bowlingPins, setBowlingPins] = useState(10)
  const [bowlingRolling, setBowlingRolling] = useState(false)
  const [bookedSlot, setBookedSlot] = useState('19:00')
  const [coffeeQty, setCoffeeQty] = useState(2)
  const [deliveryMode, setDeliveryMode] = useState('kirim')

  return (
    <div
      style={{
        backgroundColor: project.accent,
        borderColor: 'var(--border)',
      }}
      className="relative flex min-h-[126px] w-full flex-col justify-between overflow-hidden rounded-md border-2 p-3.5 text-[#FAF8F3]"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.45) 1px, transparent 1px)',
          backgroundSize: '18px 18px',
        }}
      />

      <div className="relative flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="rounded bg-black/25 px-1.5 py-0.5 font-mono-code text-[10px] font-bold tracking-wider">
            {project.code} · {project.screens ? 'DESAIN ASLI FIGMA' : 'INTERAKTIF'}
          </span>
          <p className="mt-1 font-serif-display text-2xl sm:text-3xl leading-none">
            {project.title}
          </p>
        </div>

        {/* Project-specific interactive mini widget */}
        <div className="shrink-0">
          {project.id === 'jasun-store' && (
            <div className="flex items-center gap-1 rounded-md border border-white/40 bg-black/25 p-1">
              {[
                { id: 'kirim', label: '🚚 Kirim' },
                { id: 'ambil', label: '🏪 Ambil di Toko' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    playClick()
                    setDeliveryMode(opt.id)
                  }}
                  className={`rounded px-2 py-1 font-mono-code text-[10px] font-bold transition-all cursor-pointer ${
                    deliveryMode === opt.id
                      ? 'bg-white text-[#191917]'
                      : 'text-white/85 hover:bg-white/15'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}

          {project.id === 'smartcrm' && (
            <button
              type="button"
              onClick={() => {
                if (!authUnlocked) playSuccess()
                else playClick()
                setAuthUnlocked((v) => !v)
              }}
              className="flex items-center gap-1.5 rounded-md border border-white/40 bg-black/30 px-2.5 py-1.5 font-mono-code text-[11px] font-bold hover:bg-black/45 transition-colors cursor-pointer"
            >
              {authUnlocked ? (
                <>
                  <ShieldCheck className="h-4 w-4 text-[#80ED99]" />
                  <span>MFA OK · ADMIN</span>
                </>
              ) : (
                <>
                  <Lock className="h-3.5 w-3.5 text-[#F4B860]" />
                  <span>Coba Login OAuth</span>
                </>
              )}
            </button>
          )}

          {project.id === 'wishku' && (
            <div className="rounded-md border border-white/35 bg-black/25 p-2 space-y-1 text-[11px]">
              {wishItems.map((item, idx) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    playClick()
                    setWishItems((prev) =>
                      prev.map((w, i) => (i === idx ? { ...w, done: !w.done } : w))
                    )
                  }}
                  className="flex w-full items-center gap-1.5 text-left cursor-pointer hover:opacity-90"
                >
                  <span className="font-mono-code">{item.done ? '[✓]' : '[ ]'}</span>
                  <span className={item.done ? 'line-through opacity-75' : ''}>{item.label}</span>
                </button>
              ))}
            </div>
          )}

          {project.id === 'vr-bowling' && (
            <button
              type="button"
              onClick={() => {
                if (bowlingRolling) return
                playClick()
                setBowlingRolling(true)
                setTimeout(() => {
                  const knocked = Math.floor(Math.random() * 4) + 7
                  setBowlingPins(10 - knocked)
                  playSuccess()
                  setBowlingRolling(false)
                }, 420)
              }}
              className="rounded-md border border-white/40 bg-black/30 px-2.5 py-1.5 font-mono-code text-[11px] font-bold hover:bg-black/45 cursor-pointer"
            >
              {bowlingRolling
                ? '🎳 Melempar...'
                : bowlingPins === 0
                ? '🎳 STRIKE! Main lagi'
                : `🎳 Lempar (Sisa ${bowlingPins} pin)`}
            </button>
          )}

          {(project.id === 'sportify-field' || project.id === 'goalsphere') && (
            <div className="flex items-center gap-1">
              {['18:00', '19:00', '20:00'].map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => {
                    playClick()
                    setBookedSlot(slot)
                  }}
                  className={`rounded border px-2 py-1 font-mono-code text-[10px] font-bold transition-all cursor-pointer ${
                    bookedSlot === slot
                      ? 'border-white bg-white text-[#191917]'
                      : 'border-white/40 bg-black/25 hover:bg-black/40'
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          )}

          {project.id === 'warkop-yanti' && (
            <button
              type="button"
              onClick={() => {
                playClick()
                setCoffeeQty((q) => (q >= 5 ? 1 : q + 1))
              }}
              className="rounded-md border border-white/40 bg-black/30 px-2.5 py-1.5 font-mono-code text-[11px] font-bold hover:bg-black/45 cursor-pointer"
            >
              ☕ {coffeeQty}x · Rp {(coffeeQty * 12000).toLocaleString('id-ID')}
            </button>
          )}

          {project.id === 'aksara-loka' && (
            <motion.div
              animate={{ y: [0, -3, 0] }}
              transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
              className="rounded-md border border-white/40 bg-black/30 px-2.5 py-1.5 font-pixel text-[10px]"
            >
              ⚔️ 2D PIXEL · ITCH.IO
            </motion.div>
          )}

          {project.id === 'food-apps' && (
            <span className="rounded-md border border-white/40 bg-black/30 px-2.5 py-1.5 font-mono-code text-[10px] font-bold">
              🍔 MOBILE UI · 3 LAYAR
            </span>
          )}
        </div>
      </div>

      <p className="relative mt-2 text-xs opacity-90">{project.subtitle}</p>
    </div>
  )
}

export default function ProjectsApp({ onOpenApp, initialProjectId, onOpenLightbox }) {
  const [activeCategory, setActiveCategory] = useState('Semua')
  const [selectedId, setSelectedId] = useState(initialProjectId || PROJECTS[0].id)

  useEffect(() => {
    if (initialProjectId) {
      setActiveCategory('Semua')
      setSelectedId(initialProjectId)
    }
  }, [initialProjectId])

  const filtered =
    activeCategory === 'Semua'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory)

  const selectedProject =
    filtered.find((p) => p.id === selectedId) || filtered[0]

  return (
    <div className="flex h-full flex-col">
      {/* Filter Toolbar */}
      <div
        style={{
          backgroundColor: 'var(--surface-alt)',
          borderColor: 'var(--border)',
        }}
        className="flex flex-wrap items-center justify-between gap-2 border-b-2 px-4 py-2.5 shrink-0"
      >
        <div className="flex flex-wrap items-center gap-1.5">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  playClick()
                  setActiveCategory(cat)
                }}
                style={
                  active
                    ? {
                        backgroundColor: 'var(--accent)',
                        borderColor: 'var(--border)',
                        color: '#FAF8F3',
                      }
                    : {
                        backgroundColor: 'var(--surface)',
                        borderColor: 'var(--border)',
                      }
                }
                className="rounded-sm border-[1.5px] px-2.5 py-1 text-[11px] font-semibold transition-transform active:translate-y-[1px] cursor-pointer"
              >
                {cat}
              </button>
            )
          })}
        </div>
        <span className="font-mono-code text-[11px] text-[var(--ink-muted)]">
          {filtered.length} proyek
        </span>
      </div>

      {/* Split Explorer Layout */}
      <div className="grid flex-1 grid-cols-1 md:grid-cols-12 min-h-0">
        {/* Left List */}
        <div
          style={{ borderColor: 'var(--border)' }}
          className="os-scroll md:col-span-5 md:border-r-2 overflow-y-auto p-3 space-y-2"
        >
          <p className="px-1 font-mono-code text-[10px] text-[var(--ink-muted)]">
            Pilih proyek untuk melihat desain & demo mini:
          </p>
          {filtered.map((project) => {
            const isSelected = selectedProject?.id === project.id
            return (
              <motion.button
                key={project.id}
                layout
                type="button"
                onClick={() => {
                  playClick()
                  setSelectedId(project.id)
                }}
                style={{
                  backgroundColor: isSelected ? 'var(--accent-soft)' : 'var(--surface-alt)',
                  borderColor: isSelected ? 'var(--accent)' : 'var(--border)',
                }}
                className="w-full rounded-md border-2 p-3 text-left transition-all hover:translate-x-0.5 cursor-pointer"
              >
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <span className="font-mono-code text-[10px] font-bold text-[var(--ink-muted)]">
                    {project.code} · {project.semester}
                  </span>
                  <div className="flex items-center gap-1">
                    {project.screens && (
                      <span
                        style={{
                          backgroundColor: 'var(--surface)',
                          borderColor: 'var(--border)',
                        }}
                        className="inline-flex items-center gap-0.5 rounded border px-1.5 py-0.5 font-mono-code text-[9px] font-bold"
                      >
                        📸 {project.screens.length}
                      </span>
                    )}
                    {project.featured && (
                      <span
                        style={{
                          backgroundColor: 'var(--accent)',
                        }}
                        className="inline-flex items-center gap-0.5 rounded px-1.5 py-0.5 font-mono-code text-[9px] font-bold text-[#FAF8F3]"
                      >
                        <Sparkles className="h-2.5 w-2.5" />
                        UNGGULAN
                      </span>
                    )}
                  </div>
                </div>
                <p className="mt-1 text-sm font-bold leading-snug">{project.title}</p>
                <p className="mt-0.5 line-clamp-2 text-xs text-[var(--ink-muted)]">
                  {project.summary}
                </p>
              </motion.button>
            )
          })}
        </div>

        {/* Right Detail Inspector */}
        <div className="os-scroll md:col-span-7 overflow-y-auto p-4 sm:p-5">
          <AnimatePresence mode="wait">
            {selectedProject && (
              <motion.div
                key={selectedProject.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
                className="space-y-4"
              >
                <InteractiveProjectPreview project={selectedProject} />

                {/* Real Figma Screens Carousel when available */}
                {selectedProject.screens && (
                  <FigmaGalleryCarousel
                    screens={selectedProject.screens}
                    accent={selectedProject.accent}
                    onOpenLightbox={onOpenLightbox}
                  />
                )}

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="font-mono-code text-[11px] font-bold uppercase text-[var(--accent)]">
                      {selectedProject.role}
                    </span>
                    <p className="text-xs text-[var(--ink-muted)]">
                      {selectedProject.category} · {selectedProject.semester}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {selectedProject.figmaUrl && (
                      <a
                        href={selectedProject.figmaUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => playClick()}
                        style={{
                          backgroundColor: 'var(--accent)',
                          borderColor: 'var(--border)',
                        }}
                        className="inline-flex items-center gap-1 rounded border-[1.5px] px-2.5 py-1 text-xs font-bold text-[#FAF8F3] shadow-[2px_2px_0px_var(--shadow)]"
                      >
                        <Figma className="h-3.5 w-3.5" />
                        Buka Figma
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {selectedProject.liveUrl && (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => playClick()}
                        style={{
                          backgroundColor: 'var(--accent)',
                          borderColor: 'var(--border)',
                        }}
                        className="inline-flex items-center gap-1 rounded border-[1.5px] px-2.5 py-1 text-xs font-bold text-[#FAF8F3] shadow-[2px_2px_0px_var(--shadow)]"
                      >
                        <Gamepad2 className="h-3.5 w-3.5" />
                        {selectedProject.liveLabel || 'Buka Live Demo'}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {selectedProject.playableApp && (
                      <button
                        type="button"
                        onClick={() => {
                          playClick()
                          onOpenApp(selectedProject.playableApp)
                        }}
                        style={{
                          backgroundColor: 'var(--accent-2)',
                          borderColor: 'var(--border)',
                        }}
                        className="inline-flex items-center gap-1 rounded border-[1.5px] px-2.5 py-1 text-xs font-bold text-[#FAF8F3] shadow-[2px_2px_0px_var(--shadow)] cursor-pointer"
                      >
                        Mini Puzzle
                      </button>
                    )}
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        backgroundColor: 'var(--surface-alt)',
                        borderColor: 'var(--border)',
                      }}
                      className="inline-flex items-center gap-1 rounded border-[1.5px] px-2.5 py-1 text-xs font-bold hover:bg-[var(--accent-soft)]"
                    >
                      GitHub
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-[var(--ink)]/90">
                  {selectedProject.details}
                </p>

                {/* Key Highlights */}
                <div
                  style={{
                    backgroundColor: 'var(--surface-alt)',
                    borderColor: 'var(--border)',
                  }}
                  className="rounded-md border-[1.5px] p-3.5 space-y-2"
                >
                  <p className="font-mono-code text-[10px] font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                    Sorotan Teknis & Kontribusi
                  </p>
                  <ul className="space-y-1.5">
                    {selectedProject.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs leading-relaxed">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 mt-0.5 text-[var(--accent)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack */}
                <div className="space-y-1.5">
                  <p className="font-mono-code text-[10px] font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                    Tech Stack & Tools
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.tech.map((t) => (
                      <span
                        key={t}
                        style={{
                          backgroundColor: 'var(--surface-alt)',
                          borderColor: 'var(--border)',
                        }}
                        className="rounded border px-2 py-0.5 font-mono-code text-[11px]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
