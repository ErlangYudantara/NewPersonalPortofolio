import { useRef } from 'react'

export default function TiltCard({ children, className = '', maxTilt = 10, radius = '32px' }) {
  const cardRef = useRef(null)
  const glareRef = useRef(null)

  const handleMove = (e) => {
    if (e.pointerType !== 'mouse') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    // Posisi mouse relatif terhadap kartu (0 sampai 1)
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height

    const rotateY = (x - 0.5) * 2 * maxTilt
    const rotateX = (0.5 - y) * 2 * maxTilt

    cardRef.current.style.transform =
      `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`
    glareRef.current.style.background =
      `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(255,255,255,0.28), rgba(34,211,238,0.12) 30%, transparent 60%)`
    glareRef.current.style.opacity = '1'
  }

  const handleLeave = () => {
    cardRef.current.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) scale(1)'
    glareRef.current.style.opacity = '0'
  }

  return (
    // Div luar diam supaya area mouse tidak ikut bergerak (mencegah getar di tepi)
    <div className={`grid ${className}`} onPointerMove={handleMove} onPointerLeave={handleLeave}>
      <div
        ref={cardRef}
        className="relative grid transition-transform duration-200 ease-out will-change-transform"
        style={{ borderRadius: radius }}
      >
        {children}
        <div
          ref={glareRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 opacity-0 mix-blend-screen transition-opacity duration-300"
          style={{ borderRadius: radius }}
        />
      </div>
    </div>
  )
}