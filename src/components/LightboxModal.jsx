import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

export default function LightboxModal({ screens, currentIndex, onClose, onNavigate }) {
  const isOpen = screens && screens.length > 0 && currentIndex !== null

  useEffect(() => {
    if (!isOpen) return
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight') onNavigate((currentIndex + 1) % screens.length)
      else if (e.key === 'ArrowLeft') onNavigate((currentIndex - 1 + screens.length) % screens.length)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isOpen, currentIndex, screens, onClose, onNavigate])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[900] flex flex-col items-center justify-center bg-black/85 p-4 sm:p-8 backdrop-blur-md"
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="fixed top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Image Container */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[82vh] max-w-4xl items-center justify-center gap-4"
          >
            {screens.length > 1 && (
              <button
                type="button"
                onClick={() => onNavigate((currentIndex - 1 + screens.length) % screens.length)}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            <motion.img
              key={screens[currentIndex].src}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
              src={screens[currentIndex].src}
              alt={screens[currentIndex].caption}
              className="max-h-[78vh] max-w-[78vw] rounded-2xl object-contain shadow-2xl border border-white/15 bg-[#0F172A]"
            />

            {screens.length > 1 && (
              <button
                type="button"
                onClick={() => onNavigate((currentIndex + 1) % screens.length)}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>

          {/* Caption */}
          <div className="mt-4 text-center text-white">
            <p className="text-sm font-semibold">{screens[currentIndex].caption}</p>
            <p className="mt-0.5 font-mono-code text-xs text-white/60">
              {currentIndex + 1} / {screens.length}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
