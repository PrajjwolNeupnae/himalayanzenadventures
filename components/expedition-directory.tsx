'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { ArrowRight } from 'lucide-react'

const objectives = [
  {
    title: 'Mount Everest Expedition',
    subtitle: 'South Col & Southeast Ridge via Khumbu Icefall',
    eyebrow: 'Premier Himalayan Objective',
    grade: 'GRADE VI · 8,848.86M',
    status: 'SPRING 2027 ROSTER OPEN',
    region: 'NEPAL / KHUMBU',
    category: '8000m',
    duration: '60 Days',
    altitude: '8,848.86 M',
    support: '1:1 Sherpa',
    description: 'Full-service sovereign climbing expedition with high-flow summit oxygen, heated private geodesic base-camp domes, and experienced Sirdar leadership through the Western Cwm.',
    difficulty: 'Extreme / 8,000m',
    rating: 96,
    price: 'From $68,500',
    priceNote: 'All-inclusive Base Camp to Summit',
    image: '/everest-card.png',
    imageAlt: 'Climber ascending through the Khumbu Icefall beneath Everest',
    href: '/expeditions/everest',
  },
  {
    title: 'K2 Expedition (8,611 m)',
    subtitle: 'Abruzzi Spur via Black Pyramid & Bottleneck',
    eyebrow: 'The Savage Mountain',
    grade: 'GRADE VII · 8,611M',
    status: 'SUMMER ROSTER RESTRICTED',
    region: 'PAKISTAN / KARAKORAM',
    category: '8000m',
    duration: '65 Days',
    altitude: '8,611 M',
    support: '1:1 Sherpa',
    description: 'For experienced mountaineers with verified 8,000m summits. Complex mixed climbing through the House’s Chimney and Bottleneck with comprehensive Baltoro logistics.',
    difficulty: 'Maximum Hazard / Elite',
    rating: 100,
    price: 'From $72,000',
    priceNote: 'Full Baltoro & high-altitude team',
    image: '/k2-card.png',
    imageAlt: 'Climber on the steep snow and rock route toward K2',
    href: 'mailto:expeditions@himalayanzen.com?subject=K2%20Expedition%20Dossier',
  },
  {
    title: 'Kangchenjunga (8,586 m)',
    subtitle: 'Southwest Face via Yalung Glacier & Great Couloir',
    eyebrow: 'Remote Eastern Giant',
    grade: 'GRADE VI · 8,586M',
    status: 'TECHNICAL 8,000M ROSTER',
    region: 'EAST NEPAL / SIKKIM BORDER',
    category: '8000m',
    duration: '55 Days',
    altitude: '8,586 M',
    support: '1:1 Sherpa',
    description: 'The world’s third-highest peak demands autonomous mountaineering readiness. A wilderness approach through Taplejung leads to technical climbing on the Yalung face.',
    difficulty: 'High Wilderness / Grade VI',
    rating: 92,
    price: 'From $62,000',
    priceNote: 'Custom eastern heli in/out',
    image: '/kangchenjunga-card.png',
    imageAlt: 'The Kangchenjunga massif rising above Himalayan foothills',
    href: 'mailto:expeditions@himalayanzen.com?subject=Kangchenjunga%20Expedition%20Dossier',
  },
  {
    title: 'Manaslu Expedition (8,163 m)',
    subtitle: 'Northeast Ridge & True Summit Crest',
    eyebrow: 'The Mountain of the Spirit',
    grade: 'GRADE V · 8,163M',
    status: 'AUTUMN EXPEDITION ROSTER',
    region: 'NEPAL / GORKHA',
    category: '8000m',
    duration: '42 Days',
    altitude: '8,163 M',
    support: '1:1 Sherpa',
    description: 'A compelling first 8,000m objective, building experience in oxygen management, fixed-line ascents, and high-camp systems in the heart of Gorkha.',
    difficulty: 'Introductory 8,000m',
    rating: 80,
    price: 'From $28,500',
    priceNote: 'Sherpa summit bonus included',
    image: '/manaslu-card.png',
    imageAlt: 'Manaslu peak above an alpine moraine camp',
    href: 'mailto:expeditions@himalayanzen.com?subject=Manaslu%20Expedition%20Dossier',
  },
  {
    title: 'Lobuche East Peak (6,119 m)',
    subtitle: 'South Ridge, fixed ropes & glacier headwall',
    eyebrow: 'Technical Acclimatization',
    grade: 'GRADE III / PD+ · 6,119M',
    status: 'ALPINE PREP OBJECTIVE',
    region: 'NEPAL / KHUMBU',
    category: 'prep',
    duration: '18 Days',
    altitude: '6,119 M',
    support: '1:2 Ratio',
    description: 'A sharp technical alpine climb for crampon and jumar proficiency. A practical preparation objective for Ama Dablam, Manaslu, and higher Himalayan routes.',
    difficulty: 'Intermediate Alpine / Grade III',
    rating: 60,
    price: 'From $4,850',
    priceNote: 'Kathmandu return flight included',
    image: '/lobuche-card.png',
    imageAlt: 'Climber on Lobuche East’s snowy, rocky summit ridge',
    href: 'mailto:expeditions@himalayanzen.com?subject=Lobuche%20East%20Dossier',
  },
  {
    title: 'Annapurna Sanctuary & Peak Prep',
    subtitle: 'Modi Khola Gorge, Machapuchare Base & Tent Peak',
    eyebrow: 'Amphitheater Immersion',
    grade: 'GRADE II · 4,130–5,663M',
    status: 'TREKKING PEAK / ACCLIMATIZATION',
    region: 'NEPAL / ANNAPURNA',
    category: 'prep',
    duration: '16 Days',
    altitude: '5,663 M',
    support: '1:3 Ratio',
    description: 'A spectacular glacier-cirque trek with integrated fixed-line training and glacial travel coursework, designed as a strong baseline for higher objectives.',
    difficulty: 'Moderate / High Trek',
    rating: 45,
    price: 'From $3,950',
    priceNote: 'Lodge & alpine camp setup',
    image: '/annapurna-card.png',
    imageAlt: 'Trekkers entering the snowbound Annapurna Sanctuary',
    href: 'mailto:expeditions@himalayanzen.com?subject=Annapurna%20Sanctuary%20Dossier',
  },
]

