import type { Metadata } from 'next'
import { ExpeditionDirectory } from '@/components/expedition-directory'
import { ExpeditionHeader, LandingFooter } from '@/components/site-chrome'
import { PeakElevationChart } from '@/components/peak-elevation-chart'
import Link from 'next/link'
import { ArrowRight, Phone } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Expeditions & High Peaks | Himalayan Zen',
  description: 'Explore Himalayan Zen expeditions across the 8,000m peaks, technical Himalayan routes, and alpine preparation objectives.',
}

const screeningSteps = [
  ['01', 'APPLICATION & RESUME REVIEW', 'Share your climbing CV, summit history, glacier-rescue certifications, and readiness information with our Portland leadership.', 'REVIEWED BY LEAD GUIDE'],
  ['02', 'CASCADES CONDITIONING CHECK', 'Complete an in-person assessment on Mount Hood or Mount Rainier: crevasse rescue, steep-snow movement, and endurance.', 'PORTLAND BASE'],
  ['03', 'LOGISTICS & GEAR OUTFITTING', 'Plan personal technical gear, high-altitude medical clearances, and the logistics for moving your kit to Nepal.', 'MEDICAL & OXYGEN PREP'],
  ['04', 'KATHMANDU RENDEZVOUS', 'Meet your Lead Sirdar, complete local briefings and regulatory checks, then prepare for the mountain approach.', 'HIMALAYAN LAUNCH'],
]

export default function ExpeditionsPage() {
  return <><ExpeditionHeader /><main className="directory-page"><ExpeditionDirectory /><section className="dir-chart-section"><div className="dir-shell"><div className="dir-section-heading"><div><span className="dir-kicker">// ALTITUDE BENCHMARK TOPO</span><h2>COMPARATIVE PEAK ELEVATIONS</h2></div><p>Technical progression starts with proven competence on intermediate peaks before committing to an 8,000m summit.</p></div><div className="dir-chart-card"><PeakElevationChart /></div></div></section><section className="dir-screening" id="screening"><div className="dir-shell"><div className="dir-screening-heading"><span className="dir-kicker">// VETTING &amp; OPERATIONAL PIPELINE</span><h2>THE 4-STEP EXPEDITION<br />SCREENING PROCESS</h2><p>Strict admission criteria help preserve team readiness, safety ethics, and cohesion across high-hazard objectives.</p></div><div className="dir-process-grid">{screeningSteps.map(([number, title, description, footer]) => <article key={number} className="dir-process-card"><span>{number}</span><div><h3>{title}</h3><p>{description}</p></div><small><i />{footer}</small></article>)}</div></div></section><section className="dir-consult"><div className="dir-shell dir-consult-inner"><div><span className="dir-kicker">DUAL OPERATIONS COMMAND · PORTLAND &amp; KATHMANDU</span><h2>NEED ROUTE CONSULTATION<br />OR CUSTOM EXPEDITION PLANNING?</h2><p>Speak directly with an expedition director about your climbing portfolio, weather windows, and the right objective for your experience.</p></div><div className="dir-consult-actions"><Link className="dir-contact-primary" href="/about#contact">SCHEDULE A SCREENING CALL <ArrowRight size={14} /></Link><a className="dir-contact-secondary" href="tel:+15039982034"><Phone size={15} /> +1-503-998-2034</a></div></div></section></main><LandingFooter /></>
}
