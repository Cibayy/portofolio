import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Volume2, VolumeX, RotateCcw, Sun, Moon, Search, PartyPopper } from 'lucide-react'
import { playClick } from '../utils/sound'

const THEMES = [
  { id: 'light', label: 'Light', Icon: Sun },
  { id: 'dark', label: 'Dark', Icon: Moon },
]

export default function TopBar({
  activeAppTitle,
  theme,
  onChangeTheme,
  soundOn,
  onToggleSound,
  onResetWorkspace,
  onOpenApp,
  onOpenSearch,
  onTriggerConfetti,
}) {
  const [timeStr, setTimeStr] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const updateClock = () => {
      const now = new Date()
      const formatted = now.toLocaleTimeString('id-ID', {
        hour: '2-digit',
        minute: '2-digit',
      })
      const datePart = now.toLocaleDateString('id-ID', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
      })
      setTimeStr(`${datePart} · ${formatted}`)
    }
    updateClock()
    const id = setInterval(updateClock, 15000)
    return () => clearInterval(id)
  }, [])

  return (
    <header
      style={{
        backgroundColor: 'var(--topbar)',
        borderColor: 'var(--border)',
      }}
      className="fixed top-0 left-0 right-0 z-[500] flex h-11 items-center justify-between border-b-2 px-3 sm:px-4 backdrop-blur-md"
    >
      {/* Left: System Logo & Active App */}
      <div className="flex items-center gap-3 relative">
        <button
          type="button"
          onClick={() => {
            playClick()
            setMenuOpen((v) => !v)
          }}
          style={{
            backgroundColor: 'var(--accent)',
            borderColor: 'var(--border)',
          }}
          className="flex items-center gap-1.5 rounded-sm border-[1.5px] px-2 py-0.5 font-pixel text-xs text-[#FAF8F3] shadow-[2px_2px_0px_var(--shadow)] active:translate-y-[1px] cursor-pointer"
        >
          <span>IQ</span>
          <span className="hidden sm:inline">IqbalOS</span>
        </button>

        {menuOpen && (
          <div
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border)',
            }}
            className="absolute top-10 left-0 w-56 rounded-md border-2 p-1.5 retro-shadow z-50 text-xs"
          >
            <div className="px-2.5 py-1.5 border-b border-[var(--border)]/20 mb-1">
              <p className="font-bold">Muhammad Iqbal Gibrany</p>
              <p className="text-[11px] text-[var(--ink-muted)]">D3 RPLA · Telkom University</p>
            </div>
            {[
              { id: 'about', label: 'Tentang Saya' },
              { id: 'projects', label: 'Daftar Proyek (9 Karya)' },
              { id: 'aksara', label: 'Game Aksara Loka (Itch.io)' },
              { id: 'credentials', label: 'Sertifikat & Pengalaman' },
              { id: 'contact', label: 'Hubungi Saya' },
              { id: 'terminal', label: 'Terminal Interaktif' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  playClick()
                  onOpenApp(item.id)
                  setMenuOpen(false)
                }}
                className="flex w-full items-center justify-between rounded px-2.5 py-1.5 text-left hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] transition-colors cursor-pointer"
              >
                <span>{item.label}</span>
                <span className="font-mono-code text-[10px] opacity-60">↵</span>
              </button>
            ))}
            <div className="mt-1 border-t border-[var(--border)]/20 pt-1">
              <button
                type="button"
                onClick={() => {
                  playClick()
                  onResetWorkspace()
                  setMenuOpen(false)
                }}
                className="flex w-full items-center gap-2 rounded px-2.5 py-1.5 text-left hover:bg-[var(--accent-soft)] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Tata Ulang Jendela</span>
              </button>
            </div>
          </div>
        )}

        <div className="hidden md:flex items-center gap-2 text-xs">
          <span className="text-[var(--ink-muted)]">/</span>
          <span className="font-semibold">{activeAppTitle || 'Desktop'}</span>
          <span
            style={{
              backgroundColor: 'var(--accent-soft)',
              color: 'var(--accent)',
            }}
            className="ml-2 inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse" />
            Terbuka untuk Magang
          </span>
        </div>
      </div>

      {/* Right: Search, Light/Dark Mode Switcher, Confetti, Sound, Clock */}
      <div className="flex items-center gap-1.5 sm:gap-2">
        <button
          type="button"
          onClick={() => {
            playClick()
            onOpenSearch()
          }}
          title="Pencarian Cepat (Ctrl+K)"
          style={{
            backgroundColor: 'var(--surface-alt)',
            borderColor: 'var(--border)',
          }}
          className="flex items-center gap-1.5 rounded-sm border-[1.5px] px-2 py-1 text-[11px] font-semibold hover:bg-[var(--accent-soft)] cursor-pointer"
        >
          <Search className="h-3.5 w-3.5 text-[var(--accent)]" />
          <span className="hidden md:inline">Cari</span>
          <kbd className="hidden lg:inline font-mono-code text-[9px] text-[var(--ink-muted)]">
            Ctrl+K
          </kbd>
        </button>

        <div
          style={{
            backgroundColor: 'var(--surface-alt)',
            borderColor: 'var(--border)',
          }}
          className="relative flex items-center rounded-sm border-[1.5px] p-0.5"
          title="Ganti Light Mode / Dark Mode"
        >
          {THEMES.map((t) => {
            const active = theme === t.id
            const Icon = t.Icon
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  playClick()
                  onChangeTheme(t.id)
                }}
                className={`relative z-10 flex items-center gap-1 rounded-xs px-2.5 py-0.5 text-[11px] font-semibold transition-colors cursor-pointer ${
                  active ? 'text-[var(--ink)]' : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="theme-pill"
                    transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                    style={{
                      backgroundColor: 'var(--surface)',
                      borderColor: 'var(--border)',
                    }}
                    className="absolute inset-0 -z-10 rounded-xs border"
                  />
                )}
                <Icon className="h-3 w-3" />
                <span className="hidden sm:inline">{t.label}</span>
              </button>
            )
          })}
        </div>

        <button
          type="button"
          onClick={onTriggerConfetti}
          title="Kirim Apresiasi & Confetti!"
          style={{
            backgroundColor: 'var(--surface-alt)',
            borderColor: 'var(--border)',
          }}
          className="flex h-7 w-7 items-center justify-center rounded-sm border-[1.5px] hover:bg-[var(--accent-soft)] active:scale-95 cursor-pointer"
        >
          <PartyPopper className="h-3.5 w-3.5 text-[var(--accent)]" />
        </button>

        <button
          type="button"
          onClick={onToggleSound}
          title={soundOn ? 'Matikan efek suara' : 'Aktifkan efek suara'}
          style={{
            backgroundColor: 'var(--surface-alt)',
            borderColor: 'var(--border)',
          }}
          className="flex h-7 w-7 items-center justify-center rounded-sm border-[1.5px] hover:bg-[var(--accent-soft)] cursor-pointer"
        >
          {soundOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5 opacity-60" />}
        </button>

        <div className="hidden sm:block font-mono-code text-[11px] font-medium text-[var(--ink-muted)] pl-1">
          {timeStr}
        </div>
      </div>
    </header>
  )
}
