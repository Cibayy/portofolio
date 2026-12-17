import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const BOOT_LOGS = [
  'Selamat datang di Portofolio Muhammad Iqbal Gibrany',
  'Memuat profil & pendidikan (D3 RPLA Telkom University)... [OK]',
  'Memuat 9 proyek Web, Android, Figma UI/UX, Game/VR & AR... [OK]',
  'Menghubungkan tautan Game Aksara Loka (Itch.io)... [OK]',
  'Menyiapkan tampilan desktop interaktif...',
]

export default function BootScreen({ onComplete }) {
  const [visibleCount, setVisibleCount] = useState(1)
  const [progress, setProgress] = useState(12)

  useEffect(() => {
    const logTimer = setInterval(() => {
      setVisibleCount((prev) => {
        if (prev >= BOOT_LOGS.length) {
          clearInterval(logTimer)
          return prev
        }
        return prev + 1
      })
    }, 240)

    const progTimer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progTimer)
          return 100
        }
        return Math.min(100, prev + 14)
      })
    }, 210)

    const doneTimer = setTimeout(() => {
      onComplete()
    }, 2200)

    const handleKey = (e) => {
      if (e.code === 'Space' || e.code === 'Enter' || e.code === 'Escape') {
        onComplete()
      }
    }
    window.addEventListener('keydown', handleKey)

    return () => {
      clearInterval(logTimer)
      clearInterval(progTimer)
      clearTimeout(doneTimer)
      window.removeEventListener('keydown', handleKey)
    }
  }, [onComplete])

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03, filter: 'blur(4px)' }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[999] flex flex-col justify-between bg-[#141715] p-6 sm:p-10 text-[#E6EFE9] font-mono-code"
    >
      <div className="flex items-center justify-between text-xs text-[#8BA396]">
        <span className="font-pixel tracking-wider text-[#5CE6A0]">IQBAL_OS // BOOTLOADER</span>
        <button
          onClick={onComplete}
          className="border border-[#4A5E53] px-2.5 py-1 text-[11px] hover:bg-[#5CE6A0] hover:text-[#141715] transition-colors cursor-pointer"
        >
          LEWATI [SPACE]
        </button>
      </div>

      <div className="mx-auto w-full max-w-xl space-y-5">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center border-2 border-[#5CE6A0] bg-[#1E2723] font-pixel text-2xl text-[#5CE6A0] shadow-[4px_4px_0px_#5CE6A0]">
            IQ
          </div>
          <div>
            <h1 className="font-pixel text-lg sm:text-xl tracking-wide text-[#FAF8F3]">
              IqbalOS v2.6
            </h1>
            <p className="text-xs text-[#98ABA0]">
              Portofolio Interaktif — Muhammad Iqbal Gibrany
            </p>
          </div>
        </div>

        <div className="border border-[#2F3D36] bg-[#0F1210] p-4 text-xs sm:text-[13px] leading-relaxed min-h-[185px]">
          {BOOT_LOGS.slice(0, visibleCount).map((line, i) => (
            <motion.div
              key={line}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.16 }}
              className={i === 0 ? 'text-[#F4B860] mb-1' : 'text-[#C5D6CC]'}
            >
              <span className="text-[#5CE6A0] mr-2">&gt;</span>
              {line}
            </motion.div>
          ))}
          <span className="inline-block h-3.5 w-2 bg-[#5CE6A0] animate-pulse align-middle ml-1" />
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-[11px] text-[#98ABA0]">
            <span>MEMUAT WORKSPACE...</span>
            <span>{progress}%</span>
          </div>
          <div className="h-3 w-full border border-[#4A5E53] bg-[#0F1210] p-0.5">
            <motion.div
              className="h-full bg-[#5CE6A0]"
              initial={{ width: '0%' }}
              animate={{ width: `${progress}%` }}
              transition={{ ease: 'easeOut', duration: 0.2 }}
            />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] text-[#6C8276]">
        <span>BANDUNG · INDONESIA</span>
        <span>STATUS: TERBUKA UNTUK MAGANG</span>
      </div>
    </motion.div>
  )
}
