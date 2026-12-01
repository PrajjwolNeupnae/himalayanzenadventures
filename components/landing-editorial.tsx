import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const dispatches = [
  { category: 'EXPEDITION NOTES', title: 'The South Col: preparing for Everest’s final ridge', date: 'FIELD JOURNAL · 8 MIN READ', image: '/dispatch-everest-dawn.png', alt: 'First light on Everest above the South Col', href: '/dispatches/everest-south-col' },
  { category: 'MOUNTAIN CULTURE', title: 'The people and patience behind the Khumbu Icefall', date: 'FROM KATHMANDU · 6 MIN READ', image: '/dispatch-icefall-doctors.png', alt: 'Icefall doctors working in the Khumbu', href: '/dispatches' },
  { category: 'GEAR & PREPARATION', title: 'What belongs in your high-altitude kit', date: 'PREPARATION · 5 MIN READ', image: '/dispatch-gear.png', alt: 'Technical mountaineering equipment prepared for an expedition', href: '/dispatches' },
]

const guides = [
  { name: 'Nima Sherpa', role: 'EVEREST SUMMITEER · NEPAL', image: '/nima-profile.png', alt: 'Nima Sherpa, Himalayan Zen expedition guide' },
  { name: 'Pasang Sherpa', role: 'HIGH-ALTITUDE LEADER · KHUMBU', image: '/pasang-profile.png', alt: 'Pasang Sherpa, Himalayan Zen expedition guide' },
  { name: 'Marcus Johnson', role: 'CASCADE ALPINE INSTRUCTOR · USA', image: '/marcus-profile.png', alt: 'Marcus Johnson, Himalayan Zen alpine instructor' },
]

export function GuidesSection() {
  return (
    <section className="guides-section" aria-labelledby="guides-title">
      <div className="landing-shell">
        <div className="guides-heading"><div><span className="landing-eyebrow">LOCAL KNOWLEDGE. SHARED EXPERIENCE.</span><h2 id="guides-title">MEET YOUR MOUNTAIN GUIDES.</h2></div><Link href="/about" className="landing-inline-link">OUR APPROACH <ArrowRight size={14} /></Link></div>
        <p className="guides-intro">The people leading your expedition bring real summit experience, deep local roots, and a steady commitment to getting every team home safely.</p>
        <div className="guide-grid">{guides.map((guide, index) => <article className="guide-card" key={guide.name} style={{ animationDelay: `${index * 90}ms` }}><div className="guide-photo"><Image src={guide.image} alt={guide.alt} fill sizes="(max-width: 700px) 100vw, 33vw" /><span>0{index + 1}</span></div><h3>{guide.name}</h3><p>{guide.role}</p></article>)}</div>
      </div>
    </section>
  )
}

export function DispatchSection() {
  return (
    <section className="dispatch-section" aria-labelledby="dispatch-title">
      <div className="landing-shell">
        <div className="dispatch-heading"><div><span className="landing-eyebrow">NOTES FROM THE FIELD</span><h2 id="dispatch-title">DISPATCHES &amp; FIELD NOTES.</h2></div><Link href="/dispatches" className="landing-inline-link">ALL STORIES <ArrowRight size={14} /></Link></div>
        <div className="dispatch-grid">{dispatches.map((item) => <article className="dispatch-card" key={item.title}><Link href={item.href} className="dispatch-photo"><Image src={item.image} alt={item.alt} fill sizes="(max-width: 700px) 100vw, 33vw" /></Link><div className="dispatch-copy"><span>{item.category}</span><h3><Link href={item.href}>{item.title}</Link></h3><div><small>{item.date}</small><Link href={item.href} aria-label={`Read ${item.title}`}><ArrowRight size={16} /></Link></div></div></article>)}</div>
      </div>
    </section>
  )
}
