'use client'

import { useEffect, useRef, useState } from 'react'

const COUNT_DURATION_MS = 1600

type AnimatedCountProps = {
  end: number
  decimals?: number
  suffix?: string
}

export function AnimatedCount({ end, decimals = 0, suffix = '' }: AnimatedCountProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const [current, setCurrent] = useState(end)

  useEffect(() => {
    const element = ref.current
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    const countUp = () => {
      const startedAt = performance.now()
      const step = (now: number) => {
        const progress = Math.min((now - startedAt) / COUNT_DURATION_MS, 1)
        setCurrent(end * (1 - (1 - progress) ** 3))
        if (progress < 1) frame = requestAnimationFrame(step)
      }
      setCurrent(0)
      frame = requestAnimationFrame(step)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        countUp()
      },
      { threshold: 0.5 },
    )
    observer.observe(element)

    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [end])

  return <span ref={ref}>{`${current.toFixed(decimals)}${suffix}`}</span>
}
