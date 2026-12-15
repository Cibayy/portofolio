import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Github, Linkedin, MessageCircle } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'
import { playClick, playSuccess } from '../utils/sound'

export default function ContactApp() {
  const [copiedKey, setCopiedKey] = useState(null)

  const handleCopy = (key, value) => {
    navigator.clipboard?.writeText(value)
    playSuccess()
    setCopiedKey(key)
    setTimeout(() => setCopiedKey(null), 1800)
  }

  const channels = [
    {
      key: 'wa',
      label: 'WhatsApp',
      value: PROFILE.whatsapp,
      href: PROFILE.whatsappLink,
      icon: MessageCircle,
      hint: 'Respon paling cepat untuk diskusi magang',
    },
    {
      key: 'linkedin',
      label: 'LinkedIn',
      value: 'linkedin.com/in/muhammad-iqbal-b747b3307',
      href: PROFILE.linkedin,
      icon: Linkedin,
      hint: 'Riwayat pendidikan, sertifikasi & koneksi profesional',
    },
    {
      key: 'github',
      label: 'GitHub',
      value: 'github.com/Cibayy',
      href: PROFILE.github,
      icon: Github,
      hint: 'Source code & repositori proyek',
    },
  ]

  return (
    <div className="p-5 sm:p-6 space-y-5">
      <div className="space-y-1.5">
        <span className="font-pixel text-[11px] uppercase text-[var(--accent)]">
          Siap Berkolaborasi
        </span>
        <h2 className="font-serif-display text-3xl sm:text-4xl leading-tight">
          Mari ngobrol soal peluang magang.
        </h2>
        <p className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
          Saya terbuka untuk kesempatan magang di bidang <strong>Software Engineering</strong>,{' '}
          <strong>Frontend / Mobile</strong>, <strong>UI/UX</strong>, maupun{' '}
          <strong>Game / Interactive Development</strong>.
        </p>
      </div>

      <div className="space-y-2.5">
        {channels.map((item) => {
          const Icon = item.icon
          const copied = copiedKey === item.key
          return (
            <div
              key={item.key}
              style={{
                backgroundColor: 'var(--surface-alt)',
                borderColor: 'var(--border)',
              }}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-md border-2 p-3.5"
            >
              <div className="flex items-start gap-3">
                <div
                  style={{
                    backgroundColor: 'var(--surface)',
                    borderColor: 'var(--border)',
                  }}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded border-[1.5px]"
                >
                  <Icon className="h-4 w-4 text-[var(--accent)]" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide">{item.label}</p>
                  <p className="font-mono-code text-xs font-medium break-all">{item.value}</p>
                  <p className="text-[11px] text-[var(--ink-muted)] mt-0.5">{item.hint}</p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => handleCopy(item.key, item.value)}
                  style={{
                    backgroundColor: 'var(--surface)',
                    borderColor: 'var(--border)',
                  }}
                  className="inline-flex items-center gap-1 rounded border-[1.5px] px-2.5 py-1.5 text-[11px] font-semibold hover:bg-[var(--accent-soft)] cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#2D6A4F]" />
                      Tersalin
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Salin
                    </>
                  )}
                </button>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => playClick()}
                  style={{
                    backgroundColor: 'var(--accent)',
                    borderColor: 'var(--border)',
                  }}
                  className="inline-flex items-center gap-1 rounded border-[1.5px] px-2.5 py-1.5 text-[11px] font-bold text-[#FAF8F3]"
                >
                  Buka
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
