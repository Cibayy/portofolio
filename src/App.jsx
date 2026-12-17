import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion'
import { Plus, X } from 'lucide-react'
import BootScreen from './components/BootScreen'
import TopBar from './components/TopBar'
import Dock from './components/Dock'
import OSWindow from './components/OSWindow'
import SpotlightSearch from './components/SpotlightSearch'
import ConfettiBurst from './components/ConfettiBurst'
import LightboxModal from './components/LightboxModal'
import { AppIcon } from './components/RetroIcons'
import AboutApp from './apps/AboutApp'
import ProjectsApp from './apps/ProjectsApp'
import TerminalApp from './apps/TerminalApp'
import CredentialsApp from './apps/CredentialsApp'
import AksaraGameApp from './apps/AksaraGameApp'
import ContactApp from './apps/ContactApp'
import { PROFILE } from './data/portfolioData'
import { playClick, playSuccess, playWindowClose, playWindowOpen, setSoundEnabled } from './utils/sound'

const NOTE_COLORS = ['#FBF2B8', '#D8F3DC', '#FCE8EA', '#DCEEFB']

const APPS = [
  {
    id: 'about',
    title: 'Tentang Saya',
    shortLabel: 'Profil',
    badge: 'RINGKASAN',
    defaultPosition: { x: 180, y: 58 },
    defaultSize: { width: 690, height: 485 },
  },
  {
    id: 'projects',
    title: 'Daftar Proyek (8 Karya)',
    shortLabel: 'Proyek',
    badge: 'KARYA + FIGMA',
    defaultPosition: { x: 185, y: 58 },
    defaultSize: { width: 840, height: 520 },
  },
  {
    id: 'aksara',
    title: 'Game Aksara Loka',
    shortLabel: 'Game',
    badge: 'ITCH.IO',
    defaultPosition: { x: 290, y: 74 },
    defaultSize: { width: 540, height: 470 },
  },
  {
    id: 'credentials',
    title: 'Sertifikat & Pengalaman',
    shortLabel: 'Sertifikat',
    badge: 'PRESTASI',
    defaultPosition: { x: 230, y: 72 },
    defaultSize: { width: 650, height: 460 },
  },
  {
    id: 'contact',
    title: 'Hubungi Saya',
    shortLabel: 'Kontak',
    badge: 'MAGANG',
    defaultPosition: { x: 280, y: 86 },
    defaultSize: { width: 550, height: 440 },
  },
  {
    id: 'terminal',
    title: 'Terminal Interaktif',
    shortLabel: 'Terminal',
    badge: 'BONUS',
    defaultPosition: { x: 260, y: 84 },
    defaultSize: { width: 640, height: 420 },
  },
]

