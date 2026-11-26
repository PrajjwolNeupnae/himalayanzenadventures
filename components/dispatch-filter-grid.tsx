'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { useState, type ReactNode } from 'react'

const dispatches = [
  { id: 83, category: 'summit-logs', tag: 'K2 / KARAKORAM', date: 'JUL 2024', minutes: '9 MIN READ', title: 'Bottleneck & Serac: Navigating K2’s Abruzzi Spur', summary: 'A technical review of the 2024 summit rotation, fixed-line rigging through the Bottleneck, and ice-hazard mitigation below the serac.', author: 'ELENA ROSTOVA', image: '/k2-card.png', alt: 'The steep Abruzzi Spur rising toward K2', href: '/dispatches/everest-south-col' },
  { id: 82, category: 'sherpa', tag: 'KHUMBU / 5,486M', date: 'MAY 04, 2025', minutes: '7 MIN READ', title: 'Ice Doctors of the Khumbu: Opening the 2025 Route', summary: 'The Icefall Doctors spend weeks reading shifting seracs and rigging ladders before the climbing season begins.', author: 'ANG DORJE SHERPA', image: '/dispatch-icefall-doctors.png', alt: 'Sherpa icefall doctors fixing ladders across a blue crevasse', href: '/dispatches/everest-south-col' },
  { id: 81, category: 'gear', tag: 'GEAR & PHYSIOLOGY', date: 'APR 18, 2025', minutes: '11 MIN READ', title: 'The 8,000m Kit: Weight vs. Frostbite Margin', summary: 'An audit of down suits, heated insoles, and flow-rate regulators designed for extreme cold above Camp IV.', author: 'DR. S. KOWALSKI', image: '/dispatch-gear.png', alt: 'High-altitude mountaineering equipment arranged on dark stone', href: '/dispatches/everest-south-col' },
  { id: 80, category: 'cascades', tag: 'MT. HOOD / PREP', date: 'MAR 29, 2025', minutes: '6 MIN READ', title: 'Cascades to Himalaya: Why We Train on Mt. Hood', summary: 'Before Kathmandu, clients practice crampon technique and crevasse rescue on Oregon’s glaciated volcano.', author: 'DEVON CHEN', image: '/hood-card.png', alt: 'A roped climber on a snowy Mount Hood ridge', href: '/dispatches/everest-south-col' },
  { id: 79, category: 'summit-logs', tag: 'MANASLU / 8,163M', date: 'OCT 02, 2024', minutes: '8 MIN READ', title: 'Autumn Monsoon Clearance on Manaslu’s True Summit', summary: 'A storm cycle forced an unplanned pause at Camp IV before the team moved onto the knife-edge summit ridge.', author: 'TENZING NORBU', image: '/manaslu-card.png', alt: 'Manaslu summit ridge at first light', href: '/dispatches/everest-south-col' },
  { id: 78, category: 'gear', tag: 'PHYSIOLOGY / 7,000M', date: 'FEB 14, 2025', minutes: '10 MIN READ', title: 'Hypoxic Acclimatization: The 4-Liter Hydration Rule', summary: 'Why blood viscosity and respiratory water loss shape summit readiness—and how base-camp medical teams monitor both.', author: 'DR. S. KOWALSKI', image: '/everest-camp.png', alt: 'A high-altitude tent at Everest Base Camp', href: '/dispatches/everest-south-col' },
]

const categories = [
  { id: 'all', label: 'ALL DISPATCHES [12]' },
  { id: 'summit-logs', label: '8,000M SUMMIT LOGS' },
  { id: 'sherpa', label: 'SHERPA PERSPECTIVES' },
  { id: 'gear', label: 'GEAR & PHYSIOLOGY' },
  { id: 'cascades', label: 'CASCADES PREP' },
] as const

type CategoryId = (typeof categories)[number]['id']

export function DispatchFilterGrid({ children }: { children: ReactNode }) {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all')
  const visible = activeCategory === 'all' ? dispatches : dispatches.filter((dispatch) => dispatch.category === activeCategory)

  return <>
    <section className="dispatch-filter-bar dispatch-shell"><div className="dispatch-filter-list" role="group" aria-label="Filter dispatches">{categories.map((category) => <button key={category.id} type="button" aria-pressed={activeCategory === category.id} className={activeCategory === category.id ? 'is-active' : ''} onClick={() => setActiveCategory(category.id)}>{category.label}</button>)}</div></section>
    {children}
    <section className="dispatch-latest dispatch-shell"><div className="dispatch-latest-head"><h2>RECENT FIELD LOGS</h2><span aria-live="polite">SHOWING {visible.length} OF 12 DISPATCHES</span></div><div className="dispatch-grid" id="recent-dispatches-grid">{visible.map((dispatch) => <article className="dispatch-card" key={dispatch.id}><div className="dispatch-card-image"><Image src={dispatch.image} alt={dispatch.alt} fill sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 33vw" /><span>{dispatch.tag}</span></div><div className="dispatch-card-body"><div className="dispatch-card-meta"><span>DISPATCH #{dispatch.id}</span><i>•</i><span>{dispatch.date}</span><i>•</i><span>{dispatch.minutes}</span></div><h3>{dispatch.title}</h3><p>{dispatch.summary}</p><div className="dispatch-card-author"><strong>{dispatch.author}</strong><span aria-hidden="true"><ArrowRight size={17} /></span></div></div></article>)}</div>{visible.length === 0 && <div className="dispatch-empty"><span>NO DISPATCHES MATCH THIS CATEGORY</span><p>Try another topic or contact the expedition desk for an update.</p><Link href="mailto:dispatches@himalayanzen.com">ASK THE DISPATCH DESK <ArrowRight size={14} /></Link></div>}</section>
  </>
}
