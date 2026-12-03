import { Check, X } from 'lucide-react'

const included = [
  ['1:1 Sherpa partner', 'A certified Sherpa per climber on 8,000m objectives, carrying reserve oxygen and a medical pack.'],
  ['Pre-season technical consult', 'Portland review of conditioning, aerobic benchmarks, and personal gear before departure.'],
  ['Boutique Base Camp', 'Private sleeping dome, insulated mattress, heated dining, and a resident expedition physician.'],
  ['Oxygen system', 'Six 4-liter cylinders, TopOut masks, and regulators per climber on 8,000m packages.'],
  ['Satellite and radio comms', 'Starlink at Base Camp and Camp 2, with VHF monitoring and a personal tracker for each climber.'],
  ['Permits and liaison', 'Nepal government permits, national park entry, and our liaison team in Kathmandu.'],
]

const excluded = [
  ['International flights', 'Round-trip airfare between your home country and Kathmandu.'],
  ['Personal technical gear', 'Down suit, expedition boots, crampons, harness, and a sleeping bag rated to -40°C.'],
  ['Evacuation and medical insurance', 'High-altitude evacuation to 8,848m with repatriation, which we require before confirmation.'],
  ['Nepal entry visa', 'A 90-day multiple-entry tourist visa, available on arrival in Kathmandu.'],
  ['Personal expenses', 'Alcohol, laundry, personal satellite-phone airtime, and discretionary tips.'],
]

export function ExpeditionInclusions() {
  return (
    <section className="exp-inclusions" aria-labelledby="inclusions-heading">
      <div className="dir-shell">
        <div className="exp-section-heading">
          <span className="dir-kicker">WHAT YOU PAY FOR</span>
          <h2 id="inclusions-heading">Included and excluded</h2>
          <p>The Himalayan Zen package for 8,000m objectives. Prep objectives list their own inclusions in each dossier.</p>
        </div>
        <div className="exp-inclusion-grid">
          <div className="exp-inclusion-panel">
            <h3><Check size={20} aria-hidden="true" className="exp-mark-yes" /> Included</h3>
            <ul className="exp-inclusion-list">
              {included.map(([name, detail]) => (
                <li key={name}>
                  <Check size={18} aria-hidden="true" className="exp-mark-yes" />
                  <span><strong>{name}</strong>{detail}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="exp-inclusion-panel">
            <h3><X size={20} aria-hidden="true" className="exp-mark-no" /> Not included</h3>
            <ul className="exp-inclusion-list">
              {excluded.map(([name, detail]) => (
                <li key={name}>
                  <X size={18} aria-hidden="true" className="exp-mark-no" />
                  <span><strong>{name}</strong>{detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
