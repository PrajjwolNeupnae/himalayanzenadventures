'use client'

import { useEffect } from 'react'

const REVEAL_ROOT_MARGIN = '0px 0px -8% 0px'

export function ScrollReveal() {
  useEffect(() => {
    const root = document.documentElement
    const targets = document.querySelectorAll<HTMLElement>('[data-reveal]')
    root.classList.add('reveal-ready')

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-revealed')
          observer.unobserve(entry.target)
        }
      },
      { rootMargin: REVEAL_ROOT_MARGIN, threshold: 0.12 },
    )
    targets.forEach((target) => observer.observe(target))

    return () => {
      observer.disconnect()
      root.classList.remove('reveal-ready')
    }
  }, [])

  return null
}
