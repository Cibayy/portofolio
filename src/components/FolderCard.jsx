import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function FolderCard({ folder, lang, onOpen }) {
  return (
    <motion.button
      type="button"
      onClick={() => onOpen(folder.id)}
      initial="rest"
      whileHover="hover"
      whileTap={{ scale: 0.98 }}
      className="group relative flex w-full flex-col text-left cursor-pointer focus:outline-none"
    >
      {/* Folder Tab + Backplate */}
      <div className="relative h-56 sm:h-60 w-full pt-8">
        {/* Top Folder Tab */}
        <div
          style={{ backgroundColor: folder.tabColor }}
          className="absolute top-3 left-0 h-8 w-28 rounded-t-2xl opacity-90"
        />

        {/* Backplate */}
        <div
          style={{ backgroundColor: folder.tabColor }}
          className="absolute inset-x-0 top-8 bottom-0 rounded-2xl opacity-85"
        />

        {/* 3 Stacked Preview Cards Peeking Out (Fan out on hover!) */}
        <div className="absolute inset-x-4 top-2 bottom-16 flex items-end justify-center pointer-events-none">
          {folder.previews.map((src, idx) => {
            const restRotate = idx === 0 ? -7 : idx === 1 ? 0 : 7
            const hoverRotate = idx === 0 ? -13 : idx === 1 ? 0 : 13
            const restX = idx === 0 ? -42 : idx === 1 ? 0 : 42
            const hoverX = idx === 0 ? -64 : idx === 1 ? 0 : 64
            const hoverY = idx === 1 ? -26 : -18

            return (
              <motion.div
                key={src}
                variants={{
                  rest: { x: restX, y: 0, rotate: restRotate, scale: idx === 1 ? 1 : 0.92 },
                  hover: { x: hoverX, y: hoverY, rotate: hoverRotate, scale: idx === 1 ? 1.04 : 0.96 },
                }}
                transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                style={{ zIndex: idx === 1 ? 20 : 10 }}
                className="absolute h-36 w-24 sm:h-40 sm:w-28 overflow-hidden rounded-xl border-2 border-white/90 bg-white shadow-lg"
              >
                <img
                  src={src}
                  alt={`${folder.title} preview ${idx + 1}`}
                  className="h-full w-full object-cover object-top"
                  loading="lazy"
                />
              </motion.div>
            )
          })}
        </div>

        {/* Front Glassy/Gradient Folder Pocket */}
        <motion.div
          variants={{
            rest: { y: 0 },
            hover: { y: 4 },
          }}
          transition={{ type: 'spring', stiffness: 350, damping: 26 }}
          className={`absolute inset-x-0 bottom-0 z-30 flex h-[116px] flex-col justify-between rounded-2xl bg-gradient-to-br ${folder.gradient} p-5 text-white shadow-xl border border-white/15`}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono-code text-[10px] font-semibold tracking-widest uppercase text-white/80">
              {folder.count[lang]}
            </span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 transition-transform group-hover:translate-x-1">
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </div>

          <div>
            <h3 className="font-display text-xl font-bold leading-tight tracking-tight">
              {folder.title}
            </h3>
            <p className="mt-1 line-clamp-1 text-xs text-white/75">
              {folder.subtitle[lang]}
            </p>
          </div>
        </motion.div>
      </div>
    </motion.button>
  )
}
