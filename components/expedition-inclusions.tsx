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
    <section className="py-24 max-[600px]:py-16" aria-labelledby="inclusions-heading">
      <div className="mx-auto w-[min(1290px,calc(100%_-_64px))]">
        <div className="mb-10 grid max-w-[44rem] gap-3">
          <span className="font-[monospace] text-[10px] font-semibold tracking-[0.11em] text-[#0284c7]">WHAT YOU PAY FOR</span>
          <h2 id="inclusions-heading" className="text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold leading-none tracking-[-0.01em] uppercase">
            Included and excluded
          </h2>
          <p className="leading-[1.65] text-[#475569]">
            The Himalayan Zen package for 8,000m objectives. Prep objectives list their own inclusions in each dossier.
          </p>
        </div>
        <div className="grid gap-5 grid-cols-[repeat(auto-fit,minmax(min(100%,24rem),1fr))]">
          <div className="border border-slate-900/10 bg-white p-8">
            <h3 className="flex items-center gap-[0.6rem] text-[1.2rem] font-extrabold uppercase">
              <Check size={20} aria-hidden="true" className="text-[#2563eb]" /> Included
            </h3>
            <ul className="mt-6 grid gap-[1.1rem] p-0">
              {included.map(([name, detail]) => (
                <li className="grid grid-cols-[1.25rem_1fr] gap-3 text-[0.95rem] leading-[1.55] text-slate-700" key={name}>
                  <Check size={18} aria-hidden="true" className="text-[#2563eb]" />
                  <span><strong className="block text-slate-900">{name}</strong>{detail}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="border border-slate-900/10 bg-white p-8">
            <h3 className="flex items-center gap-[0.6rem] text-[1.2rem] font-extrabold uppercase">
              <X size={20} aria-hidden="true" className="text-[#b42318]" /> Not included
            </h3>
            <ul className="mt-6 grid gap-[1.1rem] p-0">
              {excluded.map(([name, detail]) => (
                <li className="grid grid-cols-[1.25rem_1fr] gap-3 text-[0.95rem] leading-[1.55] text-slate-700" key={name}>
                  <X size={18} aria-hidden="true" className="text-[#b42318]" />
                  <span><strong className="block text-slate-900">{name}</strong>{detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
