"use client"

import { useEffect, useRef } from "react"

/** Soft pointer-following light plus a small ring that opens over interactive elements. Fine pointers only. */
export function Cursor() {
  const ring = useRef<HTMLDivElement>(null)
  const light = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (!fine || reduce) return

    let tx = window.innerWidth / 2
    let ty = window.innerHeight / 3
    let x = tx
    let y = ty
    let lx = tx
    let ly = ty
    let hot = false
    let seen = false
    let raf = 0

    const onMove = (e: PointerEvent) => {
      tx = e.clientX
      ty = e.clientY
      if (!seen && ring.current) {
        seen = true
        ring.current.style.opacity = "1"
      }
      const t = e.target as HTMLElement | null
      hot = !!t?.closest("a, button, input, textarea, [data-cursor]")
    }
    const tick = () => {
      x += (tx - x) * 0.22
      y += (ty - y) * 0.22
      lx += (tx - lx) * 0.07
      ly += (ty - ly) * 0.07
      if (ring.current) {
        ring.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${hot ? 1.9 : 1})`
        ring.current.style.borderColor = hot ? "hsl(38 58% 72% / 0.9)" : "hsl(40 20% 93% / 0.5)"
      }
      if (light.current) {
        light.current.style.background = `radial-gradient(640px circle at ${lx}px ${ly}px, hsl(38 58% 72% / 0.075), transparent 62%)`
      }
      raf = requestAnimationFrame(tick)
    }
    window.addEventListener("pointermove", onMove, { passive: true })
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("pointermove", onMove)
    }
  }, [])

  return (
    <>
      <div ref={light} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0" />
      <div
        ref={ring}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[60] h-7 w-7 rounded-full border opacity-0 transition-[opacity,border-color] duration-300 max-md:hidden"
      />
    </>
  )
}
