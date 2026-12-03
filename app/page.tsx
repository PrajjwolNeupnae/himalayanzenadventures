import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  Compass,
  MapPin,
  Mountain,
  ShieldCheck,
  Users,
  Star,
  Phone,
  Mail,
} from 'lucide-react'
import { LandingFooter, SiteHeader } from '@/components/site-chrome'
import { DestinationShowcase } from '@/components/destination-showcase'
import { RegionSelector } from '@/components/region-selector'
import { WorkIndex } from '@/components/work-index'
import { DispatchSection, GuidesSection } from '@/components/landing-editorial'
import { AnimatedCount } from '@/components/animated-count'
import { ScrollReveal } from '@/components/scroll-reveal'
import type { CSSProperties } from 'react'

const expeditions = [
  {
    title: 'Mount Everest Expedition',
    tag: '8,000M SUMMIT',
    duration: '60–70 DAYS',
    region: 'NEPAL · KHUMBU',
    elevation: '8,848.86 M · EXTREME',
    description: 'The pinnacle of high-altitude mountaineering with a dedicated 1:1 Sherpa guide and complete oxygen logistics.',
    price: 'FROM $35,000',
    image: '/everest-card.png',
    alt: 'A climber traverses the icefall below Everest',
  },
  {
    title: 'Mount Kailash Yatra',
    tag: 'PILGRIMAGE KORA',
    duration: '14 DAYS',
    region: 'TIBET · SACRED HIMALAYA',
    elevation: '6,638 M · TRANS-HIMALAYAN',
    description: 'A transformative circumambulation around Holy Mount Kailash and the sacred waters of Lake Manasarovar.',
    price: 'INQUIRE',
    image: '/kailash-card.png',
    alt: 'The sacred peak of Mount Kailash above the Tibetan plateau',
  },
  {
    title: 'Manaslu Expedition',
    tag: '8,163M PEAK',
    duration: '45 DAYS',
    region: 'NEPAL · MANSIRI HIMAL',
    elevation: '8,163 M · MOUNTAIN OF SPIRIT',
    description: 'An ideal first 8,000-meter objective, with a striking alpine ridge and classic teahouse approach.',
    price: 'FEATURED 2026',
    image: '/manaslu-card.png',
    alt: 'A small expedition tent below the snowy Manaslu massif',
  },
  {
    title: 'Mount Hood Climb & Prep',
    tag: 'CASCADES TRAINING',
    duration: '3–5 DAYS',
    region: 'OREGON, USA · PNW',
    elevation: '3,429 M · GLACIATED VOLCANO',
    description: 'Alpine snow and ice preparation with Portland-based summit guides, built around your Himalayan goals.',
    price: 'CASCADES HUB',
    image: '/hood-card.png',
    alt: 'A climber on a snow-covered ridge on Mount Hood',
  },
]

const principles = [
  {
    number: '01',
    label: 'TEAM',
    title: 'Everest Summiteers',
    body: 'Tested, trusted Sherpa leaders with decades of high-altitude experience and deep hereditary mountain knowledge.',
    image: '/summit-climber.png',
    alt: 'A high-altitude climber looking out across the mountains',
  },
  {
    number: '02',
    label: 'LOGISTICS',
    title: 'Zen Expedition Style',
    body: 'Meticulous field logistics: medical-grade oxygen, comfortable base camps, satellite communications, and thoughtful acclimatization.',
    image: '/everest-card.png',
    alt: 'Expedition team climbing through glacial terrain',
  },
  {
    number: '03',
    label: 'BRIDGE',
    title: 'Portland · Kathmandu',
    body: 'Direct U.S. support and gear consultations, backed by dedicated ground operators in Nepal and Tibet.',
    image: '/hood-card.png',
    alt: 'Snowy Mount Hood in the Pacific Northwest',
  },
  {
    number: '04',
    label: 'ETHOS',
    title: 'Higher Perspective',
    body: 'We honor sacred Himalayan traditions and low-impact stewardship on every peak, trail, and kora circuit.',
    image: '/kailash-card.png',
    alt: 'Pilgrims approach a distant Himalayan peak',
  },
]

const stories = [
  {
    quote: 'The sunrise from the summit was breathtaking. The guides were knowledgeable, deeply safety-focused, and treated us like family. From gear checks in Portland to high camp, everything was flawless.',
    name: 'Sarah Chen',
    trip: 'Portland, OR · Mt. Hood Climb',
  },
  {
    quote: 'The Labuche trek was challenging and rugged, but our Sherpa team made every step achievable. Invaluable technical instruction and authentic camaraderie.',
    name: 'Marcus Johnson',
    trip: 'Denver, CO · Labuche Peak Climb',
  },
  {
    quote: 'This wasn’t merely a high trek—it was a deeply transformative spiritual journey. Himalayan Zen handled the permits and monastery logistics with supreme poise.',
    name: 'Priya Sharma',
    trip: 'Mumbai, India · Kailash Sacred Yatra',
  },
]

