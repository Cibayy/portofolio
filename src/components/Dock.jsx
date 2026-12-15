import { motion } from 'framer-motion'
import { AppIcon } from './RetroIcons'

export default function Dock({ apps, openWindows, activeWindowId, onOpenApp }) {
  return (
    <div className="fixed bottom-2.5 left-1/2 z-[500] -translate-x-1/2 max-w-[98vw]">
      <nav
        aria-label="Menu Navigasi Utama"
        style={{
          backgroundColor: 'var(--topbar)',
          borderColor: 'var(--border)',
        }}
        className="flex items-end gap-1 sm:gap-2 rounded-xl border-2 px-2 sm:px-3 py-1.5 retro-shadow backdrop-blur-md"
      >
        {apps.map((app) => {
          const win = openWindows[app.id]
          const isOpen = Boolean(win)
          const isActive = activeWindowId === app.id && !win?.minimized

          return (
            <div key={app.id} className="group relative flex flex-col items-center">
              <motion.button
                type="button"
                whileHover={{ y: -5, scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                onClick={() => onOpenApp(app.id)}
                style={{
                  backgroundColor: isActive ? 'var(--accent-soft)' : 'var(--surface)',
                  borderColor: isActive ? 'var(--accent)' : 'var(--border)',
                }}
                className="flex flex-col items-center justify-center rounded-lg border-2 px-2 sm:px-2.5 py-1.5 min-w-[54px] sm:min-w-[68px] shadow-[2px_2px_0px_var(--shadow)] cursor-pointer"
                aria-label={app.title}
              >
                <AppIcon id={app.id} size={26} />
                <span className="mt-0.5 text-[9px] sm:text-[10px] font-bold leading-none tracking-tight whitespace-nowrap">
                  {app.shortLabel}
                </span>
              </motion.button>

              {/* Open Indicator Dot */}
              <div className="mt-1 h-1 flex items-center justify-center">
                {isOpen && (
                  <motion.span
                    layoutId={`dot-${app.id}`}
                    style={{
                      backgroundColor: isActive ? 'var(--accent)' : 'var(--ink-muted)',
                    }}
                    className={`rounded-full ${isActive ? 'h-1 w-5' : 'h-1 w-1.5'}`}
                  />
                )}
              </div>
            </div>
          )
        })}
      </nav>
    </div>
  )
}
