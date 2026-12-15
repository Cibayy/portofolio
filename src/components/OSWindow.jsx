import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Minus, Square, X, Minimize2 } from 'lucide-react'
import { playClick } from '../utils/sound'

export default function OSWindow({
  id,
  title,
  badge,
  isActive,
  isMaximized,
  zIndex,
  defaultPosition,
  defaultSize,
  onFocus,
  onClose,
  onMinimize,
  onToggleMaximize,
  children,
}) {
  const [pos, setPos] = useState(() => ({
    x: defaultPosition.x,
    y: defaultPosition.y,
  }))
  const [size, setSize] = useState(() => ({
    width: defaultSize.width,
    height: defaultSize.height,
  }))
  const [isDragging, setIsDragging] = useState(false)
  const [isResizing, setIsResizing] = useState(false)
  const dragStateRef = useRef(null)

  const handleResizePointerDown = (e) => {
    if (isMaximized || window.innerWidth < 768) return
    e.stopPropagation()
    e.preventDefault()
    onFocus(id)

    const startX = e.clientX
    const startY = e.clientY
    const startW = size.width
    const startH = size.height
    setIsResizing(true)

    const handleMove = (moveEvent) => {
      const nextW = Math.max(380, Math.min(startW + (moveEvent.clientX - startX), window.innerWidth - pos.x - 12))
      const nextH = Math.max(300, Math.min(startH + (moveEvent.clientY - startY), window.innerHeight - pos.y - 84))
      setSize({ width: nextW, height: nextH })
    }

    const handleUp = () => {
      setIsResizing(false)
      window.removeEventListener('pointermove', handleMove)
      window.removeEventListener('pointerup', handleUp)
    }

    window.addEventListener('pointermove', handleMove)
    window.addEventListener('pointerup', handleUp)
  }

  const handleTitleBarPointerDown = (e) => {
    // Abaikan klik pada tombol kontrol (tutup/perkecil/perbesar)
    if (e.target.closest('button')) return
    onFocus(id)
    if (window.innerWidth < 768) return

    e.preventDefault()

    let startPosX = pos.x
    let startPosY = pos.y

    // Jika sedang maximize lalu titlebar ditarik, otomatis restore mengikuti kursor
    if (isMaximized) {
      const restoredX = Math.max(
        16,
        Math.min(e.clientX - size.width / 2, window.innerWidth - size.width - 16)
      )
      const restoredY = Math.max(48, e.clientY - 20)
      startPosX = restoredX
      startPosY = restoredY
      setPos({ x: restoredX, y: restoredY })
      onToggleMaximize(id)
    }

    dragStateRef.current = {
      startClientX: e.clientX,
      startClientY: e.clientY,
      originX: startPosX,
      originY: startPosY,
    }
    setIsDragging(true)

    const handlePointerMove = (moveEvent) => {
      if (!dragStateRef.current) return
      const dx = moveEvent.clientX - dragStateRef.current.startClientX
      const dy = moveEvent.clientY - dragStateRef.current.startClientY

      const minX = -(size.width - 140)
      const maxX = window.innerWidth - 140
      const minY = 46
      const maxY = window.innerHeight - 110

      setPos({
        x: Math.max(minX, Math.min(dragStateRef.current.originX + dx, maxX)),
        y: Math.max(minY, Math.min(dragStateRef.current.originY + dy, maxY)),
      })
    }

    const handlePointerUp = () => {
      dragStateRef.current = null
      setIsDragging(false)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerup', handlePointerUp)
    }

    window.addEventListener('pointermove', handlePointerMove)
    window.addEventListener('pointerup', handlePointerUp)
  }

  return (
    <motion.section
      key={id}
      initial={{ opacity: 0, scale: 0.93, y: 16 }}
      animate={{
        opacity: 1,
        scale: 1,
        y: 0,
      }}
      exit={{
        opacity: 0,
        scale: 0.9,
        y: 20,
        transition: { duration: 0.16 },
      }}
      transition={{
        type: 'spring',
        stiffness: 380,
        damping: 30,
      }}
      style={{
        zIndex,
        position: 'fixed',
        left: isMaximized ? 0 : pos.x,
        top: isMaximized ? 44 : pos.y,
        width: isMaximized ? '100vw' : size.width,
        height: isMaximized ? 'calc(100vh - 116px)' : size.height,
        backgroundColor: 'var(--surface)',
        borderColor: 'var(--border)',
        transition:
          isDragging || isResizing
            ? 'none'
            : 'left 0.2s cubic-bezier(0.22, 1, 0.36, 1), top 0.2s cubic-bezier(0.22, 1, 0.36, 1), width 0.2s cubic-bezier(0.22, 1, 0.36, 1), height 0.2s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      onPointerDown={() => onFocus(id)}
      className={`flex flex-col border-2 overflow-hidden max-w-[100vw] ${
        isMaximized
          ? 'rounded-none border-x-0'
          : 'rounded-lg max-md:!left-2 max-md:!right-2 max-md:!top-12 max-md:!w-[calc(100vw-16px)] max-md:!h-[calc(100vh-136px)]'
      } ${isActive ? 'retro-shadow-active' : 'retro-shadow opacity-[0.97]'}`}
    >
      {/* Classic Retro Title Bar */}
      <div
        onPointerDown={handleTitleBarPointerDown}
        onDoubleClick={() => {
          playClick()
          onToggleMaximize(id)
        }}
        style={{
          borderColor: 'var(--border)',
          backgroundColor: isActive ? 'var(--surface-alt)' : 'var(--surface)',
        }}
        className={`flex h-10 shrink-0 items-center justify-between border-b-2 px-3 select-none ${
          isDragging ? 'md:cursor-grabbing' : 'md:cursor-grab'
        } ${isActive ? 'retro-stripes' : ''}`}
      >
        {/* Left traffic controls */}
        <div className="flex items-center gap-1.5 z-10">
          <button
            type="button"
            aria-label="Tutup jendela"
            onClick={(e) => {
              e.stopPropagation()
              onClose(id)
            }}
            style={{ borderColor: 'var(--border)' }}
            className="group flex h-5 w-5 items-center justify-center rounded-sm border-[1.5px] bg-[#E86A58] text-[#191917] hover:brightness-95 active:translate-y-[1px] cursor-pointer"
          >
            <X className="h-3 w-3 opacity-80 group-hover:opacity-100" strokeWidth={2.8} />
          </button>
          <button
            type="button"
            aria-label="Perkecil jendela"
            onClick={(e) => {
              e.stopPropagation()
              onMinimize(id)
            }}
            style={{ borderColor: 'var(--border)' }}
            className="group flex h-5 w-5 items-center justify-center rounded-sm border-[1.5px] bg-[#F4B860] text-[#191917] hover:brightness-95 active:translate-y-[1px] cursor-pointer"
          >
            <Minus className="h-3 w-3 opacity-80 group-hover:opacity-100" strokeWidth={2.8} />
          </button>
          <button
            type="button"
            aria-label="Perbesar jendela"
            onClick={(e) => {
              e.stopPropagation()
              onToggleMaximize(id)
            }}
            style={{ borderColor: 'var(--border)' }}
            className="hidden md:flex group h-5 w-5 items-center justify-center rounded-sm border-[1.5px] bg-[#64B687] text-[#191917] hover:brightness-95 active:translate-y-[1px] cursor-pointer"
          >
            {isMaximized ? (
              <Minimize2 className="h-2.5 w-2.5 opacity-80 group-hover:opacity-100" strokeWidth={2.8} />
            ) : (
              <Square className="h-2.5 w-2.5 opacity-80 group-hover:opacity-100" strokeWidth={2.8} />
            )}
          </button>
        </div>

        {/* Centered title pill */}
        <div
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--border)',
          }}
          className="flex items-center gap-2 rounded-sm border px-2.5 py-0.5 text-xs font-semibold tracking-tight"
        >
          <span className="truncate max-w-[170px] sm:max-w-[260px]">{title}</span>
          {badge && (
            <span
              style={{
                backgroundColor: 'var(--accent-soft)',
                color: 'var(--accent)',
              }}
              className="hidden sm:inline font-mono-code text-[10px] px-1.5 py-0.2 rounded"
            >
              {badge}
            </span>
          )}
        </div>

        {/* Right spacer / drag hint */}
        <div className="hidden sm:flex items-center gap-1 font-mono-code text-[10px] text-[var(--ink-muted)]">
          <span>{isActive ? 'AKTIF' : 'IDLE'}</span>
        </div>
      </div>

      {/* Window Content */}
      <div className="os-scroll flex-1 overflow-y-auto overflow-x-hidden select-text">
        {children}
      </div>

      {/* Bottom-right retro resize grip (desktop) */}
      {!isMaximized && (
        <div
          onPointerDown={handleResizePointerDown}
          title="Tarik untuk ubah ukuran jendela"
          className="hidden md:flex absolute bottom-0 right-0 h-5 w-5 cursor-nwse-resize items-end justify-end p-1 opacity-55 hover:opacity-100"
        >
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <line x1="9" y1="1" x2="1" y2="9" stroke="currentColor" strokeWidth="1.5" />
            <line x1="9" y1="5" x2="5" y2="9" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </div>
      )}
    </motion.section>
  )
}
