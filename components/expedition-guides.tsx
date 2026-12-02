import Image from 'next/image'

const guides = [
  {
    role: 'Lead Sirdar · Khumbu',
    name: 'Pasang Sherpa',
    base: 'Everest Base Camp',
    image: '/pasang-profile.png',
    alt: 'Pasang Sherpa, lead sirdar for Himalayan Zen Khumbu expeditions',
  },
  {
    role: 'Operations · Portland',
    name: 'Marcus Vance',
    base: 'Portland, Oregon',
    image: '/marcus-profile.png',
    alt: 'Marcus Vance, director of operations at Himalayan Zen',
  },
  {
    role: 'Medicine · Base Camp',
    name: 'Expedition physician',
    base: 'Everest Base Camp',
    image: '/hypoxia-lab.png',
    alt: 'Climber training with a hypoxic mask in a physiology lab',
  },
  {
    role: 'Technical · Cascades',
    name: 'Glacier instructor',
    base: 'Mount Hood & Mount Rainier',
    image: '/rainier-clinic.png',
    alt: 'Roped climbers practicing a crevasse rescue drill on a glacier',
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
          {guides.map(({ role, name, base, image, alt }) => (
            <div className="exp-reveal" data-scroll-rise key={name}>
              <article className="exp-guide">
                <div className="exp-guide-media">
                  <Image src={image} alt={alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" />
                  <span className="exp-guide-shade" aria-hidden="true" />
                  <div className="exp-guide-caption">
                    <span className="exp-guide-role">{role}</span>
                    <h3>{name}</h3>
                  </div>
                </div>
                <footer className="exp-guide-footer">
                  <span>{base}</span>
                </footer>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
