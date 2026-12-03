'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'
import { ArrowRight } from 'lucide-react'

export function ExpeditionHero() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video || !window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    video.pause()
  }, [])

  return (
    <section className="exp-hero" aria-labelledby="expeditions-title">
      <video
        ref={videoRef}
        className="exp-hero-video"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/everest-hero.png"
        aria-hidden="true"
      >
        <source src="/himalayan-banner.mp4" type="video/mp4" />
      </video>
      <div className="exp-hero-scrim" aria-hidden="true" />
      <div className="dir-shell exp-hero-content">
        <span className="exp-hero-kicker">Himalayan Zen Adventure Treks · Season 2026–2027</span>
        <h1 id="expeditions-title">Expeditions &amp; high peaks</h1>
        <p className="exp-hero-lede">
          Guided objectives from the Khumbu Icefall to the Karakoram, led by Sherpa summit teams and planned from our Portland operations desk.
        </p>
        <div className="exp-hero-actions">
          <Link href="#expedition-grid" className="exp-button exp-button-primary">
            View packages <ArrowRight size={15} aria-hidden="true" />
          </Link>
          <Link href="#guides" className="exp-button exp-button-secondary">Meet the guides</Link>
        </div>
      </div>
    </section>
  )
}
