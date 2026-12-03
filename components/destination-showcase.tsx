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

const photoObjectPositions = ['object-[center_50%]', 'object-[center_43%]', 'object-[center_58%]']
const easeArrive = 'ease-[cubic-bezier(.2,.65,.3,1)]'
const controlButtonClass = 'grid h-10 w-10 cursor-pointer place-items-center border border-white/30 bg-transparent text-white transition-colors duration-[180ms] hover:border-[#f7f3ed] hover:bg-[#f7f3ed] hover:text-[#211b17] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d8b997]'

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
    <section
      className="bg-[#211b17] py-[clamp(58px,8vw,112px)] text-[#f7f3ed] max-[650px]:py-[54px]"
      aria-labelledby="destination-title"
    >
      <div className="landing-shell">
        <div className="mb-7 flex items-end justify-between gap-7 max-[650px]:flex-col max-[650px]:items-start max-[650px]:gap-3.5">
          <div>
            <span className="landing-eyebrow text-[#cbb79f]">A CLOSER LOOK AT THE RANGE</span>
            <h2
              id="destination-title"
              className="mt-3 max-w-[760px] text-[clamp(34px,5vw,62px)] leading-[.98] font-semibold tracking-[-0.025em] [font-family:var(--landing-display)] max-[650px]:text-[clamp(35px,10vw,48px)]"
            >
              THE HIMALAYA, IN FRAME.
            </h2>
          </div>
          <p className="m-0 max-w-[445px] text-[17px] leading-[1.7] text-[#c5bbb2] [font-family:var(--landing-body)] max-[850px]:text-[15px] max-[650px]:text-[14px]">
            From technical summit routes to sacred circuits, find the mountain that is calling you.
          </p>
        </div>
        <div
          className="overflow-hidden"
          aria-roledescription="carousel"
          aria-label="Himalayan destinations"
        >
          <Link
            href={destination.href}
            className="group relative isolate block h-[clamp(390px,48vw,620px)] overflow-hidden bg-[#171310] text-white max-[650px]:h-[clamp(320px,100vw,420px)]"
            aria-label={`Explore ${destination.name}`}
          >
            {previous !== null && (
              <div
                className="absolute inset-0 z-0 grid grid-cols-3 gap-[clamp(8px,1.8vw,22px)] px-[clamp(8px,1.8vw,22px)] animate-[destination-exit_0.8s_ease_both] max-[650px]:gap-1.5 max-[650px]:px-1.5"
                aria-hidden="true"
              >
                {destinations[previous].images.map((image, index) => (
                  <div className="relative overflow-hidden bg-[#34302b]" key={image.src}>
                    <Image
                      src={image.src}
                      alt=""
                      fill
                      sizes="(max-width: 650px) 33vw, (max-width: 1000px) 30vw, 28vw"
                      className={`object-cover [transition:transform_.9s_cubic-bezier(.2,.65,.3,1),opacity_.3s] group-hover:scale-[1.035] ${photoObjectPositions[index]}`}
                    />
                  </div>
                ))}
              </div>
            )}
            <div
              className="absolute inset-0 z-[1] grid grid-cols-3 gap-[clamp(8px,1.8vw,22px)] px-[clamp(8px,1.8vw,22px)] animate-[destination-arrive_0.8s_cubic-bezier(.2,.65,.3,1)_both] max-[650px]:gap-1.5 max-[650px]:px-1.5"
              key={destination.name}
            >
              {destination.images.map((image, index) => (
                <div className="relative overflow-hidden bg-[#34302b]" key={image.src}>
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    priority={active === 0}
                    sizes="(max-width: 650px) 33vw, (max-width: 1000px) 30vw, 28vw"
                    className={`object-cover [transition:transform_.9s_cubic-bezier(.2,.65,.3,1),opacity_.3s] group-hover:scale-[1.035] ${photoObjectPositions[index]}`}
                  />
                </div>
              ))}
            </div>
            <div
              className={`pointer-events-none absolute inset-0 z-[2] bg-[linear-gradient(0deg,rgba(18,14,12,.62),rgba(18,14,12,.04)_36%,rgba(18,14,12,.16)),linear-gradient(90deg,rgba(18,14,12,.16),transparent_45%,rgba(18,14,12,.16))]`}
              aria-hidden="true"
            />
            <span className="absolute top-[22px] left-6 z-[3] inline-flex items-center gap-[7px] bg-[rgba(23,19,16,.55)] px-3 py-2.5 text-[9px] font-medium tracking-[0.14em] text-white backdrop-blur-[8px] [font-family:var(--landing-body)] max-[650px]:top-3 max-[650px]:left-3 max-[650px]:p-2 max-[650px]:text-[7px] max-[650px]:tracking-[0.08em]">
              <MapPin size={14} /> {destination.region}
            </span>
            <span className="absolute top-[22px] right-6 z-[3] inline-flex items-center gap-[7px] border border-white/45 px-3 py-2.5 font-mono text-[9px] font-medium tracking-[0.14em] text-white max-[650px]:top-3 max-[650px]:right-3 max-[650px]:p-2 max-[650px]:text-[7px] max-[650px]:tracking-[0.08em]">
              {destination.elevation}
            </span>
          </Link>
          <div className="flex items-center justify-between gap-7 pt-[22px] max-[850px]:gap-[18px] max-[650px]:flex-col max-[650px]:items-stretch max-[650px]:gap-[18px] max-[650px]:pt-[17px]">
            <nav
              className="flex min-w-0 flex-1 items-start justify-between gap-[clamp(14px,2.2vw,34px)] max-[850px]:gap-3 max-[650px]:gap-3 max-[650px]:overflow-x-auto max-[650px]:pb-[5px] max-[650px]:[scrollbar-width:none] max-[650px]:[&::-webkit-scrollbar]:hidden"
              aria-label="Choose a destination"
            >
              {destinations.map((item, index) => {
                const isActive = index === active
                return (
                  <button
                    key={item.name}
                    type="button"
                    className={`group flex min-w-0 flex-1 basis-0 cursor-pointer flex-col gap-[11px] border-0 bg-transparent p-0 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d8b997] max-[650px]:flex-[0_0_104px] max-[650px]:gap-[9px] ${isActive ? 'text-white' : 'text-[#bfb4aa]'}`}
                    onClick={() => selectDestination(index)}
                    aria-label={`Show ${item.name}`}
                    aria-current={isActive ? 'true' : undefined}
                  >
                    <span className="block h-px w-full overflow-hidden bg-white/[.24]" aria-hidden="true">
                      <span
                        key={`${active}-${isPlaying}`}
                        className={`block h-full w-0 bg-[#d8b997] ${isActive ? `animate-[destination-progress_5s_linear_forwards] ${isPlaying ? '' : '[animation-play-state:paused]'}` : ''}`}
                      />
                    </span>
                    <span className="overflow-hidden text-[12px] font-medium text-ellipsis whitespace-nowrap group-hover:text-white [font-family:var(--landing-body)] max-[650px]:text-[10px]">
                      {item.name}
                    </span>
                  </button>
                )
              })}
            </nav>
            <div className="flex shrink-0 items-center gap-2 max-[650px]:justify-end">
              <span className="mr-2 font-mono text-[11px] font-medium tracking-[0.1em] whitespace-nowrap text-[#c9beb4] max-[650px]:mr-auto">
                0{active + 1} <span className="font-normal not-italic text-[#82766c]">/ 0{destinations.length}</span>
              </span>
              <button
                type="button"
                className={controlButtonClass}
                onClick={() => setIsPlaying((playing) => !playing)}
                aria-label={isPlaying ? 'Pause automatic rotation' : 'Resume automatic rotation'}
                aria-pressed={!isPlaying}
              >
                {isPlaying ? <Pause size={18} /> : <Play size={18} />}
              </button>
              <button type="button" className={controlButtonClass} onClick={previousDestination} aria-label="Previous destination">
                <ArrowLeft size={18} />
              </button>
              <button type="button" className={controlButtonClass} onClick={nextDestination} aria-label="Next destination">
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
