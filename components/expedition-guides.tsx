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
    <section className="bg-white py-24 max-[600px]:py-16" id="guides" aria-labelledby="guides-heading">
      <div className="mx-auto w-[min(1290px,calc(100%_-_64px))]">
        <div className="mb-10 grid max-w-[44rem] gap-3">
          <span className="font-[monospace] text-[10px] font-semibold tracking-[0.11em] text-[#0284c7]">THE TEAM ON THE ROUTE</span>
          <h2 id="guides-heading" className="text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold leading-none tracking-[-0.01em] uppercase">
            Meet the guides
          </h2>
          <p className="leading-[1.65] text-[#475569]">
            Each objective is led by a named guide who is responsible for the climbers on that route from the first briefing to the descent.
          </p>
        </div>
        <div className="grid gap-5 grid-cols-[repeat(auto-fit,minmax(15rem,1fr))]">
          {guides.map(({ role, name, base, image, alt }) => (
            <div
              className="min-w-0 supports-[animation-timeline:view()]:animate-exp-rise supports-[animation-timeline:view()]:[animation-timeline:view()] supports-[animation-timeline:view()]:[animation-range:entry_0%_cover_32%] motion-reduce:animate-none"
              data-scroll-rise
              key={name}
            >
              <article className="group flex h-full flex-col overflow-hidden border border-slate-900/10 bg-white transition-[transform,border-color,box-shadow] duration-[350ms] ease-[ease] hover:-translate-y-1 hover:border-[#2563eb] hover:shadow-[0_20px_40px_-28px_rgb(15_23_42/0.5)]">
                <div className="relative aspect-[4/5] overflow-hidden bg-slate-900">
                  <Image
                    src={image}
                    alt={alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover motion-safe:transition-transform motion-safe:duration-[700ms] motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:scale-[1.04]"
                  />
                  <span
                    className="absolute inset-0 bg-[linear-gradient(to_top,rgb(2_6_23/0.9)_0%,rgb(2_6_23/0.25)_55%,rgb(2_6_23/0)_100%)]"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex flex-col gap-[0.4rem] p-5 text-white">
                    <span className="text-[0.7rem] font-bold tracking-[0.14em] text-[#93c5fd] uppercase">{role}</span>
                    <h3 className="text-[1.35rem] leading-[1.1] font-extrabold uppercase">{name}</h3>
                  </div>
                </div>
                <footer className="flex items-center border-t border-slate-900/[0.08] px-5 py-[0.9rem] text-xs tracking-[0.1em] text-slate-700 uppercase">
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
