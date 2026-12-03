import Link from 'next/link'
import { ArrowRight, Phone } from 'lucide-react'

export function ExpeditionConsult() {
  return (
    <section className="bg-[#0a0f16] py-20 text-white" aria-labelledby="consult-heading">
      <div className="mx-auto grid w-[min(1290px,calc(100%_-_64px))] items-center gap-8 grid-cols-[minmax(0,1fr)_auto] max-[860px]:grid-cols-[1fr]">
        <div>
          <span className="font-[monospace] text-[10px] font-semibold tracking-[0.11em] text-[#fb7185]">PORTLAND AND KATHMANDU DESKS</span>
          <h2 id="consult-heading" className="mt-3 text-[clamp(2rem,4vw,3rem)] font-extrabold leading-none uppercase">
            Not sure which objective fits?
          </h2>
          <p className="mt-4 max-w-xl leading-[1.6] text-white/80">
            Speak with an expedition director about your climbing history, your season, and the route that matches your experience.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/about#contact"
            className="inline-flex items-center gap-2 bg-[#2563eb] px-5 py-[0.9rem] text-[0.8125rem] font-bold tracking-[0.08em] text-white no-underline uppercase transition-[transform,background-color] duration-200 ease-[ease] hover:-translate-y-0.5 hover:bg-[#1d4ed8]"
          >
            Schedule a screening call <ArrowRight size={15} aria-hidden="true" />
          </Link>
          <a
            href="tel:+15039982034"
            className="inline-flex items-center gap-2 border border-white/60 px-5 py-[0.9rem] text-[0.8125rem] font-bold tracking-[0.08em] text-white no-underline uppercase transition-[transform,background-color] duration-200 ease-[ease] hover:-translate-y-0.5 hover:bg-white/[0.12]"
          >
            <Phone size={15} aria-hidden="true" /> +1-503-998-2034
          </a>
        </div>
      </div>
    </section>
  )
}
