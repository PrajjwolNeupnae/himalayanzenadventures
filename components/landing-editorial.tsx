import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const dispatches = [
  { category: 'EXPEDITION NOTES', title: 'The South Col: preparing for Everest’s final ridge', date: 'FIELD JOURNAL · 8 MIN READ', image: '/dispatch-everest-dawn.png', alt: 'First light on Everest above the South Col', href: '/dispatches/everest-south-col' },
  { category: 'MOUNTAIN CULTURE', title: 'The people and patience behind the Khumbu Icefall', date: 'FROM KATHMANDU · 6 MIN READ', image: '/dispatch-icefall-doctors.png', alt: 'Icefall doctors working in the Khumbu', href: '/dispatches' },
  { category: 'GEAR & PREPARATION', title: 'What belongs in your high-altitude kit', date: 'PREPARATION · 5 MIN READ', image: '/dispatch-gear.png', alt: 'Technical mountaineering equipment prepared for an expedition', href: '/dispatches' },
]

const guides = [
  { name: 'Nima Sherpa', role: 'EVEREST SUMMITEER · NEPAL', image: '/nima-profile.png', alt: 'Nima Sherpa, Himalayan Zen expedition guide' },
  { name: 'Pasang Sherpa', role: 'HIGH-ALTITUDE LEADER · KHUMBU', image: '/pasang-profile.png', alt: 'Pasang Sherpa, Himalayan Zen expedition guide' },
  { name: 'Marcus Johnson', role: 'CASCADE ALPINE INSTRUCTOR · USA', image: '/marcus-profile.png', alt: 'Marcus Johnson, Himalayan Zen alpine instructor' },
]

const sectionClass = 'py-[clamp(58px,8vw,112px)] max-[650px]:py-[54px]'
const headingClass = 'mb-7 flex items-end justify-between gap-7 max-[650px]:flex-col max-[650px]:items-start max-[650px]:gap-3.5'
const headingTitleClass = 'mt-3 max-w-[760px] text-[clamp(34px,5vw,62px)] leading-[.98] font-semibold tracking-[-0.025em] [font-family:var(--landing-display)] max-[650px]:text-[clamp(35px,10vw,48px)]'
const cardGridClass = 'grid grid-cols-3 gap-5 max-[850px]:gap-3.5 max-[650px]:grid-cols-1 max-[650px]:gap-[22px]'
const easeArrive = 'ease-[cubic-bezier(.2,.65,.3,1)]'

export function GuidesSection() {
  return (
    <section className={`${sectionClass} bg-white text-[#111]`} aria-labelledby="guides-title">
      <div className="landing-shell">
        <div className={headingClass}>
          <div>
            <span className="landing-eyebrow">LOCAL KNOWLEDGE. SHARED EXPERIENCE.</span>
            <h2 id="guides-title" className={headingTitleClass}>MEET YOUR MOUNTAIN GUIDES.</h2>
          </div>
          <Link href="/about" className="landing-inline-link">OUR APPROACH <ArrowRight size={14} /></Link>
        </div>
        <p className="-mt-2 mb-[30px] max-w-[810px] text-[17px] leading-[1.7] font-normal text-[#c5bbb2] [font-family:var(--landing-body)] max-[650px]:mb-[23px] max-[650px]:mt-0 max-[650px]:text-[15px] max-[850px]:text-[15px]">
          The people leading your expedition bring real summit experience, deep local roots, and a steady commitment to getting every team home safely.
        </p>
        <div className={cardGridClass}>
          {guides.map((guide, index) => (
            <article
              className="group min-w-0 animate-[content-arrive_0.7s_both]"
              key={guide.name}
              style={{ animationDelay: `${index * 90}ms` }}
            >
              <div className="relative h-[clamp(250px,31vw,400px)] overflow-hidden bg-[#e8ebed] max-[650px]:h-[360px]">
                <Image
                  src={guide.image}
                  alt={guide.alt}
                  fill
                  sizes="(max-width: 700px) 100vw, 33vw"
                  className={`object-cover object-[center_35%] transition-transform duration-[650ms] ${easeArrive} group-hover:scale-[1.035]`}
                />
                <span className="absolute top-3.5 left-3.5 bg-white px-2.5 py-2 font-mono text-[10px] font-medium text-[#111]">0{index + 1}</span>
              </div>
              <h3 className="mt-[17px] mb-1 text-2xl font-semibold [font-family:var(--landing-display)] max-[850px]:text-[21px]">{guide.name}</h3>
              <p className="m-0 text-[11px] font-medium tracking-[0.1em] text-[#59636c] [font-family:var(--landing-body)]">{guide.role}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function DispatchSection() {
  return (
    <section className={`${sectionClass} bg-[#f4f6f8] text-[#111]`} aria-labelledby="dispatch-title">
      <div className="landing-shell">
        <div className={headingClass}>
          <div>
            <span className="landing-eyebrow">NOTES FROM THE FIELD</span>
            <h2 id="dispatch-title" className={headingTitleClass}>DISPATCHES &amp; FIELD NOTES.</h2>
          </div>
          <Link href="/dispatches" className="landing-inline-link">ALL STORIES <ArrowRight size={14} /></Link>
        </div>
        <div className={cardGridClass}>
          {dispatches.map((item, index) => (
            <article
              className="group min-w-0 bg-white shadow-[0_5px_18px_rgba(17,24,39,.045)] transition-[transform,box-shadow] duration-250 animate-[content-arrive_0.7s_both] hover:-translate-y-[5px] hover:shadow-[0_14px_32px_rgba(17,24,39,.11)]"
              key={item.title}
              style={{ animationDelay: `${index * 90}ms` }}
            >
              <Link href={item.href} className="relative block h-[clamp(190px,22vw,290px)] overflow-hidden bg-[#d7dce0] max-[650px]:h-[250px]">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 700px) 100vw, 33vw"
                  className={`object-cover transition-transform duration-[650ms] ${easeArrive} group-hover:scale-[1.04]`}
                />
              </Link>
              <div className="px-5 pt-5 pb-[18px]">
                <span className="text-[9px] font-semibold tracking-[0.13em] text-[var(--landing-blue)] [font-family:var(--landing-display)]">{item.category}</span>
                <h3 className="mt-3 mb-4 min-h-[3.2em] text-[clamp(20px,2vw,25px)] leading-[1.15] font-semibold [font-family:var(--landing-display)] max-[650px]:min-h-0 max-[650px]:text-[24px] [&_a:hover]:text-[var(--landing-blue)]">
                  <Link href={item.href}>{item.title}</Link>
                </h3>
                <div className="flex items-center justify-between gap-3.5 border-t border-[#e5e7eb] pt-[13px]">
                  <small className="text-[10px] font-medium tracking-[0.08em] text-[#65707a] [font-family:var(--landing-body)]">{item.date}</small>
                  <Link
                    href={item.href}
                    aria-label={`Read ${item.title}`}
                    className="grid h-9 w-9 place-items-center bg-[#f0f2f4] transition-colors duration-200 hover:bg-[#111] hover:text-white"
                  >
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
