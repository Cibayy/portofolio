import { AnimatePresence, motion } from 'framer-motion'

const COLORS = ['#D95D39', '#2D6A4F', '#F4B860', '#3A6EA5', '#E87A56', '#FAF8F3']

const PIECES = Array.from({ length: 28 }, (_, i) => {
  const angle = (i / 28) * Math.PI * 2 + (i % 3) * 0.15
  const distance = 120 + (i % 5) * 55
  return {
    id: i,
    x: Math.cos(angle) * distance,
    y: Math.sin(angle) * distance - 60,
    rotate: (i % 2 === 0 ? 1 : -1) * (160 + i * 18),
    color: COLORS[i % COLORS.length],
    size: 7 + (i % 4) * 2,
  }
})

export default function ConfettiBurst({ burstKey }) {
  return (
    <div className="pointer-events-none fixed inset-0 z-[900] overflow-hidden">
      <AnimatePresence>
        {burstKey > 0 && (
          <div key={burstKey} className="absolute left-1/2 top-1/2">
            {PIECES.map((p) => (
              <motion.span
                key={p.id}
                initial={{ opacity: 1, x: 0, y: 0, scale: 0.4, rotate: 0 }}
                animate={{
                  opacity: [1, 1, 0],
                  x: p.x,
                  y: p.y + 110,
                  scale: [0.6, 1.15, 0.8],
                  rotate: p.rotate,
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  backgroundColor: p.color,
                  width: p.size,
                  height: p.size * 0.7,
                }}
                className="absolute rounded-[2px] border border-black/30"
              />
            ))}
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
