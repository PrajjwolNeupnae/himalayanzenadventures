import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const topics = [
  { label: 'Summit logs', href: '/dispatches', note: 'Day-by-day accounts from camps and summit pushes' },
  { label: 'Sherpa perspectives', href: '/dispatches', note: 'Decisions on weather, rope teams, and turnaround times' },
  { label: 'Gear and permit bulletins', href: '/dispatches', note: 'Kit changes, permit windows, and departure notices' },
]

export function ExpeditionJournal() {
  return (
    <section className="exp-journal" aria-labelledby="journal-heading">
      <div className="dir-shell">
        <div className="exp-section-heading">
          <span className="dir-kicker">FROM THE FIELD</span>
          <h2 id="journal-heading">Expedition journal</h2>
          <p>Field reports from our teams, written by the people who were on the route.</p>
        </div>
        <div className="exp-journal-grid">
          <article className="exp-feature">
            <div className="exp-feature-image">
              <Image src="/dispatch-everest-dawn.png" alt="Climbers ascend Everest’s summit ridge at dawn" fill sizes="(max-width: 860px) 100vw, 60vw" />
            </div>
            <div className="exp-feature-copy">
              <span className="dir-kicker">EVEREST SOUTH COL · 14 MIN READ</span>
              <h3>The silence above 8,000 meters: inside our 1:1 Everest summit push</h3>
              <p>Lead Sirdar Pasang Sherpa breaks down the oxygen telemetry, the weather-window decision, and the quiet discipline behind the summit push.</p>
              <Link href="/dispatches/everest-south-col" className="exp-text-link">
                Read the full dispatch <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </article>
          <nav className="exp-topics" aria-label="Dispatch topics">
            {topics.map((topic) => (
              <Link href={topic.href} className="exp-topic" key={topic.label}>
                <span>
                  <strong>{topic.label}</strong>
                  <small>{topic.note}</small>
                </span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </section>
  )
}
