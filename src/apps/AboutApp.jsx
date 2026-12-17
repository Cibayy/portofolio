import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Award, FolderKanban, Gamepad2, GraduationCap, MapPin, Mail } from 'lucide-react'
import { PROFILE, SKILLS } from '../data/portfolioData'
import { playClick } from '../utils/sound'

const ROTATING_ROLES = [
  'Software Engineer · Generalist',
  'Android · Jetpack Compose & Firebase',
  'Unity Game, VR & AR Developer',
  'Creative Tech · TouchDesigner & Effect House',
  'UI/UX Designer · Figma',
]

export default function AboutApp({ onOpenApp }) {
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROTATING_ROLES.length)
    }, 2800)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="p-5 sm:p-6 space-y-5">
      {/* Editorial Hero Header with Real Photo */}
      <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-dashed border-[var(--border)]/30 pb-5">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 font-mono-code text-[11px] uppercase tracking-wider text-[var(--accent)]">
            <span className="h-2 w-2 rounded-full bg-[var(--accent)] animate-pulse" />
            <span>{PROFILE.status}</span>
          </div>
          <h1 className="font-serif-display text-4xl sm:text-[42px] leading-[1.02] tracking-tight">
            {PROFILE.name}
          </h1>
          <div className="h-5 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.p
                key={ROTATING_ROLES[roleIndex]}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="text-sm font-semibold text-[var(--ink-muted)]"
              >
                {ROTATING_ROLES[roleIndex]}
              </motion.p>
            </AnimatePresence>
          </div>
          <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-[var(--ink-muted)]">
            <span className="inline-flex items-center gap-1">
              <GraduationCap className="h-3.5 w-3.5 text-[var(--accent)]" />
              {PROFILE.major} · {PROFILE.university}
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
              {PROFILE.location}
            </span>
          </div>
        </div>

        {/* Retro Polaroid Photo Card */}
        <div
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--border)',
          }}
          className="shrink-0 self-start rounded-md border-2 p-1.5 pb-2 retro-shadow-sm rotate-1 hover:rotate-0 transition-transform"
        >
          <div
            style={{ borderColor: 'var(--border)' }}
            className="h-24 w-24 sm:h-28 sm:w-28 overflow-hidden rounded-sm border bg-[var(--surface-alt)]"
          >
            <img
              src={PROFILE.photo}
              alt={`Foto ${PROFILE.name}`}
              className="h-full w-full object-cover object-top"
            />
          </div>
          <p className="mt-1 text-center font-mono-code text-[9px] font-bold tracking-wide text-[var(--ink-muted)]">
            IQBAL · TELKOM U
          </p>
        </div>
      </div>

      {/* Friendly Quick Navigation Hint for Non-Tech Visitors */}
      <div
        style={{
          backgroundColor: 'var(--accent-soft)',
          borderColor: 'var(--border)',
        }}
        className="rounded-md border-[1.5px] px-3.5 py-2.5 text-xs leading-relaxed"
      >
        <span className="font-bold text-[var(--accent)]">Cara menjelajah: </span>
        Klik tombol di bawah atau menu di bagian bawah layar untuk melihat{' '}
        <strong>9 proyek karya (lengkap dengan desain asli Figma)</strong>,{' '}
        <strong>game Aksara Loka di Itch.io</strong>, <strong>sertifikat</strong>, maupun{' '}
        <strong>kontak magang</strong>.
      </div>

      {/* Bio */}
      <p className="text-sm leading-relaxed text-[var(--ink)]/90">
        {PROFILE.bio}
      </p>

      {/* Quick Action Bar (Placed prominently for easy access) */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => {
            playClick()
            onOpenApp('projects')
          }}
          style={{
            backgroundColor: 'var(--accent)',
            borderColor: 'var(--border)',
          }}
          className="inline-flex items-center gap-1.5 rounded-md border-2 px-3.5 py-2 text-xs font-bold text-[#FAF8F3] shadow-[3px_3px_0px_var(--shadow)] active:translate-y-[1px] cursor-pointer"
        >
          <FolderKanban className="h-3.5 w-3.5" />
          Lihat 9 Proyek + Figma
        </button>

        <a
          href={PROFILE.itchUrl}
          target="_blank"
          rel="noreferrer"
          onClick={() => playClick()}
          style={{
            backgroundColor: 'var(--accent-2)',
            borderColor: 'var(--border)',
          }}
          className="inline-flex items-center gap-1.5 rounded-md border-2 px-3.5 py-2 text-xs font-bold text-[#FAF8F3] shadow-[3px_3px_0px_var(--shadow)] active:translate-y-[1px]"
        >
          <Gamepad2 className="h-3.5 w-3.5" />
          Game Aksara Loka (Itch.io)
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>

        <button
          type="button"
          onClick={() => {
            playClick()
            onOpenApp('credentials')
          }}
          style={{
            backgroundColor: 'var(--surface-alt)',
            borderColor: 'var(--border)',
          }}
          className="inline-flex items-center gap-1.5 rounded-md border-2 px-3 py-2 text-xs font-bold hover:bg-[var(--accent-soft)] cursor-pointer"
        >
          <Award className="h-3.5 w-3.5" />
          Sertifikat
        </button>

        <button
          type="button"
          onClick={() => {
            playClick()
            onOpenApp('contact')
          }}
          style={{
            backgroundColor: 'var(--surface-alt)',
            borderColor: 'var(--border)',
          }}
          className="inline-flex items-center gap-1.5 rounded-md border-2 px-3 py-2 text-xs font-bold hover:bg-[var(--accent-soft)] cursor-pointer"
        >
          <Mail className="h-3.5 w-3.5" />
          Hubungi Saya
        </button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {PROFILE.highlights.map((item, idx) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            style={{
              backgroundColor: 'var(--surface-alt)',
              borderColor: 'var(--border)',
            }}
            className="rounded-md border-[1.5px] p-3"
          >
            <p className="font-mono-code text-[10px] uppercase text-[var(--ink-muted)]">
              {item.label}
            </p>
            <p className="mt-1 text-base font-extrabold tracking-tight">{item.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Skills grouped without subjective percentage bars */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-pixel text-xs uppercase tracking-wider text-[var(--ink-muted)]">
            Keahlian & Teknologi
          </h2>
          <span className="font-mono-code text-[10px] text-[var(--ink-muted)]">
            Digunakan di proyek nyata
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {SKILLS.map((group) => (
            <div
              key={group.group}
              style={{
                backgroundColor: 'var(--surface-alt)',
                borderColor: 'var(--border)',
              }}
              className="rounded-md border-[1.5px] p-3.5 space-y-2"
            >
              <h3 className="font-mono-code text-[11px] font-bold uppercase tracking-wide text-[var(--accent)]">
                {group.group}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ y: -2, scale: 1.05 }}
                    transition={{ type: 'spring', stiffness: 450, damping: 20 }}
                    style={{
                      backgroundColor: 'var(--surface)',
                      borderColor: 'var(--border)',
                    }}
                    className="rounded border px-2 py-0.5 text-[11px] font-medium cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Links */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--border)]/20 text-xs">
        <a
          href={PROFILE.linkedin}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 font-semibold underline decoration-dotted underline-offset-4 hover:text-[var(--accent)]"
        >
          Profil LinkedIn
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
        <a
          href={PROFILE.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 font-mono-code font-semibold underline decoration-dotted underline-offset-4 hover:text-[var(--accent)]"
        >
          GitHub ({PROFILE.handle})
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  )
}