const filters = [
  { id: 'all', label: 'ALL OBJECTIVES' },
  { id: '8000m', label: '8,000M GIANTS' },
  { id: '7000m', label: '7,000M TECHNICAL' },
  { id: 'prep', label: '6,000M PREPARATION' },
  { id: 'cascades', label: 'NORTHWEST / CASCADES' },
] as const

type FilterId = (typeof filters)[number]['id']

export function ExpeditionDirectory() {
  const [activeFilter, setActiveFilter] = useState<FilterId>('all')
  const visibleObjectives = activeFilter === 'all'
    ? objectives
    : objectives.filter((objective) => objective.category === activeFilter)

  return (
    <>
      <section className="dir-topline">
        <div className="dir-shell dir-topline-inner">
          <div><span className="dir-kicker">// 01 HIGH ALTITUDE OBJECTIVES</span><span className="dir-dot">•</span><span>EXPEDITIONARY DIRECTORY</span><span className="dir-dot">•</span><strong>SEASON 2026–2027</strong></div>
          <p>High-altitude exploratory and summit management across Nepal, Tibet, and the Karakoram. Led by experienced high-altitude Sherpa teams.</p>
        </div>
      </section>
      <section className="dir-heading dir-shell"><div><span className="dir-kicker">GLOBAL OBJECTIVE INDEX</span><h1>EXPEDITIONS &amp;<br /><span>HIGH PEAKS.</span></h1></div><div className="dir-standard"><div><span>OPERATIONS STANDARD</span><strong>IFMGA / NNMGA</strong></div><p>A transatlantic collective connecting Cascadia’s technical alpine preparation with generational Himalayan mountain knowledge.</p><span className="dir-verified"><span aria-hidden="true">✓</span> SHERPA-LED ON-MOUNTAIN TEAMS</span></div></section>
      <section className="dir-filter-wrap"><div className="dir-shell dir-filter-bar"><div className="dir-filter-buttons" role="group" aria-label="Filter expedition objectives">{filters.map((filter) => {
        const count = filter.id === 'all' ? objectives.length : objectives.filter((item) => item.category === filter.id).length
        return <button type="button" key={filter.id} onClick={() => setActiveFilter(filter.id)} aria-pressed={activeFilter === filter.id} className={`dir-filter${activeFilter === filter.id ? ' is-active' : ''}`}><span>{filter.label}</span><small>[{String(count).padStart(2, '0')}]</small></button>
      })}</div><div className="dir-filter-notes"><span><i className="blue-dot" /> 1:1 CLIMBER-TO-SHERPA RATIOS</span><span><i className="red-dot" /> PRE-VETTED RESUME REQUIRED</span></div></div></section>
      <section className="dir-objectives" id="expedition-grid"><div className="dir-shell"><div className="dir-objective-intro"><div><span className="dir-kicker">SELECT YOUR OBJECTIVE</span><h2>THE HIGH PEAKS,<br />WITHOUT SHORTCUTS.</h2></div><p>Every itinerary is shaped around its route, season, and team. Browse the current objectives and open a dossier to start a direct conversation with our expedition desk.</p></div><div className="dir-card-grid" aria-live="polite">{visibleObjectives.map((objective) => <article className="dir-card" key={objective.title}><div className="dir-card-image"><Image src={objective.image} alt={objective.imageAlt} fill sizes="(max-width: 700px) 100vw, (max-width: 1050px) 50vw, 33vw" /><div className="dir-card-chips"><span>{objective.grade}</span><span className={objective.category === 'prep' ? 'prep-chip' : ''}>{objective.status}</span></div><span className="dir-card-region">{objective.region}</span></div><div className="dir-card-content"><div className="dir-card-heading"><span>{objective.eyebrow}</span><h3>{objective.title}</h3><p>{objective.subtitle}</p></div><div className="dir-metrics">{[['DURATION', objective.duration], ['MAX ALT', objective.altitude], ['SUPPORT', objective.support]].map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}</div><p className="dir-description">{objective.description}</p><div className="dir-difficulty"><div><span>TECHNICAL &amp; ENDURANCE RATING</span><strong>{objective.difficulty}</strong></div><div className="dir-difficulty-track" role="img" aria-label={`Difficulty rating: ${objective.rating} out of 100`}><span style={{ width: `${objective.rating}%` }} className={objective.category === 'prep' ? 'prep-level' : ''} /></div></div></div><div className="dir-card-footer"><div><span>BASE RATE</span><strong>{objective.price}</strong><small>{objective.priceNote}</small></div><Link href={objective.href} className="dir-dossier-link">VIEW EXPEDITION DOSSIER <ArrowRight size={14} /></Link></div></article>)}</div>{visibleObjectives.length === 0 && <div className="dir-empty"><span className="dir-kicker">NO CURRENT OBJECTIVES IN THIS BAND</span><h3>Talk with an expedition director.</h3><p>We can help plan a future departure or recommend a suitable progression objective.</p><a href="mailto:expeditions@himalayanzen.com">CONTACT THE EXPEDITION DESK <ArrowRight size={14} /></a></div>}</div></section>
    </>
  )
}
