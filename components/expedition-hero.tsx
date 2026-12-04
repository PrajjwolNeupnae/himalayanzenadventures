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
    <section
      className="relative isolate flex min-h-[min(88vh,760px)] items-end overflow-hidden bg-[#0a0f16] text-white"
      aria-labelledby="expeditions-title"
    >
      <video
        ref={videoRef}
        className="absolute inset-0 -z-[2] h-full w-full object-cover"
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
      <div
        className="absolute inset-0 -z-[1] bg-[linear-gradient(180deg,rgb(10_15_22/0.35)_0%,rgb(10_15_22/0.5)_40%,rgb(10_15_22/0.94)_100%)]"
        aria-hidden="true"
      />
      <div className="mx-auto grid w-[min(1290px,calc(100%_-_64px))] max-w-[46rem] gap-5 pt-32 pb-16 max-[600px]:pt-28 max-[600px]:pb-12 [&>*]:animate-exp-fade-up [&>*:nth-child(2)]:[animation-delay:0.1s] [&>*:nth-child(3)]:[animation-delay:0.2s] [&>*:nth-child(4)]:[animation-delay:0.3s] motion-reduce:[&>*]:animate-none">
        <span className="text-[0.75rem] font-bold tracking-[0.16em] text-[#93b4ff] uppercase">
          Himalayan Zen Adventure Treks · Season 2026–2027
        </span>
        <h1
          id="expeditions-title"
          className="text-[clamp(3rem,8vw,6.5rem)] font-extrabold leading-[0.92] tracking-[-0.02em] uppercase"
        >
          Expeditions &amp; high peaks
        </h1>
        <p className="max-w-xl text-[1.125rem] leading-[1.6] text-white/[0.86]">
          Guided objectives from the Khumbu Icefall to the Karakoram, led by Sherpa summit teams and planned from our Portland operations desk.
        </p>
        <div className="mt-2 flex flex-wrap gap-3">
          <Link
            href="#expedition-grid"
            className="inline-flex items-center gap-2 bg-[#2563eb] px-5 py-[0.9rem] text-[0.8125rem] font-bold tracking-[0.08em] text-white no-underline uppercase transition-[transform,background-color] duration-200 ease-[ease] hover:-translate-y-0.5 hover:bg-[#1d4ed8]"
          >
            View packages <ArrowRight size={15} aria-hidden="true" />
          </Link>
          <Link
            href="#guides"
            className="inline-flex items-center gap-2 border border-white/60 px-5 py-[0.9rem] text-[0.8125rem] font-bold tracking-[0.08em] text-white no-underline uppercase transition-[transform,background-color] duration-200 ease-[ease] hover:-translate-y-0.5 hover:bg-white/[0.12]"
          >
            Meet the guides
          </Link>
        </div>
      </div>
    </section>
  )
}
