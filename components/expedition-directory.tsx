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
    <section className="exp-directory dir-objectives" id="expedition-grid" aria-labelledby="objectives-heading">
      <div className="dir-shell">
        <div className="exp-directory-heading">
          <div>
            <span className="dir-kicker">SELECT YOUR OBJECTIVE</span>
            <h2 id="objectives-heading">Expedition packages</h2>
          </div>
          <p>Open any package for its route, team, and dates.</p>
        </div>

        <div className="dir-filter-buttons exp-filters" role="group" aria-label="Filter expedition packages">
          {filters.map((filter) => {
            const count = filter.id === 'all' ? objectives.length : objectives.filter((item) => item.category === filter.id).length
            const isActive = activeFilter === filter.id
            return (
              <button type="button" key={filter.id} onClick={() => setActiveFilter(filter.id)} aria-pressed={isActive} className={`dir-filter${isActive ? ' is-active' : ''}`}>
                <span>{filter.label}</span>
                <small>[{String(count).padStart(2, '0')}]</small>
              </button>
            )
          })}
        </div>

        <div className="exp-card-grid" aria-live="polite">
          {visibleObjectives.map((objective) => (
            <div className="exp-reveal" data-scroll-rise key={objective.title}>
              <article className="exp-card">
                <Link href={objective.href} className="exp-card-link">
                  <div className="exp-card-media">
                    <Image src={objective.image} alt="" fill sizes="(max-width: 700px) 100vw, (max-width: 1050px) 50vw, 25vw" />
                    <span className="exp-card-scrim" aria-hidden="true" />
                    {objective.featured ? <span className="exp-card-badge">Flagship</span> : null}
                    <div className="exp-card-overlay">
                      <span className="exp-card-region">{objective.region}</span>
                      <h3 className="exp-card-title">{objective.title}</h3>
                      <span className="exp-card-meta">{objective.duration} · {objective.altitude}</span>
                    </div>
                  </div>
                  <div className="exp-card-foot">
                    <p className="exp-card-price">From <strong>{objective.price}</strong></p>
                    <span className="exp-card-arrow" aria-hidden="true">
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