const tickerItems = [
  { label: 'MT. EVEREST 8,848M', icon: Mountain },
  { label: 'CERTIFIED SUMMIT GUIDES', icon: Compass },
  { label: 'PORTLAND, OR & KATHMANDU', icon: MapPin },
  { label: 'SAFETY-FIRST LOGISTICS', icon: ShieldCheck },
  { label: 'SACRED KAILASH KORA', icon: Mountain },
  { label: 'SMALL-TEAM EXPEDITIONS', icon: Users },
]

const revealStyle = (index: number) => ({ '--reveal-delay': `${index * 90}ms` }) as CSSProperties

export default function Home() {
  return (
    <>
      <SiteHeader landing />
      <main>
        <ScrollReveal />
        <section className="landing-hero" aria-labelledby="landing-title">
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            poster="/everest-hero.png"
            className="landing-hero-image"
            aria-hidden="true"
          >
            <source src="/himalayan-banner.mp4" type="video/mp4" />
          </video>
          <div className="landing-hero-content landing-shell">
            <span className="landing-kicker"><i /> PREMIER HIMALAYAN & CASCADES ALPINE GUIDING</span>
            <h1 id="landing-title">HIGHER<br />PERSPECTIVE.</h1>
            <p>Small teams. Certified Everest summiteers. Unrivaled mountain expertise across Nepal, the Cascades, and sacred high peaks.</p>
            <div className="landing-hero-actions">
              <Link className="landing-button landing-button-blue" href="#featured">EXPLORE EXPEDITIONS <ArrowRight size={15} /></Link>
              <Link className="landing-button landing-button-ghost" href="#why-us">WHY CLIMB WITH US</Link>
            </div>
          </div>
          <div className="landing-coordinates"><strong>PORTLAND, OR&nbsp; · &nbsp;KATHMANDU</strong><span>N 27°59′17″ E 86°55′31″ · 8,848.86M</span></div>
        </section>

        <section className="trip-finder" id="finder" aria-label="Find an expedition">
          <form className="trip-finder-inner" action="#featured">
            <span className="finder-label">FIND AN OBJECTIVE:</span>
            <label className="finder-prompt" htmlFor="objective">TAKE ME</label>
            <select id="objective" name="objective" defaultValue="8000m">
              <option value="8000m">8,000M EXPEDITIONS</option>
              <option value="treks">HIGH HIMALAYAN TREKS</option>
              <option value="kora">SPIRITUAL PILGRIMAGE (KORA)</option>
              <option value="cascades">CASCADES TRAINING</option>
            </select>
            <label className="finder-prompt" htmlFor="region">IN</label>
            <select id="region" name="region" defaultValue="nepal">
              <option value="nepal">NEPAL (EVEREST / KHUMBU)</option>
              <option value="annapurna">ANNAPURNA & MANASLU</option>
              <option value="tibet">TIBET / MOUNT KAILASH</option>
              <option value="pnw">PACIFIC NORTHWEST, USA</option>
            </select>
            <button className="landing-button landing-button-blue finder-submit" type="submit">LET’S GO <ArrowRight size={14} /></button>
          </form>
        </section>

        <section className="landing-about landing-shell" id="about-us">
          <div className="landing-about-heading" data-reveal>
            <span className="landing-eyebrow">ABOUT HIMALAYAN ZEN</span>
            <h2>ROOTED IN THE HIMALAYAS.<br />GUIDED FROM PORTLAND.</h2>
            <Link href="#why-us" className="landing-inline-link">MEET THE GUIDES <ArrowRight size={13} /></Link>
          </div>
          <div className="landing-about-copy" data-reveal style={revealStyle(1)}>
            <p>Founded by experienced Everest summiteers, <strong>Himalayan Zen Adventure Treks</strong> bridges Pacific Northwest alpine preparation in Portland, Oregon with authentic high-altitude expeditions and sacred journeys across Nepal and Tibet.</p>
            <p>We specialize in small teams, safety-first Sherpa leadership, and tailor-made itineraries—so every climber and trekker experiences the highest peaks with uncompromised logistics and mindful stewardship.</p>
            <div className="landing-stats" data-reveal>
              <div><strong><AnimatedCount end={342} suffix="+" /></strong><span>ADVENTURE REVIEWS</span></div>
              <div><strong><AnimatedCount end={8} suffix="+" /></strong><span>8,000M PEAKS</span></div>
              <div><strong><AnimatedCount end={98} suffix="%" /></strong><span>WOULD RECOMMEND</span></div>
              <div><strong className="stat-blue"><AnimatedCount end={4.9} decimals={1} /><Star size={26} fill="currentColor" /></strong><span>AVERAGE RATING</span></div>
            </div>
          </div>
        </section>

        <RegionSelector />

        <section className="featured-expeditions" id="featured">
          <div className="landing-shell">
            <div className="landing-section-heading" data-reveal>
              <div><span className="landing-eyebrow">WORLDWIDE OBJECTIVES</span><h2>FEATURED EXPEDITIONS &amp; TREKS</h2></div>
              <p>Meticulously planned alpine ascents and sacred journeys led by veteran Everest summiteers with small client-to-guide ratios.</p>
            </div>
            <div className="expedition-grid">
              {expeditions.map((trip, index) => (
                <Link href="/expeditions/everest" className="expedition-card" key={trip.title} data-reveal style={revealStyle(index)}>
                  <Image src={trip.image} alt={trip.alt} fill sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 25vw" />
                  <span className="expedition-badge">{trip.tag}</span>
                  <span className="expedition-duration">{trip.duration}</span>
                  <div className="expedition-gradient" />
                  <div className="expedition-copy">
                    <span className="expedition-region">{trip.region}</span>
                    <h3>{trip.title}</h3>
                    <span className="expedition-elevation">{trip.elevation}</span>
                    <p>{trip.description}</p>
                    <div className="expedition-card-bottom"><strong>{trip.price}</strong><span>DETAILS <ArrowRight size={12} /></span></div>
                  </div>
                </Link>
              ))}
            </div>
            <div className="more-objectives" data-reveal>
              <strong>MORE OBJECTIVES:</strong>
              <Link href="/expeditions/everest">KANCHENJUNGA 8,586M</Link><i />
              <Link href="/expeditions/everest">MAKALU 8,485M</Link><i />
              <Link href="/expeditions/everest">EVEREST BASE CAMP</Link><i />
              <Link href="/expeditions/everest">ANNAPURNA SANCTUARY</Link><i />
              <Link href="/expeditions/everest">LABUCHE PEAK CLIMB</Link>
              <Link href="/expeditions/everest" className="all-objectives">VIEW ALL 24 OBJECTIVES <ArrowRight size={12} /></Link>
            </div>
          </div>
        </section>

        <WorkIndex />

        <DestinationShowcase />

        <div className="field-ticker" aria-label="Expedition highlights"><div className="field-ticker-track">{[...tickerItems, ...tickerItems].map(({ label, icon: Icon }, index) => <span className="field-ticker-item" key={`${label}-${index}`}><Icon size={14} aria-hidden="true" /><span>{label}</span></span>)}</div></div>

        <section className="why-section landing-shell" id="why-us">
          <div className="why-heading" data-reveal>
            <div><span className="landing-eyebrow">UNCOMPROMISING MOUNTAIN ETHOS</span><h2>EXPERIENCE YOU CAN COUNT ON.<br />FROM PORTLAND TO THE HIGH HIMALAYAS.</h2></div>
            <p>Unlike mass-market tour portals, <strong>Himalayan Zen</strong> is an alpine outfitter founded on real high-altitude grit and spiritual mindfulness. We pair elite Sherpa mountaineers with seamless coordination from the Pacific Northwest.</p>
          </div>
          <div className="principle-grid">{principles.map((item, index) => <article className="principle-card" key={item.number} data-reveal style={revealStyle(index)}><div className="principle-image"><Image src={item.image} alt={item.alt} fill sizes="(max-width: 600px) 100vw, 25vw" /></div><span>{item.number} / {item.label}</span><h3>{item.title}</h3><p>{item.body}</p></article>)}</div>
        </section>

        <section className="stories-section" id="stories"><div className="landing-shell">
          <div className="stories-heading" data-reveal><div><span className="landing-eyebrow">FROM THE FIELD</span><h2>STORIES &amp; CLIMBER DISPATCHES</h2></div><p>4.9★ AVERAGE RATING&nbsp; · &nbsp;340+ VERIFIED HIGH-ALTITUDE EXPEDITIONS</p></div>
          <div className="story-grid">{stories.map((story, index) => <article className="story-card" key={story.name} data-reveal style={revealStyle(index)}><div className="story-stars" aria-label="5 out of 5 stars">{Array.from({ length: 5 }, (_, index) => <Star size={13} fill="currentColor" key={index} />)}</div><blockquote>“{story.quote}”</blockquote><div className="story-byline"><div><strong>{story.name}</strong><span>{story.trip}</span></div><span className="verified-label">VERIFIED</span></div></article>)}</div>
        </div></section>

        <GuidesSection />
        <DispatchSection />

        <section className="landing-contact" id="contact"><Image src="/summit-climber.png" alt="A climber on a high Himalayan ridge" fill sizes="100vw" /><div className="landing-contact-overlay" /><div className="landing-shell landing-contact-inner" data-reveal><div><span className="landing-eyebrow">YOUR NEXT OBJECTIVE</span><h2>MAKE IT HAPPEN.</h2><p>Tell us your mountaineering ambitions, timeframe, and experience level. Connect directly with our expedition directors in Portland or our summit leaders in Kathmandu.</p><div className="contact-buttons"><a href="https://wa.me/15039982034" className="landing-button landing-button-blue"><Phone size={14} /> CHAT ON WHATSAPP <ArrowRight size={14} /></a><a href="mailto:himalayan.zen.adventure@gmail.com" className="landing-button landing-button-ghost"><Mail size={14} /> EMAIL PORTLAND OFFICE</a></div><div className="contact-details"><div><span>PORTLAND, USA</span><strong>+1-503-998-2034</strong></div><div><span>KATHMANDU BASE</span><strong>NEPAL EXPEDITION HQ</strong></div><div><span>RESPONSE TIME</span><strong>WITHIN 24 HOURS</strong></div></div></div></div></section>
      </main>
      <LandingFooter />
    </>
  )
}
