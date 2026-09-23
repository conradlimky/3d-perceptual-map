"use client"

import { useEffect, useRef } from "react"
import { animate, stagger } from "animejs"

// A real, running anime.js v4 animation — proof this dependency actually
// works in this project, not just a name in package.json. Five dots
// bouncing with a staggered delay, looped.
export function AnimeJsDemo() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const dots = el.querySelectorAll<HTMLSpanElement>("[data-dot]")
    const animation = animate(dots, {
      translateY: [0, -14, 0],
      duration: 900,
      delay: stagger(100),
      loop: true,
      ease: "inOutSine",
    })
    return () => {
      animation.pause()
    }
  }, [])

  return (
    <div ref={containerRef} className="flex items-center gap-2">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} data-dot className="size-3 rounded-full bg-primary" />
      ))}
    </div>
  )
}
