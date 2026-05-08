'use client'

import { useEffect, useRef, useState } from 'react'

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&'

interface RandomizedTextEffectProps {
  text: string
  className?: string
  duration?: number   // total ms for the effect
  fps?: number        // how fast to scramble
}

export function RandomizedTextEffect({
  text,
  className,
  duration = 900,
  fps = 40,
}: RandomizedTextEffectProps) {
  const [display, setDisplay] = useState('')
  const frame = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    let start: number | null = null
    const interval = 1000 / fps

    const tick = (timestamp: number) => {
      if (!start) start = timestamp
      const elapsed = timestamp - start
      const progress = Math.min(elapsed / duration, 1)
      const revealed = Math.floor(progress * text.length)

      const scrambled = text
        .split('')
        .map((char, i) => {
          if (char === ' ') return ' '
          if (i < revealed) return char
          return CHARS[Math.floor(Math.random() * CHARS.length)]
        })
        .join('')

      setDisplay(scrambled)

      if (progress < 1) {
        frame.current = setTimeout(() => requestAnimationFrame(tick), interval)
      }
    }

    requestAnimationFrame(tick)
    return () => { if (frame.current) clearTimeout(frame.current) }
  }, [text, duration, fps])

  return <span className={className}>{display}</span>
}
