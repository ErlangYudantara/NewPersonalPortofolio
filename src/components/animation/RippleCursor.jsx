import { useEffect, useRef } from 'react'

const TEXT_FIELDS = 'input, textarea, [contenteditable="true"]'

export default function RippleCursor() {
  const layerRef = useRef(null)
  const dotRef = useRef(null)

  useEffect(() => {
    // Hanya untuk perangkat dengan mouse, bukan layar sentuh
    if (!window.matchMedia('(pointer: fine)').matches) return

    const layer = layerRef.current
    const dot = dotRef.current
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let last = { x: 0, y: 0 }

    // Sembunyikan kursor bawaan, kecuali di kolom teks
    const style = document.createElement('style')
    style.textContent = `
      *, *::before, *::after { cursor: none !important; }
      ${TEXT_FIELDS} { cursor: text !important; }
    `
    document.head.appendChild(style)

    const ripple = (x, y, size, duration) => {
      if (reducedMotion) return
      const ring = document.createElement('span')
      ring.style.cssText = `position:absolute;left:${x - size / 2}px;top:${y - size / 2}px;width:${size}px;height:${size}px;border:1.5px solid #fff;border-radius:50%;`
      layer.appendChild(ring)
      ring.animate(
        [
          { transform: 'scale(0.2)', opacity: 0.8 },
          { transform: 'scale(1)', opacity: 0 },
        ],
        { duration, easing: 'ease-out' },
      ).onfinish = () => ring.remove()
    }

    const move = (e) => {
      if (e.pointerType !== 'mouse') return
      const { clientX: x, clientY: y } = e
      dot.style.transform = `translate(${x}px, ${y}px)`
      dot.style.opacity = e.target.closest(TEXT_FIELDS) ? '0' : '1'

      // Riak baru setiap mouse bergerak sejauh 40px
      if (Math.hypot(x - last.x, y - last.y) > 40) {
        ripple(x, y, 44, 600)
        last = { x, y }
      }
    }

    const down = (e) => {
      if (e.pointerType !== 'mouse') return
      // Klik: tiga riak bertingkat
      ;[60, 100, 140].forEach((size, i) => ripple(e.clientX, e.clientY, size, 500 + i * 200))
    }

    const hide = () => {
      dot.style.opacity = '0'
    }

    window.addEventListener('pointermove', move)
    window.addEventListener('pointerdown', down)
    document.documentElement.addEventListener('pointerleave', hide)

    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', down)
      document.documentElement.removeEventListener('pointerleave', hide)
      style.remove()
    }
  }, [])

  return (
    // mix-blend-difference: putih tampak hitam di latar putih, tetap putih di latar hitam
    <div
      ref={layerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden mix-blend-difference"
    >
      <div ref={dotRef} className="absolute left-0 top-0 opacity-0">
        <div className="size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" />
      </div>
    </div>
  )
}