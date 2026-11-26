'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { ArrowRight } from 'lucide-react'

const courses = [
  { title: 'Mount Rainier 3-Day Glacier & Crevasse Rescue', category: 'glacier', label: 'GRADE III', location: 'MT. RAINIER, WA', duration: '3 DAYS', ratio: '3:1 MAX', price: '$1,450', image: '/rainier-clinic.png', alt: 'Roped climbers practice glacier rescue on Mount Rainier', href: '/courses/rainier-glacier-rescue' },
  { title: 'Mount Hood Steep Snow & Ice Ascent', category: 'steep-ice', label: 'GRADE IV', location: 'MT. HOOD, OR', duration: '2 DAYS', ratio: '2:1 MAX', price: '$1,180', image: '/hood-card.png', alt: 'Alpinist ascending a steep snow and ice ridge on Mount Hood', href: 'mailto:ops@himalayanzen.com?subject=Mount%20Hood%20Steep%20Snow%20and%20Ice' },
  { title: 'North Cascades Technical Alpine Rock & Ice', category: 'steep-ice', label: 'GRADE V', location: 'NORTH CASCADES, WA', duration: '5 DAYS', ratio: '2:1 MAX', price: '$2,650', image: '/lobuche-card.png', alt: 'Two alpinists on a technical rocky snow ridge', href: 'mailto:ops@himalayanzen.com?subject=North%20Cascades%20Alpine%20Course' },
  { title: '8,000m Physiological & Hypoxic Conditioning Clinic', category: 'conditioning', label: 'EXPEDITION PREP', location: 'PORTLAND, OR', duration: '4 DAYS', ratio: '4:1 MAX', price: '$1,890', image: '/hypoxia-lab.png', alt: 'Mountaineer training with a hypoxic mask in a physiology lab', href: 'mailto:ops@himalayanzen.com?subject=Hypoxic%20Conditioning%20Clinic' },
  { title: 'Winter Avalanche & Backcountry Leadership (AIARE)', category: 'glacier', label: 'AIARE I / II', location: 'MT. HOOD, OR', duration: '3 DAYS', ratio: '4:1 MAX', price: '$920', image: '/avalanche-training.png', alt: 'Backcountry team conducting a snowpack stability assessment', href: 'mailto:ops@himalayanzen.com?subject=Winter%20Avalanche%20Course' },
  { title: 'Custom 1:1 Expedition Prep & Gear Audit', category: 'private', label: 'BESPOKE', location: 'PORTLAND / CASCADES', duration: '1–7 DAYS', ratio: '1:1 PRIVATE', price: '$650 / DAY', image: '/dispatch-gear.png', alt: 'Technical mountaineering equipment laid out for a gear audit', href: 'mailto:ops@himalayanzen.com?subject=Custom%20Expedition%20Prep' },
]

const tracks = [
  { id: 'all', label: 'ALL COURSES' },
  { id: 'glacier', label: 'GLACIER & CREVASSE' },
  { id: 'steep-ice', label: 'STEEP ICE & MIXED' },
  { id: 'conditioning', label: '8,000M CONDITIONING' },
  { id: 'private', label: 'PRIVATE GUIDING' },
] as const

type TrackId = (typeof tracks)[number]['id']

