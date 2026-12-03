'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { regions } from '@/lib/regions'

const ANGLE_STEP = 360 / regions.length

export function RegionSelector() {
  const [activeId, setActiveId] = useState(regions[0].id)
  const activeRegion = regions.find((region) => region.id === activeId) ?? regions[0]

  return (
    <section id="regions" aria-labelledby="regions-title" className="bg-white py-24">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
        <div className="relative h-[200px] overflow-hidden sm:h-[300px] lg:h-[490px] [&:hover_*]:[animation-play-state:paused]">
          <div className="absolute bottom-0 left-1/2 size-0 origin-bottom scale-50 animate-region-spin sm:scale-[0.8] lg:scale-[1.3] motion-reduce:animate-none">
            {regions.map((region, index) => {
              const angle = index * ANGLE_STEP
              const isActive = region.id === activeRegion.id

              return (
                <div
                  key={region.id}
                  className="absolute left-0 top-0 size-0"
                  style={{ transform: `rotate(${angle}deg) translateY(-250px)` }}
                >
                  <button
                    type="button"
                    aria-pressed={isActive}
                    aria-label={`${region.name}, ${region.packages.length} ${region.packages.length === 1 ? 'package' : 'packages'}`}
                    onClick={() => setActiveId(region.id)}
                    className={`absolute left-0 top-0 size-[150px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[28px] bg-neutral-900 shadow-lg transition-transform duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 ${
                      isActive ? 'outline-3 outline-offset-4 outline-solid outline-blue-600' : ''
                    }`}
                  >
                    <Image src={region.image} alt="" fill sizes="150px" className="object-cover" />
                    <span className="absolute inset-0" style={{ transform: `rotate(${-angle}deg)` }}>
                      <span className="absolute inset-0 flex animate-region-counter flex-col justify-end bg-linear-to-t from-neutral-900/85 via-neutral-900/20 to-transparent p-4 text-left motion-reduce:animate-none">
                        <span className="font-hz-display text-xl uppercase leading-none text-white">{region.name}</span>
                        <span className="mt-1 text-xs tracking-[0.12em] text-white/80 uppercase">
                          {region.packages.length} {region.packages.length === 1 ? 'package' : 'packages'}
                        </span>
                      </span>
                    </span>
                  </button>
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