export default function App() {
  const [booted, setBooted] = useState(false)
  const [theme, setTheme] = useState('light')
  const [soundOn, setSoundOn] = useState(true)
  const [zCounter, setZCounter] = useState(20)
  const [activeWindowId, setActiveWindowId] = useState('about')
  const [selectedProjectId, setSelectedProjectId] = useState(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const [confettiKey, setConfettiKey] = useState(0)
  const [contextMenu, setContextMenu] = useState(null)
  const [extraNotes, setExtraNotes] = useState([])
  const [lightbox, setLightbox] = useState({ screens: [], index: null })
  const [openWindows, setOpenWindows] = useState({
    about: { zIndex: 15, minimized: false, maximized: false },
  })
  const desktopRef = useRef(null)

  const triggerConfetti = useCallback(() => {
    playSuccess()
    setConfettiKey((k) => k + 1)
  }, [])

  const addStickyNote = useCallback(() => {
    playClick()
    setExtraNotes((prev) => [
      ...prev,
      {
        id: Date.now(),
        text: 'Tulis catatanmu di sini...',
        color: NOTE_COLORS[(prev.length + 1) % NOTE_COLORS.length],
        offset: prev.length * 18,
      },
    ])
  }, [])

  // Keyboard shortcut Ctrl+K / Cmd+K for Spotlight Search
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        playClick()
        setSearchOpen((v) => !v)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  // Subtle mouse-parallax motion values for ambient desktop shapes
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const parallaxX = useSpring(rawX, { stiffness: 70, damping: 20 })
  const parallaxY = useSpring(rawY, { stiffness: 70, damping: 20 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 28
      const ny = (e.clientY / window.innerHeight - 0.5) * 22
      rawX.set(nx)
      rawY.set(ny)
    }
    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [rawX, rawY])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const handleToggleSound = () => {
    const next = !soundOn
    setSoundOn(next)
    setSoundEnabled(next)
    if (next) playClick()
  }

  const focusWindow = useCallback(
    (id) => {
      setZCounter((prev) => {
        const nextZ = prev + 1
        setOpenWindows((wins) => {
          if (!wins[id]) return wins
          return {
            ...wins,
            [id]: { ...wins[id], zIndex: nextZ, minimized: false },
          }
        })
        return nextZ
      })
      setActiveWindowId(id)
    },
    []
  )

  const openApp = useCallback(
    (id) => {
      setZCounter((prev) => {
        const nextZ = prev + 1
        setOpenWindows((wins) => {
          const existing = wins[id]
          if (existing && !existing.minimized && activeWindowId === id) {
            return wins
          }
          playWindowOpen()
          return {
            ...wins,
            [id]: {
              zIndex: nextZ,
              minimized: false,
              maximized: existing?.maximized || false,
            },
          }
        })
        return nextZ
      })
      setActiveWindowId(id)
    },
    [activeWindowId]
  )

  const closeWindow = useCallback((id) => {
    playWindowClose()
    setOpenWindows((wins) => {
      const next = { ...wins }
      delete next[id]
      return next
    })
    setActiveWindowId((curr) => (curr === id ? null : curr))
  }, [])

  const minimizeWindow = useCallback((id) => {
    playClick()
    setOpenWindows((wins) => {
      if (!wins[id]) return wins
      return {
        ...wins,
        [id]: { ...wins[id], minimized: true },
      }
    })
    setActiveWindowId((curr) => (curr === id ? null : curr))
  }, [])

  const toggleMaximize = useCallback((id) => {
    setOpenWindows((wins) => {
      if (!wins[id]) return wins
      return {
        ...wins,
        [id]: { ...wins[id], maximized: !wins[id].maximized },
      }
    })
  }, [])

  const resetWorkspace = useCallback(() => {
    setOpenWindows({
      about: { zIndex: 20, minimized: false, maximized: false },
    })
    setActiveWindowId('about')
  }, [])

  const openProjectById = useCallback(
    (projectId) => {
      setSelectedProjectId(projectId)
      openApp('projects')
    },
    [openApp]
  )

  const renderAppContent = (id) => {
    switch (id) {
      case 'about':
        return <AboutApp onOpenApp={openApp} />
      case 'projects':
        return (
          <ProjectsApp
            onOpenApp={openApp}
            initialProjectId={selectedProjectId}
            onOpenLightbox={(screens, index) => setLightbox({ screens, index })}
          />
        )
      case 'terminal':
        return <TerminalApp onOpenApp={openApp} onChangeTheme={setTheme} />
      case 'credentials':
        return <CredentialsApp />
      case 'aksara':
        return <AksaraGameApp />
      case 'contact':
        return <ContactApp />
      default:
        return null
    }
  }

  const activeAppObj = APPS.find((a) => a.id === activeWindowId)

  return (
    <div
      onClick={() => contextMenu && setContextMenu(null)}
      onContextMenu={(e) => {
        // Hanya tampilkan menu klik kanan jika klik di area desktop kosong
        if (e.target.closest('section, header, nav, aside, button, input, textarea')) return
        e.preventDefault()
        playClick()
        setContextMenu({
          x: Math.min(e.clientX, window.innerWidth - 220),
          y: Math.min(e.clientY, window.innerHeight - 210),
        })
      }}
      className="os-wallpaper relative h-screen w-screen overflow-hidden"
    >
      <ConfettiBurst burstKey={confettiKey} />

      <LightboxModal
        screens={lightbox.screens}
        currentIndex={lightbox.index}
        onClose={() => setLightbox({ screens: [], index: null })}
        onNavigate={(nextIdx) => setLightbox((prev) => ({ ...prev, index: nextIdx }))}
      />

      <SpotlightSearch
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onOpenApp={openApp}
        onOpenProject={openProjectById}
        onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
        onTriggerConfetti={triggerConfetti}
      />

      <AnimatePresence>
        {!booted && <BootScreen onComplete={() => setBooted(true)} />}
      </AnimatePresence>

      {/* Top System Menu Bar */}
      <TopBar
        activeAppTitle={activeAppObj?.title}
        theme={theme}
        onChangeTheme={setTheme}
        soundOn={soundOn}
        onToggleSound={handleToggleSound}
        onResetWorkspace={resetWorkspace}
        onOpenApp={openApp}
        onOpenSearch={() => setSearchOpen(true)}
        onTriggerConfetti={triggerConfetti}
      />

      {/* Desktop Canvas */}
      <main
        ref={desktopRef}
        className="relative h-full w-full pt-14 pb-24 px-4 sm:px-6"
      >
        {/* Ambient Mouse-Parallax Retro Geometric Accents */}
        <motion.div
          style={{ x: parallaxX, y: parallaxY }}
          className="pointer-events-none fixed inset-0 overflow-hidden"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 48, ease: 'linear' }}
            style={{ borderColor: 'var(--accent)' }}
            className="hidden md:block absolute top-24 right-[22%] h-24 w-24 rounded-full border-2 border-dashed opacity-20"
          />
          <motion.div
            animate={{ y: [0, -14, 0], rotate: [12, 18, 12] }}
            transition={{ repeat: Infinity, duration: 7, ease: 'easeInOut' }}
            style={{ borderColor: 'var(--accent-2)' }}
            className="hidden md:block absolute bottom-28 left-[16%] h-14 w-14 rounded-md border-2 opacity-20"
          />
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
            style={{ backgroundColor: 'var(--accent)' }}
            className="hidden lg:block absolute bottom-36 right-[14%] h-3 w-3 rounded-full opacity-25"
          />
        </motion.div>

        {/* Subtle Background Editorial Watermark */}
        <div className="pointer-events-none fixed inset-0 flex items-center justify-center overflow-hidden opacity-[0.045]">
          <div className="text-center select-none">
            <p className="font-serif-display text-[130px] sm:text-[210px] leading-none tracking-tight">
              Iqbal
            </p>
            <p className="font-pixel text-sm sm:text-xl tracking-[0.35em] uppercase mt-2">
              D3 RPLA · TELKOM UNIVERSITY
            </p>
          </div>
        </div>

        {/* Desktop Icons Column (Left) */}
        <div className="relative z-10 grid grid-cols-3 sm:grid-cols-1 gap-3 sm:gap-4 w-full sm:w-28">
          {APPS.map((app, index) => (
            <motion.button
              key={app.id}
              type="button"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: booted ? index * 0.04 : 0 }}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => openApp(app.id)}
              className="group flex flex-col items-center gap-1.5 rounded-lg p-2 text-center hover:bg-[var(--surface)]/65 transition-colors cursor-pointer"
            >
              <div
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--border)',
                }}
                className="flex h-14 w-14 items-center justify-center rounded-xl border-2 retro-shadow-sm group-hover:bg-[var(--accent-soft)] transition-colors"
              >
                <AppIcon id={app.id} size={38} />
              </div>
              <span
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--border)',
                }}
                className="rounded border px-1.5 py-0.5 font-mono-code text-[10px] font-semibold leading-tight shadow-[1px_1px_0px_var(--shadow)]"
              >
                {app.shortLabel}
              </span>
            </motion.button>
          ))}
        </div>

        {/* Draggable Tactile Sticky Note (Desktop Right) */}
        <motion.aside
          drag
          dragMomentum={false}
          dragConstraints={desktopRef}
          initial={{ opacity: 0, rotate: 2, y: 14 }}
          animate={{ opacity: 1, rotate: 1.5, y: 0 }}
          transition={{ delay: 0.25 }}
          whileHover={{ rotate: 0, scale: 1.02 }}
          className="hidden lg:block fixed top-16 right-6 z-10 w-60 rounded-sm border-2 border-[#191917] bg-[#FBF2B8] p-4 text-[#191917] shadow-[5px_5px_0px_#191917] cursor-grab active:cursor-grabbing"
        >
          <div className="flex items-center justify-between border-b border-[#191917]/20 pb-1.5 mb-2">
            <span className="font-pixel text-[10px] uppercase">Panduan Cepat</span>
            <span className="font-mono-code text-[10px] opacity-60">bisa digeser ✥</span>
          </div>
          <p className="text-xs leading-relaxed font-medium">
            Baru pertama kali berkunjung? Web ini dirancang seperti layar komputer mini yang mudah dipakai:
          </p>
          <ul className="mt-2 space-y-1 text-[11px] leading-snug list-disc pl-4">
            <li>Klik menu di <strong>bawah</strong> atau ikon di <strong>kiri</strong> untuk pindah halaman.</li>
            <li>Tarik bagian atas kotak untuk <strong>menggeser jendela</strong>.</li>
            <li>Coba mainkan game buatan saya di menu <strong>Game</strong> (Itch.io).</li>
          </ul>
          <div className="mt-3 pt-2 border-t border-[#191917]/20 flex items-center justify-between font-mono-code text-[10px]">
            <span>{PROFILE.shortName} · IPK {PROFILE.gpa}</span>
            <button
              type="button"
              onClick={addStickyNote}
              className="inline-flex items-center gap-0.5 rounded border border-[#191917] bg-white/70 px-1.5 py-0.5 font-bold hover:bg-white cursor-pointer"
            >
              <Plus className="h-2.5 w-2.5" />
              Catatan
            </button>
          </div>
        </motion.aside>

        {/* User-spawned Editable Sticky Notes */}
        <AnimatePresence>
          {extraNotes.map((note) => (
            <motion.aside
              key={note.id}
              drag
              dragMomentum={false}
              dragConstraints={desktopRef}
              initial={{ opacity: 0, scale: 0.85, rotate: -2 }}
              animate={{ opacity: 1, scale: 1, rotate: -1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              style={{
                backgroundColor: note.color,
                top: 240 + note.offset,
                right: 36 + note.offset,
              }}
              className="hidden md:block fixed z-10 w-52 rounded-sm border-2 border-[#191917] p-3 text-[#191917] shadow-[4px_4px_0px_#191917] cursor-grab active:cursor-grabbing"
            >
              <div className="flex items-center justify-between border-b border-[#191917]/20 pb-1 mb-1.5">
                <span className="font-pixel text-[9px] uppercase">Catatan Baru</span>
                <button
                  type="button"
                  onClick={() => {
                    playClick()
                    setExtraNotes((prev) => prev.filter((n) => n.id !== note.id))
                  }}
                  className="rounded p-0.5 hover:bg-black/10 cursor-pointer"
                  aria-label="Hapus catatan"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
              <textarea
                value={note.text}
                onChange={(e) =>
                  setExtraNotes((prev) =>
                    prev.map((n) => (n.id === note.id ? { ...n, text: e.target.value } : n))
                  )
                }
                rows={3}
                className="w-full resize-none bg-transparent text-xs leading-relaxed outline-none select-text cursor-text"
              />
            </motion.aside>
          ))}
        </AnimatePresence>

        {/* Desktop Right-Click Context Menu */}
        <AnimatePresence>
          {contextMenu && (
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.12 }}
              style={{
                left: contextMenu.x,
                top: contextMenu.y,
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--border)',
              }}
              className="fixed z-[750] w-52 rounded-md border-2 p-1.5 retro-shadow text-xs"
            >
              {[
                { label: 'Pencarian Cepat (Ctrl+K)', run: () => setSearchOpen(true) },
                { label: 'Tambah Sticky Note Baru', run: addStickyNote },
                {
                  label: theme === 'light' ? 'Ganti ke Dark Mode' : 'Ganti ke Light Mode',
                  run: () => setTheme((t) => (t === 'light' ? 'dark' : 'light')),
                },
                { label: 'Kirim Confetti 🎉', run: triggerConfetti },
                { label: 'Tata Ulang Jendela', run: resetWorkspace },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    playClick()
                    item.run()
                    setContextMenu(null)
                  }}
                  className="flex w-full items-center rounded px-2.5 py-1.5 text-left font-medium hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Open Windows */}
        <AnimatePresence>
          {APPS.map((app) => {
            const win = openWindows[app.id]
            if (!win || win.minimized) return null
            return (
              <OSWindow
                key={app.id}
                id={app.id}
                title={app.title}
                badge={app.badge}
                isActive={activeWindowId === app.id}
                isMaximized={win.maximized}
                zIndex={win.zIndex}
                defaultPosition={app.defaultPosition}
                defaultSize={app.defaultSize}
                dragConstraintsRef={desktopRef}
                onFocus={focusWindow}
                onClose={closeWindow}
                onMinimize={minimizeWindow}
                onToggleMaximize={toggleMaximize}
              >
                {renderAppContent(app.id)}
              </OSWindow>
            )
          })}
        </AnimatePresence>
      </main>

      {/* Bottom Magnification Dock */}
      <Dock
        apps={APPS}
        openWindows={openWindows}
        activeWindowId={activeWindowId}
        onOpenApp={openApp}
      />
    </div>
  )
}
