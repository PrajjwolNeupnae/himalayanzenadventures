'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { ArrowLeft, ArrowRight, MapPin } from 'lucide-react'

const destinations = [
  { name: 'Everest & Khumbu', region: 'NEPAL · KHUMBU', elevation: '8,848.86 M', image: '/everest-summit.png', alt: 'Everest summit ridge above the clouds', href: '/expeditions/everest' },
  { name: 'Annapurna Sanctuary', region: 'NEPAL · ANNAPURNA', elevation: '4,130 M', image: '/annapurna-card.png', alt: 'Snow-covered peaks surrounding the Annapurna sanctuary', href: '/expeditions' },
  { name: 'Mount Kailash', region: 'TIBET · NGARI', elevation: '6,638 M', image: '/kailash-card.png', alt: 'Mount Kailash rising above the Tibetan plateau', href: '/expeditions' },
  { name: 'Manaslu Circuit', region: 'NEPAL · GORKHA', elevation: '8,163 M', image: '/manaslu-card.png', alt: 'Manaslu and its surrounding Himalayan ridgelines', href: '/expeditions' },
  { name: 'Kangchenjunga', region: 'NEPAL · EASTERN HIMALAYA', elevation: '8,586 M', image: '/kangchenjunga-card.png', alt: 'Kangchenjunga massif in the eastern Himalaya', href: '/expeditions' },
]

export function DestinationShowcase() {
  const [active, setActive] = useState(0)
  const destination = destinations[active]
  const previous = () => setActive((current) => (current - 1 + destinations.length) % destinations.length)
  const next = () => setActive((current) => (current + 1) % destinations.length)

  return (
    <section className="destination-showcase" aria-labelledby="destination-title">
      <div className="landing-shell">
        <div className="destination-heading">
          <div><span className="landing-eyebrow">A CLOSER LOOK AT THE RANGE</span><h2 id="destination-title">THE HIMALAYA, IN FRAME.</h2></div>
          <p>From technical summit routes to sacred circuits, find the mountain that is calling you.</p>
        </div>
        <div className="destination-feature" aria-live="polite">
          <Link href={destination.href} className="destination-image-link" aria-label={`Explore ${destination.name}`}>
            <Image key={destination.image} src={destination.image} alt={destination.alt} fill priority={active === 0} sizes="(max-width: 700px) 100vw, 72vw" className="destination-image" />
            <span className="destination-location"><MapPin size={14} /> {destination.region}</span>
            <span className="destination-image-title">{destination.name}</span>
          </Link>
          <div className="destination-aside">
            <span className="destination-count">0{active + 1} <i>/ 0{destinations.length}</i></span>
            <strong>{destination.elevation}</strong>
            <p>Field-led expeditions and journeys shaped around the real terrain, the season, and your experience.</p>
            <div className="destination-controls">
              <button type="button" onClick={previous} aria-label="Previous destination"><ArrowLeft size={18} /></button>
              <button type="button" onClick={next} aria-label="Next destination"><ArrowRight size={18} /></button>
            </div>
            <div className="destination-dots" aria-label="Choose a destination">{destinations.map((item, index) => <button key={item.name} type="button" className={index === active ? 'is-active' : ''} onClick={() => setActive(index)} aria-label={`Show ${item.name}`} aria-current={index === active ? 'true' : undefined} />)}</div>
          </div>
        </div>
      </div>
    </section>
  )
}
