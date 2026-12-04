'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'

const objectives = [
  {
    title: 'Mount Everest',
    region: 'Nepal / Khumbu',
    category: '8000m',
    duration: '60 days',
    altitude: '8,848.86 m',
    price: '$68,500',
    image: '/everest-card.png',
    href: '/expeditions/everest',
    featured: true,
  },
  {
    title: 'K2',
    region: 'Pakistan / Karakoram',
    category: '8000m',
    duration: '65 days',
    altitude: '8,611 m',
    price: '$72,000',
    image: '/k2-card.png',
    href: 'mailto:expeditions@himalayanzen.com?subject=K2%20Expedition%20Dossier',
    featured: false,
  },
  {
    title: 'Kangchenjunga',
    region: 'East Nepal / Sikkim border',
    category: '8000m',
    duration: '55 days',
    altitude: '8,586 m',
    price: '$62,000',
    image: '/kangchenjunga-card.png',
    href: 'mailto:expeditions@himalayanzen.com?subject=Kangchenjunga%20Expedition%20Dossier',
    featured: false,
  },
  {
    title: 'Manaslu',
    region: 'Nepal / Gorkha',
    category: '8000m',
    duration: '42 days',
    altitude: '8,163 m',
    price: '$28,500',
    image: '/manaslu-card.png',
    href: 'mailto:expeditions@himalayanzen.com?subject=Manaslu%20Expedition%20Dossier',
    featured: false,
  },
  {
    title: 'Lobuche East Peak',
    region: 'Nepal / Khumbu',
    category: 'prep',
    duration: '18 days',
    altitude: '6,119 m',
    price: '$4,850',
    image: '/lobuche-card.png',
    href: 'mailto:expeditions@himalayanzen.com?subject=Lobuche%20East%20Dossier',
    featured: false,
  },
  {
    title: 'Annapurna Sanctuary',
    region: 'Nepal / Annapurna',
    category: 'prep',
    duration: '16 days',
    altitude: '5,663 m',
    price: '$3,950',
    image: '/annapurna-card.png',
    href: 'mailto:expeditions@himalayanzen.com?subject=Annapurna%20Sanctuary%20Dossier',
    featured: false,
  },
]

const filters = [
  { id: 'all', label: 'ALL OBJECTIVES' },
  { id: '8000m', label: '8,000M GIANTS' },
  { id: 'prep', label: '6,000M PREPARATION' },
] as const

type FilterId = (typeof filters)[number]['id']

export function ExpeditionDirectory() {
  const [activeFilter, setActiveFilter] = useState<FilterId>('all')
  const visibleObjectives = activeFilter === 'all'
    ? objectives
    : objectives.filter((objective) => objective.category === activeFilter)

  return (
    <section
      className="bg-[#f9f9fb] py-24 max-[600px]:py-16"
      id="expedition-grid"
      aria-labelledby="objectives-heading"
    >
      <div className="mx-auto w-[min(1290px,calc(100%_-_64px))]">
        <div className="mb-8 grid gap-4">
          <div>
            <span className="font-[monospace] text-[10px] font-semibold tracking-[0.11em] text-[#0284c7]">SELECT YOUR OBJECTIVE</span>
            <h2 id="objectives-heading" className="text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold leading-none uppercase">
              Expedition packages
            </h2>
          </div>
          <p className="max-w-[44rem] leading-[1.65] text-[#475569]">Open any package for its route, team, and dates.</p>
        </div>

        <div className="mb-8 flex flex-wrap gap-[5px]" role="group" aria-label="Filter expedition packages">
          {filters.map((filter) => {
            const count = filter.id === 'all' ? objectives.length : objectives.filter((item) => item.category === filter.id).length
            const isActive = activeFilter === filter.id
            return (
              <button
                type="button"
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                aria-pressed={isActive}
                className={`flex cursor-pointer items-center gap-1.5 border-0 px-3 py-[9px] font-hz-display text-[9px] font-semibold tracking-[0.08em] transition-[background-color,color] duration-[180ms] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284c7] ${
                  isActive ? 'bg-[#111] text-white' : 'bg-[#f4f5f6] text-[#202326] hover:bg-[#e5e7eb]'
                }`}
              >
                <span>{filter.label}</span>
                <small className={`font-[monospace] text-[8px] font-medium ${isActive ? 'text-[#cbd5e1]' : 'text-[#899198]'}`}>
                  [{String(count).padStart(2, '0')}]
                </small>
              </button>
            )
          })}
        </div>

        <div
          className="grid gap-5 grid-cols-[repeat(auto-fill,minmax(min(100%,17rem),1fr))]"
          aria-live="polite"
        >
          {visibleObjectives.map((objective) => (
            <div
              className="min-w-0 supports-[animation-timeline:view()]:animate-exp-rise supports-[animation-timeline:view()]:[animation-timeline:view()] supports-[animation-timeline:view()]:[animation-range:entry_0%_cover_32%] motion-reduce:animate-none"
              data-scroll-rise
              key={objective.title}
            >
              <article className="group flex h-full flex-col overflow-hidden bg-white transition-[transform,box-shadow] duration-[450ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] hover:-translate-y-1.5 hover:shadow-[0_28px_48px_-28px_rgb(10_15_22/0.55)]">
                <Link href={objective.href} className="flex h-full flex-col text-inherit no-underline">
                  <div className="relative aspect-[4/5] overflow-hidden bg-[#0a0f16] text-white">
                    <Image
                      src={objective.image}
                      alt=""
                      fill
                      sizes="(max-width: 700px) 100vw, (max-width: 1050px) 50vw, 25vw"
                      className="object-cover transition-transform duration-[800ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.06]"
                    />
                    <span className="absolute inset-0 bg-[linear-gradient(180deg,rgb(10_15_22/0)_40%,rgb(10_15_22/0.9)_100%)]" aria-hidden="true" />
                    {objective.featured ? (
                      <span className="absolute top-4 left-4 bg-[#2563eb] px-[0.6rem] py-[0.35rem] text-[0.6875rem] font-bold tracking-[0.12em] uppercase">
                        Flagship
                      </span>
                    ) : null}
                    <div className="absolute right-5 bottom-5 left-5 grid gap-[0.4rem]">
                      <span className="text-[0.6875rem] font-bold tracking-[0.14em] text-[#93b4ff] uppercase">{objective.region}</span>
                      <h3 className="text-2xl leading-[1.05] font-extrabold uppercase">{objective.title}</h3>
                      <span className="text-[0.8125rem] tracking-[0.02em] text-white/[0.78]">{objective.duration} · {objective.altitude}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-4 border border-t-0 border-slate-900/10 px-5 py-4">
                    <p className="text-sm text-slate-600">
                      From <strong className="ml-1 text-lg font-extrabold text-slate-900">{objective.price}</strong>
                    </p>
                    <span
                      className="grid h-10 w-10 place-items-center border border-slate-900/15 text-slate-900 transition-[background-color,border-color,color,transform] duration-300 ease-[ease] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-[#2563eb] group-hover:bg-[#2563eb] group-hover:text-white"
                      aria-hidden="true"
                    >
                      <ArrowUpRight size={16} />
                    </span>
                  </div>
                </Link>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
