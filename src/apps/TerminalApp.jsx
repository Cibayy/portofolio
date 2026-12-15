import { useEffect, useRef, useState } from 'react'
import { CERTIFICATIONS, PROFILE, PROJECTS, SKILLS } from '../data/portfolioData'
import { playClick } from '../utils/sound'

const QUICK_COMMANDS = ['neofetch', 'whoami', 'projects', 'skills', 'certs', 'aksara', 'help']

const NEOFETCH_ART = [
  '  ___  ___    iqbal@telkom-university',
  ' |_ _|/ _ \\   -----------------------',
  '  | || | | |  OS      : IqbalOS v2.6 (Retro-Modern)',
  '  | || |_| |  Prodi   : D3 RPLA · Telkom University',
  ' |___|\\__\\_\\  IPK     : 3,49 / 4,00',
  '              Fokus   : Web, Android, Game/VR, UI/UX',
  '              Status  : Terbuka untuk Magang',
]

export default function TerminalApp({ onOpenApp, onChangeTheme }) {
  const [lines, setLines] = useState([
    { type: 'system', text: 'IqbalOS Shell v2.6 — ketik "help" untuk daftar perintah.' },
    { type: 'muted', text: 'Tips: klik tombol perintah cepat di atas atau ketik langsung.' },
  ])
  const [input, setInput] = useState('')
  const [history, setHistory] = useState([])
  const [historyIdx, setHistoryIdx] = useState(-1)
  const bottomRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [lines])

  const executeCommand = (raw) => {
    const cmd = raw.trim()
    if (!cmd) return

    playClick()
    const [base, ...rest] = cmd.toLowerCase().split(/\s+/)
    const arg = rest.join(' ')

    const newLines = [{ type: 'cmd', text: `iqbal@d3rpla:~$ ${cmd}` }]

    switch (base) {
      case 'help':
        newLines.push(
          { type: 'accent', text: 'Perintah tersedia:' },
          { type: 'text', text: '  neofetch         — Ringkasan sistem & profil Iqbal' },
          { type: 'text', text: '  whoami           — Biodata singkat & fokus magang' },
          { type: 'text', text: '  projects         — Daftar 7 proyek kuliah' },
          { type: 'text', text: '  skills           — Tech stack & keahlian' },
          { type: 'text', text: '  certs            — Sertifikasi nasional & GEMASTIK' },
          { type: 'text', text: '  contact          — Info WhatsApp, GitHub, LinkedIn' },
          { type: 'text', text: '  open <app>       — Buka app (about|projects|credentials|aksara|contact)' },
          { type: 'text', text: '  theme <mode>     — Ganti tema (light|dark)' },
          { type: 'text', text: '  aksara           — Luncurkan mini-game Aksara-Loka!' },
          { type: 'text', text: '  clear            — Bersihkan layar terminal' }
        )
        break
      case 'neofetch':
        NEOFETCH_ART.forEach((row) => newLines.push({ type: 'accent', text: row }))
        break
      case 'whoami':
        newLines.push(
          { type: 'text', text: `${PROFILE.name} (${PROFILE.handle})` },
          { type: 'text', text: `${PROFILE.major} — ${PROFILE.university} | IPK ${PROFILE.gpa}` },
          { type: 'muted', text: PROFILE.bio }
        )
        break
      case 'projects':
        PROJECTS.forEach((p) =>
          newLines.push({
            type: 'text',
            text: `  [${p.code}] ${p.title} (${p.category}) — ${p.role}`,
          })
        )
        newLines.push({ type: 'muted', text: 'Ketik "open projects" untuk melihat detail lengkap.' })
        break
      case 'skills':
        SKILLS.forEach((s) =>
          newLines.push({
            type: 'text',
            text: `  • ${s.group}: ${s.items.join(', ')}`,
          })
        )
        break
      case 'certs':
        CERTIFICATIONS.forEach((c) =>
          newLines.push({ type: 'text', text: `  ★ ${c.title} (${c.level}, ${c.period})` })
        )
        newLines.push({ type: 'accent', text: '  ★ Kompetisi: Seleksi Internal GEMASTIK XVIII (Game Dev)' })
        break
      case 'contact':
        newLines.push(
          { type: 'text', text: `  WhatsApp : ${PROFILE.whatsapp}` },
          { type: 'text', text: `  GitHub   : ${PROFILE.github}` },
          { type: 'text', text: `  LinkedIn : ${PROFILE.linkedin}` }
        )
        break
      case 'open': {
        const valid = ['about', 'projects', 'credentials', 'aksara', 'contact']
        if (valid.includes(arg)) {
          onOpenApp(arg)
          newLines.push({ type: 'accent', text: `Membuka aplikasi "${arg}"...` })
        } else {
          newLines.push({ type: 'error', text: `Aplikasi tidak dikenal. Pilih: ${valid.join(', ')}` })
        }
        break
      }
      case 'theme': {
        const validThemes = ['light', 'dark']
        if (validThemes.includes(arg)) {
          onChangeTheme(arg)
          newLines.push({ type: 'accent', text: `Tema berhasil diubah ke ${arg === 'dark' ? 'Dark Mode' : 'Light Mode'}.` })
        } else {
          newLines.push({ type: 'error', text: `Tema tidak tersedia. Pilih: ${validThemes.join(', ')}` })
        }
        break
      }
      case 'aksara':
        onOpenApp('aksara')
        newLines.push({ type: 'accent', text: 'Memanggil dimensi Aksara-Loka... Membuka Aksara_Mini.exe!' })
        break
      case 'clear':
        setLines([])
        setHistory((prev) => [cmd, ...prev])
        setInput('')
        return
      default:
        newLines.push({
          type: 'error',
          text: `Perintah "${cmd}" tidak dikenali. Ketik "help" untuk bantuan.`,
        })
    }

    setLines((prev) => [...prev, ...newLines])
    setHistory((prev) => [cmd, ...prev])
    setHistoryIdx(-1)
    setInput('')
  }

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      className="flex h-full flex-col bg-[#141816] text-[#DCE8E0] font-mono-code text-xs sm:text-[13px]"
    >
      {/* Quick command bar */}
      <div className="flex flex-wrap items-center gap-1.5 border-b border-[#2B3730] bg-[#1A201D] px-3 py-2 shrink-0">
        <span className="text-[10px] text-[#7D9788] mr-1">CEPAT:</span>
        {QUICK_COMMANDS.map((q) => (
          <button
            key={q}
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              executeCommand(q)
            }}
            className="rounded border border-[#35463D] bg-[#141816] px-2 py-0.5 text-[11px] text-[#5CE6A0] hover:bg-[#5CE6A0] hover:text-[#141816] transition-colors cursor-pointer"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Output area */}
      <div className="os-scroll flex-1 overflow-y-auto p-4 space-y-1.5 leading-relaxed">
        {lines.map((line, i) => (
          <pre
            key={i}
            className={`whitespace-pre-wrap font-mono-code ${
              line.type === 'cmd'
                ? 'text-[#F4B860] font-semibold mt-2'
                : line.type === 'accent'
                ? 'text-[#5CE6A0]'
                : line.type === 'error'
                ? 'text-[#F27D6A]'
                : line.type === 'muted'
                ? 'text-[#89A093]'
                : 'text-[#DCE8E0]'
            }`}
          >
            {line.text}
          </pre>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Prompt Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault()
          executeCommand(input)
        }}
        className="flex items-center gap-2 border-t border-[#2B3730] bg-[#101412] px-4 py-2.5 shrink-0"
      >
        <span className="text-[#5CE6A0] font-bold shrink-0">iqbal@d3rpla:~$</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowUp' && history.length > 0) {
              e.preventDefault()
              const next = Math.min(historyIdx + 1, history.length - 1)
              setHistoryIdx(next)
              setInput(history[next])
            } else if (e.key === 'ArrowDown') {
              e.preventDefault()
              const next = historyIdx - 1
              setHistoryIdx(next)
              setInput(next >= 0 ? history[next] : '')
            }
          }}
          placeholder="ketik perintah lalu Enter..."
          className="w-full bg-transparent text-[#FAF8F3] placeholder-[#56695E] outline-none"
          autoComplete="off"
          spellCheck={false}
        />
      </form>
    </div>
  )
}
