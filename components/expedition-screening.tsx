const screeningSteps = [
  ['01', 'Application & resume review', 'Share your climbing CV, summit history, glacier-rescue certifications, and readiness information with our Portland leadership.'],
  ['02', 'Cascades conditioning check', 'Complete an in-person assessment on Mount Hood or Mount Rainier: crevasse rescue, steep-snow movement, and endurance.'],
  ['03', 'Logistics & gear outfitting', 'Plan personal technical gear, high-altitude medical clearances, and the logistics for moving your kit to Nepal.'],
  ['04', 'Kathmandu rendezvous', 'Meet your Lead Sirdar, complete local briefings and regulatory checks, then prepare for the mountain approach.'],
]

export function ExpeditionScreening() {
  return (
    <section className="exp-screening" aria-labelledby="screening-heading">
      <div className="dir-shell">
        <div className="exp-section-heading">
          <span className="dir-kicker">HOW YOU GET ON THE ROSTER</span>
          <h2 id="screening-heading">Four steps to the start line</h2>
          <p>Admission criteria protect team readiness and safety. Every candidate moves through the same four checks.</p>
        </div>
        <ol className="exp-steps">
          {screeningSteps.map(([number, title, description]) => (
            <li className="exp-reveal" data-scroll-rise key={number}>
              <span className="exp-step-number">{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
