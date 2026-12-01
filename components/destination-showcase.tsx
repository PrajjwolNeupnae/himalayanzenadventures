'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, MapPin, Pause, Play } from 'lucide-react'

const destinations = [
  {
    name: 'Everest & Khumbu',
    region: 'NEPAL · KHUMBU',
    elevation: '8,848.86 M',
    href: '/expeditions/everest',
    images: [
      { src: '/everest-summit.png', alt: 'Everest summit ridge above the clouds' },
      { src: '/everest-ridge.png', alt: 'A narrow snowy ridge high in the Himalaya' },
      { src: '/everest-camp.png', alt: 'Expedition tents beneath a Himalayan peak' },
    ],
  },
  {
    name: 'Annapurna Sanctuary',
    region: 'NEPAL · ANNAPURNA',
    elevation: '4,130 M',
    href: '/expeditions',
    images: [
      { src: '/annapurna-card.png', alt: 'Snow-covered peaks surrounding the Annapurna sanctuary' },
      { src: '/team-at-basecamp.png', alt: 'Trekking team gathered at a high-altitude basecamp' },
      { src: '/summit-climber.png', alt: 'Climber making progress through alpine snow' },
    ],
  },
  {
    name: 'Mount Kailash',
    region: 'TIBET · NGARI',
    elevation: '6,638 M',
    href: '/expeditions',
    images: [
      { src: '/kailash-card.png', alt: 'Mount Kailash rising above the Tibetan plateau' },
      { src: '/hood-card.png', alt: 'A high mountain framed by a wide alpine landscape' },
      { src: '/team-at-basecamp.png', alt: 'A small expedition team in the high mountains' },
    ],
  },
  {
    name: 'Manaslu Circuit',
    region: 'NEPAL · GORKHA',
    elevation: '8,163 M',
    href: '/expeditions',
    images: [
      { src: '/manaslu-card.png', alt: 'Manaslu and its surrounding Himalayan ridgelines' },
      { src: '/lobuche-card.png', alt: 'A snow-covered Himalayan peak above the valley' },
      { src: '/everest-camp.png', alt: 'High-altitude tents set against a mountain backdrop' },
    ],
  },
  {
    name: 'Kangchenjunga',
    region: 'NEPAL · EASTERN HIMALAYA',
    elevation: '8,586 M',
    href: '/expeditions',
    images: [
      { src: '/kangchenjunga-card.png', alt: 'Kangchenjunga massif in the eastern Himalaya' },
      { src: '/k2-card.png', alt: 'A dramatic Himalayan summit above the clouds' },
      { src: '/everest-ridge.png', alt: 'A high snowy ridge in the greater Himalaya' },
    ],
  },
]

export function DestinationShowcase() {
  const [active, setActive] = useState(0)
  const [previous, setPrevious] = useState<number | null>(null)
  const [isPlaying, setIsPlaying] = useState(true)
  const destination = destinations[active]
  const selectDestination = (index: number) => {
    if (index === active) return
    setPrevious(active)
    setActive(index)
  }
  const previousDestination = () => selectDestination((active - 1 + destinations.length) % destinations.length)
  const nextDestination = () => selectDestination((active + 1) % destinations.length)

  useEffect(() => {
    if (!isPlaying) return

    const timeout = window.setTimeout(() => {
      setPrevious(active)
      setActive((current) => (current + 1) % destinations.length)
    }, 5000)
    return () => window.clearTimeout(timeout)
  }, [active, isPlaying])

  useEffect(() => {
    if (previous === null) return

    const timeout = window.setTimeout(() => setPrevious(null), 800)
    return () => window.clearTimeout(timeout)
  }, [active, previous])

  return (
    <section className="destination-showcase" aria-labelledby="destination-title">
      <div className="landing-shell">
        <div className="destination-heading">
          <div><span className="landing-eyebrow">A CLOSER LOOK AT THE RANGE</span><h2 id="destination-title">THE HIMALAYA, IN FRAME.</h2></div>
          <p>From technical summit routes to sacred circuits, find the mountain that is calling you.</p>
        </div>
        <div className={`destination-carousel${isPlaying ? '' : ' is-paused'}`} aria-roledescription="carousel" aria-label="Himalayan destinations">
          <Link href={destination.href} className="destination-image-link" aria-label={`Explore ${destination.name}`}>
            {previous !== null && (
              <div className="destination-photos destination-photos-previous" aria-hidden="true">
                {destinations[previous].images.map((image, index) => (
                  <div className={`destination-photo destination-photo-${index + 1}`} key={image.src}>
                    <Image src={image.src} alt="" fill sizes="(max-width: 650px) 33vw, (max-width: 1000px) 30vw, 28vw" className="destination-image" />
                  </div>
                ))}
              </div>
            )}
            <div className="destination-photos destination-photos-current" key={destination.name}>
              {destination.images.map((image, index) => (
                <div className={`destination-photo destination-photo-${index + 1}`} key={image.src}>
                  <Image src={image.src} alt={image.alt} fill priority={active === 0} sizes="(max-width: 650px) 33vw, (max-width: 1000px) 30vw, 28vw" className="destination-image" />
                </div>
              ))}
            </div>
            <div className="destination-image-overlay" aria-hidden="true" />
            <span className="destination-location"><MapPin size={14} /> {destination.region}</span>
            <span className="destination-elevation">{destination.elevation}</span>
          </Link>
          <div className="destination-footer">
            <nav className="destination-pagination" aria-label="Choose a destination">
              {destinations.map((item, index) => (
                <button key={item.name} type="button" className={`destination-pagination-item${index === active ? ' is-active' : ''}`} onClick={() => selectDestination(index)} aria-label={`Show ${item.name}`} aria-current={index === active ? 'true' : undefined}>
                  <span className="destination-pagination-progress" aria-hidden="true"><span key={`${active}-${isPlaying}`} /></span>
                  <span className="destination-pagination-label">{item.name}</span>
                </button>
              ))}
            </nav>
            <div className="destination-controls" aria-label="Carousel controls">
              <span className="destination-count">0{active + 1} <i>/ 0{destinations.length}</i></span>
              <button type="button" onClick={() => setIsPlaying((playing) => !playing)} aria-label={isPlaying ? 'Pause automatic rotation' : 'Resume automatic rotation'} aria-pressed={!isPlaying}>
                {isPlaying ? <Pause size={18} /> : <Play size={18} />}
              </button>
              <button type="button" onClick={previousDestination} aria-label="Previous destination"><ArrowLeft size={18} /></button>
              <button type="button" onClick={nextDestination} aria-label="Next destination"><ArrowRight size={18} /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
