import { useState } from 'react'
import { motion } from 'framer-motion'
import { Award, ArrowUpRight, Mic, Trophy, Users } from 'lucide-react'
import { ACTIVITIES, CERTIFICATIONS, COMPETITION } from '../data/portfolioData'
import { playClick } from '../utils/sound'

export default function CredentialsApp() {
  const [tab, setTab] = useState('certs')

  return (
    <div className="flex h-full flex-col">
      {/* Tabs */}
      <div
        style={{
          backgroundColor: 'var(--surface-alt)',
          borderColor: 'var(--border)',
        }}
        className="flex items-center gap-2 border-b-2 px-4 py-2.5 shrink-0"
      >
        {[
          { id: 'certs', label: 'Sertifikasi & GEMASTIK' },
          { id: 'activities', label: 'Organisasi, MC & Volunteer' },
        ].map((item) => {
          const active = tab === item.id
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                playClick()
                setTab(item.id)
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
              className="rounded-sm border-[1.5px] px-3 py-1 text-xs font-bold cursor-pointer"
            >
              {item.label}
            </button>
          )
        })}
      </div>

      {/* Body */}
      <div className="os-scroll flex-1 overflow-y-auto p-5 space-y-5">
        {tab === 'certs' ? (
          <>
            {/* Competition Highlight */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                backgroundColor: 'var(--accent-soft)',
                borderColor: 'var(--border)',
              }}
              className="rounded-md border-2 p-4 space-y-2"
            >
              <div className="flex items-center gap-2 text-[var(--accent)]">
                <Trophy className="h-4 w-4" />
                <span className="font-pixel text-[11px] uppercase">Kompetisi Nasional</span>
              </div>
              <h3 className="text-base font-extrabold">{COMPETITION.title}</h3>
              <p className="font-mono-code text-[11px] text-[var(--ink-muted)]">
                {COMPETITION.organizer} · {COMPETITION.period}
              </p>
              <p className="text-xs leading-relaxed text-[var(--ink)]/90">
                {COMPETITION.description}
              </p>
            </motion.div>

            {/* Certifications */}
            <div className="space-y-2.5">
              <h2 className="font-pixel text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                Training & Sertifikasi Nasional
              </h2>
              <div className="space-y-2.5">
                {CERTIFICATIONS.map((cert, idx) => (
                  <motion.div
                    key={cert.title}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.06 }}
                    style={{
                      backgroundColor: 'var(--surface-alt)',
                      borderColor: 'var(--border)',
                    }}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-md border-[1.5px] p-3.5"
                  >
                    <div className="flex items-start gap-3">
                      <div
                        style={{
                          backgroundColor: 'var(--surface)',
                          borderColor: 'var(--border)',
                        }}
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded border-[1.5px]"
                      >
                        <Award className="h-4 w-4 text-[var(--accent)]" />
                      </div>
                      <div>
                        <p className="text-sm font-bold">{cert.title}</p>
                        <p className="font-mono-code text-[11px] text-[var(--ink-muted)]">
                          Tingkat {cert.level} · {cert.period}
                        </p>
                      </div>
                    </div>
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        backgroundColor: 'var(--surface)',
                        borderColor: 'var(--border)',
                      }}
                      className="inline-flex items-center gap-1 self-start sm:self-center rounded border-[1.5px] px-2.5 py-1 font-mono-code text-[11px] font-semibold hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
                    >
                      Lihat Sertifikat
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </motion.div>
                ))}
              </div>
            </div>
          </>
        ) : (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-pixel text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                Kepemimpinan, Komunikasi & Sosial
              </h2>
              <span className="font-mono-code text-[10px] text-[var(--ink-muted)]">
                2023 – 2025
              </span>
            </div>
            {ACTIVITIES.map((act, idx) => (
              <motion.div
                key={act.role}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                style={{
                  backgroundColor: 'var(--surface-alt)',
                  borderColor: 'var(--border)',
                }}
                className="rounded-md border-[1.5px] p-4 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {act.role.includes('MC') ? (
                      <Mic className="h-4 w-4 text-[var(--accent)]" />
                    ) : (
                      <Users className="h-4 w-4 text-[var(--accent)]" />
                    )}
                    <h3 className="text-sm font-extrabold">{act.role}</h3>
                  </div>
                  <span className="font-mono-code text-[11px] text-[var(--ink-muted)]">
                    {act.period}
                  </span>
                </div>
                <p className="text-xs font-semibold text-[var(--accent)]">{act.org}</p>
                <p className="text-xs leading-relaxed text-[var(--ink)]/90">{act.detail}</p>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
