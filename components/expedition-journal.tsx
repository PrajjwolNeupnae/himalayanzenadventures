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
    <section className="py-24 max-[600px]:py-16" aria-labelledby="journal-heading">
      <div className="mx-auto w-[min(1290px,calc(100%_-_64px))]">
        <div className="mb-10 grid max-w-[44rem] gap-3">
          <span className="font-[monospace] text-[10px] font-semibold tracking-[0.11em] text-[#0284c7]">FROM THE FIELD</span>
          <h2 id="journal-heading" className="text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold leading-none tracking-[-0.01em] uppercase">
            Expedition journal
          </h2>
          <p className="leading-[1.65] text-[#475569]">Field reports from our teams, written by the people who were on the route.</p>
        </div>
        <div className="grid gap-6 grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] max-[860px]:grid-cols-[1fr]">
          <article className="grid overflow-hidden border border-slate-900/10 bg-white">
            <div className="relative aspect-[16/10]">
              <Image
                src="/dispatch-everest-dawn.png"
                alt="Climbers ascend Everest’s summit ridge at dawn"
                fill
                sizes="(max-width: 860px) 100vw, 60vw"
                className="object-cover"
              />
            </div>
            <div className="grid content-start gap-[0.9rem] p-7">
              <span className="font-[monospace] text-[10px] font-semibold tracking-[0.11em] text-[#0284c7]">EVEREST SOUTH COL · 14 MIN READ</span>
              <h3 className="text-2xl leading-[1.15] font-extrabold uppercase">
                The silence above 8,000 meters: inside our 1:1 Everest summit push
              </h3>
              <p className="leading-[1.6] text-slate-600">
                Lead Sirdar Pasang Sherpa breaks down the oxygen telemetry, the weather-window decision, and the quiet discipline behind the summit push.
              </p>
              <Link
                href="/dispatches/everest-south-col"
                className="inline-flex items-center gap-2 text-[0.8125rem] font-bold tracking-[0.08em] text-[#2563eb] no-underline uppercase"
              >
                Read the full dispatch <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </article>
          <nav className="grid content-start border border-slate-900/10 bg-white" aria-label="Dispatch topics">
            {topics.map((topic) => (
              <Link
                href={topic.href}
                className="flex items-center justify-between gap-4 border-b border-slate-900/10 p-6 text-slate-900 no-underline transition-[background-color,padding-left] duration-[250ms] ease-[ease] last:border-b-0 hover:bg-[#f6f7f9] hover:pl-8"
                key={topic.label}
              >
                <span className="grid gap-[0.35rem]">
                  <strong className="text-base font-extrabold uppercase">{topic.label}</strong>
                  <small className="text-sm leading-[1.5] text-slate-500">{topic.note}</small>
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
