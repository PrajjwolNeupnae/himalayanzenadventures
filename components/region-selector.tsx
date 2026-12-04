'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState, type CSSProperties } from 'react'
import { ArrowRight } from 'lucide-react'
import { regions } from '@/lib/regions'

const RING_SLOTS = [...regions, ...regions]
const ANGLE_STEP = 360 / RING_SLOTS.length

export function RegionSelector() {
  const [activeId, setActiveId] = useState(regions[0].id)
  const [highlightedIndex, setHighlightedIndex] = useState<number | null>(null)
  const activeRegion = regions.find((region) => region.id === activeId) ?? regions[0]

  return (
    <section id="regions" aria-labelledby="regions-title" className="cursor-text bg-white py-24">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
        <div
          className="relative overflow-hidden [--card:96px] [--rx:120px] [--ry:150px] sm:[--card:132px] sm:[--rx:300px] sm:[--ry:230px] lg:[--card:150px] lg:[--rx:520px] lg:[--ry:400px] [&:hover_*]:[animation-play-state:paused]"
          style={{ height: 'calc(var(--ry) + var(--card) + 1rem)' }}
        >
          <div className="absolute bottom-0 left-1/2 size-0 animate-region-spin motion-reduce:animate-none">
            {RING_SLOTS.map((region, index) => {
              const angle = index * ANGLE_STEP
              const isActive = region.id === activeRegion.id
              const isHighlighted = highlightedIndex === index
              const isDimmed = highlightedIndex !== null && !isHighlighted
              const isRepeatedSlot = index >= regions.length
              const slotStyle = {
                '--a': `calc(var(--spin) + ${angle}deg)`,
                transform:
                  'translate(calc(sin(var(--a)) * var(--rx) - 50%), calc(cos(var(--a)) * var(--ry) * -1 - var(--card) / 2))',
              } as CSSProperties
              const packageCount = `${region.packages.length} ${region.packages.length === 1 ? 'package' : 'packages'}`

              return (
                <div
                  key={`${region.id}-${index}`}
                  aria-hidden={isRepeatedSlot || undefined}
                  onPointerEnter={() => setHighlightedIndex(index)}
                  onPointerLeave={() => setHighlightedIndex(null)}
                  className={`absolute left-0 top-0 w-[var(--card)] transition-[filter,opacity] duration-300 motion-reduce:transition-none ${
                    isHighlighted ? 'z-10' : ''
                  } ${isDimmed ? 'opacity-40 blur-[3px]' : ''}`}
                  style={slotStyle}
                >
                  <button
                    type="button"
                    tabIndex={isRepeatedSlot ? -1 : undefined}
                    aria-pressed={isActive}
                    aria-label={`${region.name}, ${packageCount}`}
                    onClick={() => setActiveId(region.id)}
                    onFocus={() => setHighlightedIndex(index)}
                    onBlur={() => setHighlightedIndex(null)}
                    className={`relative block size-[var(--card)] cursor-text overflow-hidden rounded-[28px] bg-neutral-900 shadow-lg transition-transform duration-300 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 ${
                      isHighlighted ? 'scale-[1.9]' : ''
                    } ${isActive ? 'outline-3 outline-offset-4 outline-solid outline-blue-600' : ''}`}
                  >
                    <Image src={region.image} alt="" fill sizes="150px" className="object-cover" />
                  </button>
                  <span className="mt-4 block text-center" aria-hidden="true">
                    <span className="block font-hz-display text-xs leading-none whitespace-nowrap text-neutral-900 uppercase sm:text-base lg:text-xl">
                      {region.name}
                    </span>
                    <span className="mt-1 block text-[10px] tracking-[0.12em] whitespace-nowrap text-neutral-500 uppercase lg:text-xs">
                      {packageCount}
                    </span>
                  </span>
                </div>
              )
            })}
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center pb-6">
            <div className="pointer-events-auto max-w-[170px] text-center sm:max-w-[260px] lg:max-w-[300px]">
              <span className="text-xs font-semibold tracking-[0.2em] text-blue-600 uppercase">By area &amp; region</span>
              <h2 id="regions-title" className="mt-3 font-hz-display text-xl leading-tight text-balance text-neutral-900 uppercase sm:text-4xl lg:text-5xl">
                Choose your destination
              </h2>
              <p className="mt-4 hidden text-sm leading-relaxed text-neutral-600 lg:block">
                Select an area to see its treks, summits, and expedition packages.
              </p>
            </div>
          </div>
        </div>

        <div
          className="mt-16 grid gap-10 border-t border-neutral-200 pt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]"
          aria-live="polite"
        >
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] text-blue-600 uppercase">{activeRegion.country}</span>
            <h3 className="mt-3 font-hz-display text-4xl leading-none text-neutral-900 uppercase">{activeRegion.name}</h3>
            <p className="mt-4 max-w-md text-base leading-relaxed text-neutral-600">{activeRegion.summary}</p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {activeRegion.packages.map((pkg) => (
              <li key={pkg.name}>
                <Link
                  href="/expeditions"
                  className="group flex h-full items-center justify-between gap-4 border border-neutral-200 p-5 transition-colors hover:border-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  <span>
                    <span className="block text-base font-semibold text-neutral-900">{pkg.name}</span>
                    <span className="mt-1 block text-sm text-neutral-600">{pkg.duration}</span>
                  </span>
                  <ArrowRight size={16} aria-hidden="true" className="shrink-0 text-blue-600 transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
