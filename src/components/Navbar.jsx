import { motion } from 'framer-motion'
import { Moon, Sun } from 'lucide-react'
import { PROFILE } from '../data/portfolioV2'

export default function Navbar({
  lang,
  onChangeLang,
  theme,
  onToggleTheme,
  activeFolder,
  onNavigateSection,
}) {
  const navItems = [
    { id: 'profil', label: lang === 'id' ? 'Profil' : 'Profile' },
    { id: 'pengalaman', label: lang === 'id' ? 'Pengalaman' : 'Experience' },
    { id: 'karya', label: lang === 'id' ? 'Karya' : 'Works' },
    { id: 'kontak', label: lang === 'id' ? 'Kontak' : 'Contact' },
  ]

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4">
      <div
        style={{
          backgroundColor: 'var(--nav-bg)',
          borderColor: 'var(--border)',
        }}
        className="mx-auto flex h-14 max-w-5xl items-center justify-between rounded-full border px-3 sm:px-5 shadow-sm backdrop-blur-md transition-colors"
      >
        {/* Left Logo */}
        <button
          type="button"
          onClick={() => onNavigateSection('hero')}
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <span
            style={{ backgroundColor: 'var(--accent)' }}
            className="flex h-8 w-8 items-center justify-center rounded-full font-display text-xs font-bold text-white shadow-xs transition-transform group-hover:scale-105"
          >
            {PROFILE.initials}
          </span>
          <span className="font-display text-sm font-bold tracking-tight">
            {PROFILE.shortName}
          </span>
        </button>

        {/* Center Nav Links */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigateSection(item.id)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                activeFolder && item.id === 'karya'
                  ? 'text-[var(--accent)] bg-[var(--accent-soft)]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--bg-subtle)]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right Controls: ID/EN + Light/Dark */}
        <div className="flex items-center gap-2">
          <div
            style={{
              backgroundColor: 'var(--bg-subtle)',
              borderColor: 'var(--border)',
            }}
            className="flex items-center rounded-full border p-0.5 text-[11px] font-bold"
          >
            {['id', 'en'].map((code) => {
              const active = lang === code
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => onChangeLang(code)}
                  className={`relative rounded-full px-2.5 py-1 uppercase transition-colors cursor-pointer ${
                    active ? 'text-white' : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="lang-pill"
                      transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                      style={{ backgroundColor: 'var(--accent)' }}
                      className="absolute inset-0 -z-10 rounded-full"
                    />
                  )}
                  {code}
                </button>
              )
            })}
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle Light/Dark Mode"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              borderColor: 'var(--border)',
            }}
            className="flex h-8 w-8 items-center justify-center rounded-full border text-[var(--ink)] hover:border-[var(--accent)] transition-colors cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  )
}
