import { Compass, HeartPulse, Mountain, Snowflake } from 'lucide-react'

const guides = [
  {
    icon: Mountain,
    role: 'Lead Sirdar · Khumbu',
    title: 'Pasang Sherpa',
    base: 'Everest Base Camp',
    summary: 'Plans Icefall rope teams, rotation timing, and summit-day turnaround decisions for every 8,000m objective.',
  },
  {
    icon: Compass,
    role: 'Operations · Portland',
    title: 'Expedition director',
    base: 'Portland, Oregon',
    summary: 'Runs pre-season conditioning, gear vetting, and the medical and permit paperwork before anyone flies to Nepal.',
  },
  {
    icon: HeartPulse,
    role: 'Medicine · Base Camp',
    title: 'Expedition physician',
    base: 'Everest Base Camp',
    summary: 'Resident at Base Camp for oxygen saturation reviews, blood checks, and altitude illness response.',
  },
  {
    icon: Snowflake,
    role: 'Technical · Cascades',
    title: 'Glacier instructor',
    base: 'Mount Hood & Mount Rainier',
    summary: 'Teaches crevasse rescue, steep-snow movement, and the Cascades conditioning check that every climber completes.',
  },
]

export function ExpeditionGuides() {
  return (
    <section className="exp-guides dir-shell-section" id="guides" aria-labelledby="guides-heading">
      <div className="dir-shell">
        <div className="exp-section-heading">
          <span className="dir-kicker">THE TEAM ON THE ROUTE</span>
          <h2 id="guides-heading">Meet the guides</h2>
          <p>Each objective is led by a named guide who is responsible for the climbers on that route from the first briefing to the descent.</p>
        </div>
        <div className="exp-guide-grid">
          {guides.map(({ icon: Icon, role, title, base, summary }) => (
            <div className="exp-reveal" data-scroll-rise key={title}>
              <article className="exp-guide">
                <span className="exp-guide-icon" aria-hidden="true">
                  <Icon size={22} />
                </span>
                <span className="exp-guide-role">{role}</span>
                <h3>{title}</h3>
                <p>{summary}</p>
                <span className="exp-guide-base">{base}</span>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
