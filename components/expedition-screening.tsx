const screeningSteps = [
  ['01', 'Application & resume review', 'Share your climbing CV, summit history, glacier-rescue certifications, and readiness information with our Portland leadership.'],
  ['02', 'Cascades conditioning check', 'Complete an in-person assessment on Mount Hood or Mount Rainier: crevasse rescue, steep-snow movement, and endurance.'],
  ['03', 'Logistics & gear outfitting', 'Plan personal technical gear, high-altitude medical clearances, and the logistics for moving your kit to Nepal.'],
  ['04', 'Kathmandu rendezvous', 'Meet your Lead Sirdar, complete local briefings and regulatory checks, then prepare for the mountain approach.'],
]

export function ExpeditionScreening() {
  return (
    <section className="bg-white py-24 max-[600px]:py-16" aria-labelledby="screening-heading">
      <div className="mx-auto w-[min(1290px,calc(100%_-_64px))]">
        <div className="mb-10 grid max-w-[44rem] gap-3">
          <span className="font-[monospace] text-[10px] font-semibold tracking-[0.11em] text-[#0284c7]">HOW YOU GET ON THE ROSTER</span>
          <h2 id="screening-heading" className="text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold leading-none tracking-[-0.01em] uppercase">
            Four steps to the start line
          </h2>
          <p className="leading-[1.65] text-[#475569]">
            Admission criteria protect team readiness and safety. Every candidate moves through the same four checks.
          </p>
        </div>
        <ol className="grid gap-5 p-0 grid-cols-[repeat(auto-fit,minmax(14rem,1fr))]">
          {screeningSteps.map(([number, title, description]) => (
            <li
              className="grid content-start gap-3 border-t-[3px] border-[#2563eb] bg-[#f6f7f9] p-7 supports-[animation-timeline:view()]:animate-exp-rise supports-[animation-timeline:view()]:[animation-timeline:view()] supports-[animation-timeline:view()]:[animation-range:entry_0%_cover_32%] motion-reduce:animate-none"
              data-scroll-rise
              key={number}
            >
              <span className="text-[0.8125rem] font-bold tracking-[0.12em] text-[#2563eb]">{number}</span>
              <h3 className="text-[1.1rem] leading-[1.2] font-extrabold uppercase">{title}</h3>
              <p className="text-[0.95rem] leading-[1.6] text-slate-600">{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
