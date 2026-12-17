import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ExternalLink, Search, Sparkles } from 'lucide-react'
import { PROFILE, PROJECTS } from '../data/portfolioData'
import { playClick } from '../utils/sound'

export default function SpotlightSearch({
  isOpen,
  onClose,
  onOpenApp,
  onOpenProject,
  onToggleTheme,
  onTriggerConfetti,
}) {
  const [query, setQuery] = useState('')
  const [selectedIdx, setSelectedIdx] = useState(0)
  const inputRef = useRef(null)

  useEffect(() => {
    if (isOpen) {
      setQuery('')
      setSelectedIdx(0)
      setTimeout(() => inputRef.current?.focus(), 40)
    }
  }, [isOpen])

  const allItems = useMemo(() => {
    const appItems = [
      { id: 'app-about', label: 'Tentang Saya', sub: 'Profil, foto, IPK 3,49 & keahlian', group: 'Menu', action: () => onOpenApp('about') },
      { id: 'app-projects', label: 'Daftar Proyek (9 Karya)', sub: 'Jasun Store, Sportify Field, Food Apps, SmartCRM, Aksara-Loka, dll.', group: 'Menu', action: () => onOpenApp('projects') },
      { id: 'app-aksara', label: 'Game Aksara Loka', sub: 'Main mini puzzle & link Itch.io', group: 'Menu', action: () => onOpenApp('aksara') },
      { id: 'app-creds', label: 'Sertifikat & Pengalaman', sub: 'GEMASTIK XVIII, 3 Sertifikasi Nasional, MC & Organisasi', group: 'Menu', action: () => onOpenApp('credentials') },
      { id: 'app-contact', label: 'Hubungi Saya', sub: 'WhatsApp, LinkedIn & GitHub untuk magang', group: 'Menu', action: () => onOpenApp('contact') },
      { id: 'app-terminal', label: 'Terminal Interaktif', sub: 'Coba ketik neofetch, skills, projects', group: 'Menu', action: () => onOpenApp('terminal') },
    ]

    const projectItems = PROJECTS.map((p) => ({
      id: `prj-${p.id}`,
      label: p.title,
      sub: `${p.category} · ${p.subtitle}`,
      group: 'Proyek',
      action: () => onOpenProject(p.id),
    }))

    const quickActions = [
      {
        id: 'act-itch',
        label: 'Buka Game Aksara Loka di Itch.io',
        sub: PROFILE.itchUrl,
        group: 'Tautan',
        external: true,
        action: () => window.open(PROFILE.itchUrl, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-theme',
        label: 'Ganti Light Mode / Dark Mode',
        sub: 'Ubah warna tampilan desktop',
        group: 'Aksi',
        action: () => onToggleTheme(),
      },
      {
        id: 'act-confetti',
        label: 'Kirim Apresiasi & Confetti 🎉',
        sub: 'Efek perayaan interaktif di desktop',
        group: 'Aksi',
        action: () => onTriggerConfetti(),
      },
    ]

    return [...appItems, ...projectItems, ...quickActions]
  }, [onOpenApp, onOpenProject, onToggleTheme, onTriggerConfetti])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return allItems.slice(0, 8)
    return allItems.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.sub.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    )
  }, [query, allItems])

  useEffect(() => {
    setSelectedIdx(0)
  }, [query])

  const runItem = (item) => {
    if (!item) return
    playClick()
    item.action()
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={onClose}
          className="fixed inset-0 z-[800] flex items-start justify-center bg-black/35 px-4 pt-20 backdrop-blur-[2px]"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ type: 'spring', stiffness: 420, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border)',
            }}
            className="w-full max-w-lg overflow-hidden rounded-xl border-2 retro-shadow-active"
          >
            {/* Search Input */}
            <div
              style={{ borderColor: 'var(--border)' }}
              className="flex items-center gap-2.5 border-b-2 px-4 py-3"
            >
              <Search className="h-4 w-4 text-[var(--accent)] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') onClose()
                  else if (e.key === 'ArrowDown') {
                    e.preventDefault()
                    setSelectedIdx((i) => Math.min(i + 1, Math.max(0, filtered.length - 1)))
                  } else if (e.key === 'ArrowUp') {
                    e.preventDefault()
                    setSelectedIdx((i) => Math.max(i - 1, 0))
                  } else if (e.key === 'Enter' && filtered[selectedIdx]) {
                    e.preventDefault()
                    runItem(filtered[selectedIdx])
                  }
                }}
                placeholder="Cari proyek, menu, game, atau aksi... (misal: Android, Aksara)"
                className="w-full bg-transparent text-sm outline-none placeholder:text-[var(--ink-muted)]"
              />
              <kbd
                style={{
                  backgroundColor: 'var(--surface-alt)',
                  borderColor: 'var(--border)',
                }}
                className="rounded border px-1.5 py-0.5 font-mono-code text-[10px] text-[var(--ink-muted)]"
              >
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div className="os-scroll max-h-80 overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <div className="py-8 text-center text-xs text-[var(--ink-muted)]">
                  Tidak ada hasil untuk &ldquo;{query}&rdquo;. Coba kata kunci seperti{' '}
                  <strong>Proyek</strong>, <strong>Android</strong>, atau <strong>Kontak</strong>.
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const active = idx === selectedIdx
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setSelectedIdx(idx)}
                      onClick={() => runItem(item)}
                      style={
                        active
                          ? {
                              backgroundColor: 'var(--accent-soft)',
                              borderColor: 'var(--accent)',
                            }
                          : { borderColor: 'transparent' }
                      }
                      className="flex w-full items-center justify-between gap-3 rounded-lg border px-3 py-2 text-left transition-colors cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="truncate text-xs font-bold">{item.label}</span>
                          <span
                            style={{ backgroundColor: 'var(--surface-alt)' }}
                            className="rounded px-1.5 py-0.2 font-mono-code text-[9px] font-semibold uppercase text-[var(--ink-muted)]"
                          >
                            {item.group}
                          </span>
                        </div>
                        <p className="truncate text-[11px] text-[var(--ink-muted)] mt-0.5">
                          {item.sub}
                        </p>
                      </div>
                      {item.external ? (
                        <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                      ) : (
                        <ArrowRight className="h-3.5 w-3.5 shrink-0 opacity-60" />
                      )}
                    </button>
                  )
                })
              )}
            </div>

            {/* Footer hint */}
            <div
              style={{
                backgroundColor: 'var(--surface-alt)',
                borderColor: 'var(--border)',
              }}
              className="flex items-center justify-between border-t px-4 py-2 font-mono-code text-[10px] text-[var(--ink-muted)]"
            >
              <span className="inline-flex items-center gap-1">
                <Sparkles className="h-3 w-3 text-[var(--accent)]" />
                Pencarian Cepat IqbalOS
              </span>
              <span>↑↓ pilih · ↵ buka</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
