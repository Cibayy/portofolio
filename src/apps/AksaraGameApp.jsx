import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Gamepad2, RotateCcw, Sparkles } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'
import { playClick, playSuccess } from '../utils/sound'

const LEVELS = [
  {
    island: 'Pulau Jawa',
    script: 'Aksara Hanacaraka',
    word: 'RAHAYU',
    meaning: 'Keselamatan, ketenteraman & kesejahteraan',
    scrambled: ['Y', 'R', 'U', 'A', 'H', 'A'],
  },
  {
    island: 'Pulau Sulawesi',
    script: 'Aksara Lontara',
    word: 'MACCA',
    meaning: 'Kecerdasan, kecakapan & kebijaksanaan',
    scrambled: ['C', 'M', 'A', 'C', 'A'],
  },
  {
    island: 'Pulau Bali',
    script: 'Aksara Bali',
    word: 'STHITI',
    meaning: 'Keseimbangan, pemeliharaan & keteguhan',
    scrambled: ['I', 'T', 'S', 'T', 'H', 'I'],
  },
]

export default function AksaraGameApp() {
  const [levelIdx, setLevelIdx] = useState(0)
  const [pickedIndices, setPickedIndices] = useState([])
  const [solvedCount, setSolvedCount] = useState(0)
  const [shake, setShake] = useState(false)

  const level = LEVELS[levelIdx]
  const currentWord = useMemo(
    () => pickedIndices.map((i) => level.scrambled[i]).join(''),
    [pickedIndices, level]
  )
  const isLevelSolved = currentWord === level.word
  const allCleared = solvedCount >= LEVELS.length

  const handlePick = (idx) => {
    if (pickedIndices.includes(idx) || isLevelSolved) return
    playClick()
    const next = [...pickedIndices, idx]
    const nextWord = next.map((i) => level.scrambled[i]).join('')

    // Check prefix validity
    if (!level.word.startsWith(nextWord)) {
      setShake(true)
      setTimeout(() => {
        setShake(false)
        setPickedIndices([])
      }, 360)
      return
    }

    setPickedIndices(next)
    if (nextWord === level.word) {
      playSuccess()
      setSolvedCount((c) => Math.max(c, levelIdx + 1))
    }
  }

  const handleNext = () => {
    playClick()
    if (levelIdx < LEVELS.length - 1) {
      setLevelIdx(levelIdx + 1)
      setPickedIndices([])
    } else {
      setLevelIdx(0)
      setPickedIndices([])
      setSolvedCount(0)
    }
  }

  return (
    <div className="p-5 space-y-4">
      {/* Header Banner */}
      <div
        className={`relative overflow-hidden rounded-md border-2 p-4 transition-colors duration-500 ${
          isLevelSolved
            ? 'bg-[#2D6A4F] text-[#FAF8F3]'
            : 'bg-[#1B201E] text-[#E6EFE9]'
        }`}
        style={{ borderColor: 'var(--border)' }}
      >
        <div className="flex items-center justify-between text-[11px] font-mono-code">
          <span className="font-pixel">AKSARA-LOKA // MINI</span>
          <span>
            TAHAP {levelIdx + 1}/{LEVELS.length}
          </span>
        </div>

        <div className="mt-3">
          <p className="text-xs opacity-80">
            {level.island} · {level.script}
          </p>
          <h2 className="mt-0.5 font-serif-display text-3xl leading-tight">
            {isLevelSolved
              ? `Dimensi ${level.island} Dipulihkan!`
              : 'Lawan distorsi "The Eraser"'}
          </h2>
          <p className="mt-1 text-xs opacity-85">
            {isLevelSolved
              ? `Mantra "${level.word}" aktif — berarti: ${level.meaning}.`
              : `Susun mantra kata Nusantara untuk memulihkan aksara (Petunjuk: ${level.meaning}).`}
          </p>
        </div>

        {/* Celebratory particle burst when solved */}
        {isLevelSolved && (
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {[
              { x: -70, y: -35, c: '#F4B860' },
              { x: 75, y: -42, c: '#FAF8F3' },
              { x: -45, y: 38, c: '#95D5B2' },
              { x: 60, y: 32, c: '#F4B860' },
              { x: 10, y: -48, c: '#FAF8F3' },
              { x: -18, y: 45, c: '#D8F3DC' },
            ].map((p, idx) => (
              <motion.span
                key={idx}
                initial={{ opacity: 1, scale: 0, x: 0, y: 0 }}
                animate={{ opacity: 0, scale: 1.4, x: p.x, y: p.y }}
                transition={{ duration: 0.85, ease: 'easeOut' }}
                style={{ backgroundColor: p.c }}
                className="absolute left-1/2 top-1/2 h-2.5 w-2.5 rounded-xs"
              />
            ))}
          </div>
        )}

        {/* Glitch bar when unsolved */}
        {!isLevelSolved && (
          <motion.div
            animate={{ x: [-8, 12, -4, 0] }}
            transition={{ repeat: Infinity, duration: 2.4, repeatType: 'mirror' }}
            className="mt-3 h-1 w-2/3 bg-[#D95D39]/70"
          />
        )}
      </div>

      {/* Answer Slots */}
      <motion.div
        animate={shake ? { x: [-8, 8, -6, 6, 0] } : { x: 0 }}
        transition={{ duration: 0.32 }}
        className="flex items-center justify-center gap-2 py-2"
      >
        {level.word.split('').map((_, slotIdx) => {
          const char = currentWord[slotIdx] || ''
          return (
            <div
              key={slotIdx}
              style={{
                backgroundColor: char ? 'var(--accent-soft)' : 'var(--surface-alt)',
                borderColor: char ? 'var(--accent)' : 'var(--border)',
              }}
              className="flex h-12 w-11 items-center justify-center rounded-md border-2 font-pixel text-lg font-bold"
            >
              {char || '·'}
            </div>
          )
        })}
      </motion.div>

      {/* Letter Tiles */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {level.scrambled.map((letter, idx) => {
          const used = pickedIndices.includes(idx)
          return (
            <motion.button
              key={`${levelIdx}-${idx}`}
              type="button"
              whileHover={!used ? { y: -3 } : undefined}
              whileTap={!used ? { scale: 0.92 } : undefined}
              disabled={used || isLevelSolved}
              onClick={() => handlePick(idx)}
              style={{
                backgroundColor: used ? 'var(--surface-alt)' : 'var(--surface)',
                borderColor: 'var(--border)',
              }}
              className={`h-11 w-11 rounded-md border-2 font-pixel text-base font-bold transition-opacity cursor-pointer ${
                used
                  ? 'opacity-30 cursor-not-allowed'
                  : 'shadow-[3px_3px_0px_var(--shadow)] hover:bg-[var(--accent-soft)]'
              }`}
            >
              {letter}
            </motion.button>
          )
        })}
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between pt-2 border-t border-[var(--border)]/20">
        <button
          type="button"
          onClick={() => {
            playClick()
            setPickedIndices([])
          }}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Ulang Huruf
        </button>

        {isLevelSolved && (
          <button
            type="button"
            onClick={handleNext}
            style={{
              backgroundColor: 'var(--accent)',
              borderColor: 'var(--border)',
            }}
            className="inline-flex items-center gap-1.5 rounded-md border-2 px-3.5 py-1.5 text-xs font-bold text-[#FAF8F3] shadow-[3px_3px_0px_var(--shadow)] cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5" />
            {allCleared && levelIdx === LEVELS.length - 1
              ? 'Main Lagi dari Awal'
              : 'Lanjut Pulau Berikutnya →'}
          </button>
        )}
      </div>

      {/* Direct Link to Full Game on Itch.io */}
      <div
        style={{
          backgroundColor: 'var(--surface-alt)',
          borderColor: 'var(--border)',
        }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-md border-2 p-3.5"
      >
        <div className="space-y-0.5">
          <p className="text-xs font-extrabold">Ingin main versi lengkapnya?</p>
          <p className="text-[11px] text-[var(--ink-muted)] leading-snug">
            Game <strong>Aksara Loka</strong> (Unity 2D Pixel Art, dialog interaktif, combat & ending sinematik) sudah tersedia di Itch.io.
          </p>
        </div>
        <a
          href={PROFILE.itchUrl}
          target="_blank"
          rel="noreferrer"
          onClick={() => playClick()}
          style={{
            backgroundColor: 'var(--accent)',
            borderColor: 'var(--border)',
          }}
          className="inline-flex shrink-0 items-center gap-1.5 self-start sm:self-center rounded-md border-2 px-3 py-2 text-xs font-bold text-[#FAF8F3] shadow-[3px_3px_0px_var(--shadow)]"
        >
          <Gamepad2 className="h-3.5 w-3.5" />
          Buka di Itch.io
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  )
}