export function CourseDirectory() {
  const [activeTrack, setActiveTrack] = useState<TrackId>('all')
  const visibleCourses = activeTrack === 'all' ? courses : courses.filter((course) => course.category === activeTrack)

  return <>
    <section className="course-directory-hero"><div className="course-shell course-directory-hero-grid"><div><span className="course-kicker">// 03 TECHNICAL TRAINING · PORTLAND &amp; CASCADES</span><h1>COURSES &amp; US<br /><span>TRAINING.</span></h1><p>Himalayan Zen bridges Pacific Northwest glacier and steep-ice instruction with high-altitude Himalayan readiness. Every US module is designed as a proving ground for expeditionary autonomy.</p></div><aside className="course-elevation-card"><div><span>CASCADES ELEVATION PROFILE</span><strong>4,392M MAX</strong></div><svg viewBox="0 0 280 64" aria-hidden="true"><path d="M0 58 38 52 74 36 112 42 156 14 198 28 236 8 280 48" /><path className="course-profile-fill" d="M0 58 38 52 74 36 112 42 156 14 198 28 236 8 280 48 280 64 0 64Z" /><circle cx="156" cy="14" r="3" /><circle cx="236" cy="8" r="3" /></svg><div className="course-elevation-labels"><span>PDX BASE: 15M</span><span>HOOD: 3,429M</span><span>RAINIER: 4,392M</span></div></aside></div></section>
    <section className="course-directory-list"><div className="course-shell"><div className="course-filter-tabs" role="group" aria-label="Course tracks">{tracks.map((track) => <button key={track.id} type="button" aria-pressed={activeTrack === track.id} onClick={() => setActiveTrack(track.id)} className={activeTrack === track.id ? 'active' : ''}>{track.label}{track.id === 'all' ? ' [06]' : null}</button>)}</div><div className="course-card-grid" aria-live="polite">{visibleCourses.map((course) => <article className="course-card" key={course.title}><div className="course-card-image"><Image src={course.image} alt={course.alt} fill sizes="(max-width: 720px) 100vw, (max-width: 1050px) 50vw, 33vw" /><span>{course.label}</span></div><div className="course-card-body"><div className="course-card-meta"><span>{course.location}</span><span>{course.duration}</span></div><h2>{course.title}</h2><div className="course-card-facts"><div><span>GUIDE RATIO</span><strong>{course.ratio}</strong></div><div><span>BASE RATE</span><strong>{course.price}</strong></div></div><Link href={course.href} className="course-card-link">VIEW COURSE DOSSIER <ArrowRight size={14} /></Link></div></article>)}</div></div></section>
    <section className="course-why"><div className="course-shell course-why-grid"><div><span className="course-kicker">// WHY TRAIN IN THE CASCADES</span><h2>THE PACIFIC NORTHWEST AS HIMALAYAN PROVING GROUND</h2><p>The glaciated volcanoes of Oregon and Washington offer the closest lower-48 analogues to Himalayan approach terrain. Rapid maritime weather, crevassed icefalls, and sustained snow and ice faces help climbers practice sound systems in real mountain conditions.</p><Image src="/rainier-clinic.png" alt="Roped climbers practicing crevasse rescue on a Cascade glacier" width={900} height={540} /></div><div className="course-pillars">{[['01', 'CREVASSE RESCUE', 'Practice team communication, companion rescue, and haul-system planning on active glacier terrain.'], ['02', 'FIXED-LINE MOVEMENT', 'Build efficient ascender transitions, clipping habits, and rope management for steep routes.'], ['03', 'COLD-WEATHER SYSTEMS', 'Test layers, boots, and gloves in conditions that expose small equipment and preparation gaps.'], ['04', 'AEROBIC READINESS', 'Pair vertical-gain training with practical guidance for sustainable high-altitude pacing.']].map(([number, title, body]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{body}</p></article>)}</div></div></section>
    <section className="course-certifications"><div className="course-shell">{[['AMGA SPI', 'SINGLE-PITCH & ALPINE INSTRUCTION'], ['IFMGA / NNMGA', 'INTERNATIONAL MOUNTAIN GUIDE STANDARDS'], ['WILDERNESS EMT', 'FIELD MEDICAL & RESCUE EXPERIENCE']].map(([title, body]) => <div key={title}><span>✓</span><div><strong>{title}</strong><small>{body}</small></div></div>)}</div></section>
    <section className="course-directory-cta"><div className="course-shell"><span className="course-kicker">// PORTLAND & CASCADES OPERATIONS</span><h2>SCHEDULE A GEAR CHECK OR CUSTOM TRAINING BLOCK</h2><p>Speak with our U.S. lead guides to review your kit or plan private dates on Mount Hood and Mount Rainier.</p><a href="mailto:ops@himalayanzen.com?subject=Cascades%20Training%20Consultation">SCHEDULE A CONSULTATION <ArrowRight size={15} /></a></div></section>
  </>
}
