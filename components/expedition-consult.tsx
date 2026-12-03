import Link from 'next/link'
import { ArrowRight, Phone } from 'lucide-react'

export function ExpeditionConsult() {
  return (
    <section className="exp-consult" aria-labelledby="consult-heading">
      <div className="dir-shell exp-consult-inner">
        <div>
          <span className="dir-kicker">PORTLAND AND KATHMANDU DESKS</span>
          <h2 id="consult-heading">Not sure which objective fits?</h2>
          <p>Speak with an expedition director about your climbing history, your season, and the route that matches your experience.</p>
        </div>
        <div className="exp-consult-actions">
          <Link href="/about#contact" className="exp-button exp-button-primary">
            Schedule a screening call <ArrowRight size={15} aria-hidden="true" />
          </Link>
          <a href="tel:+15039982034" className="exp-button exp-button-secondary">
            <Phone size={15} aria-hidden="true" /> +1-503-998-2034
          </a>
        </div>
      </div>
    </section>
  )
}
