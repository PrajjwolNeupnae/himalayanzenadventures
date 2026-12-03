'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { ArrowRight } from 'lucide-react'

const works = [
  {
    title: 'Mount Everest Expedition',
    region: 'Khumbu · Nepal',
    duration: '60–70 days',
    image: '/everest-card.png',
    alt: 'A climber traverses the icefall below Everest',
  },
  {
    title: 'Manaslu Expedition',
    region: 'Mansiri Himal · Nepal',
    duration: '45 days',
    image: '/manaslu-card.png',
    alt: 'A small expedition tent below the snowy Manaslu massif',
  },
  {
    title: 'Lobuche East Peak Climb',
    region: 'Khumbu · Nepal',
    duration: '22 days',
    image: '/lobuche-card.png',
    alt: 'Climbers on a glacier in the Khumbu region',
  },
  {
    title: 'Mount Kailash Yatra',
    region: 'Tibet · Sacred Himalaya',
    duration: '14 days',
    image: '/kailash-card.png',
    alt: 'The sacred peak of Mount Kailash above the Tibetan plateau',
  },
  {
    title: 'Annapurna Sanctuary Trek',
    region: 'Western Himalaya · Nepal',
    duration: '12 days',
    image: '/annapurna-card.png',
    alt: 'Snow-covered Annapurna peaks above the clouds',
  },
  {
    title: 'Mount Hood Climb & Prep',
    region: 'Cascades · Oregon',
    duration: '3–5 days',
    image: '/hood-card.png',
    alt: 'A climber on a snow-covered ridge on Mount Hood',
  },
]

export function WorkIndex() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section id="work" aria-labelledby="work-title" className="bg-neutral-50 py-24">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
        <div className="flex flex-col gap-6 border-b border-neutral-200 pb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] text-blue-600 uppercase">Selected expeditions</span>
            <h2 id="work-title" className="mt-3 font-hz-display text-4xl leading-none text-neutral-900 uppercase sm:text-6xl">
              Work we&apos;re proud of
            </h2>
          </div>
          <Link
            href="/expeditions"
            className="inline-flex shrink-0 items-center gap-2 bg-blue-600 px-6 py-3 text-sm font-semibold tracking-[0.12em] text-white uppercase transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            See more work <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-start">
          <ol className="divide-y divide-neutral-200 border-b border-neutral-200">
            {works.map((work, index) => {
              const isActive = index === activeIndex

              return (
                <li key={work.title}>
                  <Link
                    href="/expeditions"
                    onMouseEnter={() => setActiveIndex(index)}
                    onFocus={() => setActiveIndex(index)}
                    aria-current={isActive ? 'true' : undefined}
                    className={`group flex items-center justify-between gap-6 py-6 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                      isActive ? 'text-blue-600' : 'text-neutral-900'
                    }`}
                  >
                    <span>
                      <span className="block font-hz-display text-3xl leading-none uppercase sm:text-5xl">{work.title}</span>
                      <span className="mt-2 block text-xs tracking-[0.14em] text-neutral-500 uppercase">
                        {work.region} · {work.duration}
                      </span>
                    </span>
                    <ArrowRight
                      size={20}
                      aria-hidden="true"
                      className={`shrink-0 transition-transform ${isActive ? 'translate-x-1' : ''}`}
                    />
                  </Link>
                </li>
              )
            })}
          </ol>

          <div className="relative hidden aspect-[4/5] overflow-hidden bg-neutral-900 lg:sticky lg:top-28 lg:block">
            {works.map((work, index) => (
              <Image
                key={work.image}
                src={work.image}
                alt={index === activeIndex ? work.alt : ''}
                fill
                sizes="40vw"
                className={`object-cover transition-opacity duration-500 ${index === activeIndex ? 'opacity-100' : 'opacity-0'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
