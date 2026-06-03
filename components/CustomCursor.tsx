'use client'
import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let rx = 0, ry = 0
    const onMove = (e: MouseEvent) => {
      const c = cursorRef.current, r = ringRef.current
      if (c) { c.style.left = e.clientX - 5 + 'px'; c.style.top = e.clientY - 5 + 'px' }
      rx += (e.clientX - 18 - rx) * 0.18
      ry += (e.clientY - 18 - ry) * 0.18
      if (r) { r.style.left = rx + 'px'; r.style.top = ry + 'px' }
    }
    let raf: number
    const loop = () => {
      raf = requestAnimationFrame(loop)
      const r = ringRef.current
      if (r) { r.style.left = rx + 'px'; r.style.top = ry + 'px' }
    }
    window.addEventListener('mousemove', onMove)
    loop()
    return () => { window.removeEventListener('mousemove', onMove); cancelAnimationFrame(raf) }
  }, [])

  return (
    <>
      <div ref={cursorRef} className="cursor" style={{position:'fixed',pointerEvents:'none',zIndex:9999}} />
      <div ref={ringRef} className="cursor-ring" style={{position:'fixed',pointerEvents:'none',zIndex:9998}} />
    </>
  )
}
