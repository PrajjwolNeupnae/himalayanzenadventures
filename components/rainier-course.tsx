import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Check, MapPin, ShieldCheck } from 'lucide-react'
import { CourseRegistration } from '@/components/course-registration'
import { ExpeditionHeader, LandingFooter } from '@/components/site-chrome'

const facts = [
  ['LOCATION', 'MT. RAINIER, WA', 'PARADISE / NISQUALLY'],
  ['ELEVATION', '14,411 FT / 4,392 M', 'ACTIVE PROVING ARENA'],
  ['DURATION', '3 FULL DAYS', 'FIELD IMMERSION'],
  ['GUIDE RATIO', '3:1 MAXIMUM', 'AMGA / IFMGA LEADS'],
  ['TECHNICAL GRADE', 'GRADE III ALPINE', 'LIVE GLACIER TERRAIN'],
  ['TUITION', '$1,450 USD', '100% PIPELINE CREDIT'],
]

const pillars = [
  ['GLACIER TRAVEL', 'Read changing snow bridges, crevasse orientation, and visible serac terrain with experienced field instructors.'],
  ['TEAM RESCUE SYSTEMS', 'Practice team communication, anchor planning, and haul-system concepts in supervised training scenarios.'],
  ['SELF-RESCUE AWARENESS', 'Build familiarity with rope movement, equipment checks, and rescue decisions under direct instructor guidance.'],
]

const syllabus = [
  {
    day: 'DAY 01',
    title: 'GLACIER PHYSICS, ROPE TEAM MOVEMENT & ANCHOR LABS',
    location: 'PARADISE TO LOWER SNOWFIELD · 5,400–7,200 FT',
    schedule: [
      ['07:00', 'Gear audit, rope-team setup, and a review of the day’s terrain and weather.'],
      ['10:00–14:00', 'Glacier-travel spacing, communication, and snowfield movement practice.'],
      ['14:00–18:00', 'Instructor-led anchor selection and rescue-system demonstrations on suitable terrain.'],
    ],
  },
  {
    day: 'DAY 02',
    title: 'LIVE CREVASSE NAVIGATION & COMPANION RESCUE SCENARIOS',
    location: 'NISQUALLY / COWLITZ GLACIER · 9,000–10,200 FT',
    schedule: [
      ['06:00', 'Approach planning, route observation, and hazard awareness with the guide team.'],
      ['09:00–13:00', 'Supervised crevasse-response scenarios with controlled training loads.'],
      ['13:30–17:30', 'Practice team roles, safe load transitions, and clear rescue communication.'],
    ],
  },
  {
    day: 'DAY 03',
    title: 'RUNNING BELAYS, WHITEOUT NAVIGATION & FIELD DEBRIEF',
    location: 'HIGH MUIR SECTOR · 10,188 FT TO BASE',
    schedule: [
      ['06:30', 'Instructor demonstration of high-angle movement and protection choices.'],
      ['10:00–13:00', 'Navigation exercise using compass bearings, altimeter readings, and GPS waypoints.'],
      ['14:00–17:00', 'Return to Paradise, gear check, individual skills review, and course debrief.'],
    ],
  },
]

const prerequisites = [
  ['AEROBIC CAPACITY', 'Comfort with sustained climbing and a 40–45 lb pack over snow and uneven terrain.'],
  ['CRAMPON FAMILIARITY', 'Prior crampon or snowshoe experience is recommended; foundational movement is reviewed.'],
  ['COLD-WEATHER READINESS', 'Be prepared for full days outdoors in below-freezing temperatures, wind, and blowing snow.'],
  ['AGE & MEDICAL CLEARANCE', 'Participants must be 18+ and complete the course medical history and liability forms.'],
]

const providedGear = ['Team ropes and shared safety rigging', 'Snow anchors for supervised practice', 'Rescue pulleys and rigging carabiners', 'Team communication equipment']
const personalGear = ['Rigid mountaineering boots', 'Steel crampons with anti-balling plates', 'Alpine ice axe and climbing harness', 'Locking carabiners and prusik cords', 'Glacier glasses and storm shell']

export function RainierCourse() {
  return <><ExpeditionHeader /><main className="rainier-page"><section className="course-crumb"><div className="course-shell"><div><Link href="/courses">COURSES</Link><span>/</span><span>03 TECHNICAL TRAINING</span><span>/</span><span>PACIFIC NORTHWEST</span><span>/</span><strong>COURSE #CR-301</strong></div><p><i /> 2027 SUMMER SESSIONS OPEN <span>·</span> MT. RAINIER NP PERMITTEE</p></div></section>
    <section className="rainier-title course-shell"><div><span className="course-kicker">TECHNICAL GLACIOLOGY FIELD INTENSIVE</span><h1>MOUNT RAINIER 3-DAY<br />GLACIER &amp; CREVASSE RESCUE CLINIC</h1><p>Practice glacier travel, rescue communication, and crevasse-response fundamentals with qualified Cascades instructors in supervised field conditions.</p></div><div className="rainier-title-actions"><a href="#register">ENROLL IN COURSE <ArrowRight size={15} /></a><a href="#syllabus">VIEW CURRICULUM <ArrowRight size={15} /></a></div></section>
    <section className="course-facts course-shell">{facts.map(([label, value, note], index) => <div className={index === 5 ? 'course-fact tuition' : 'course-fact'} key={label}><span>{label}</span><strong>{value}</strong><small>{note}</small></div>)}</section>
    <section className="course-hero-media course-shell"><Image src="/rainier-clinic.png" alt="Roped climbers practice a supervised rescue drill near a Rainier glacier crevasse" fill priority sizes="100vw" /><div className="course-hero-shade" /><div className="course-live-badge"><i /> TRAINING FIELD · NISQUALLY / COWLITZ GLACIER</div><div className="course-hero-caption"><div><span>ACTIVE TRAINING GROUNDS</span><h2>NISQUALLY ICEFALL &amp; INGHAM GLACIER ARENAS</h2><p>Field instruction on real glacier terrain, adapted to current conditions and instructor judgment.</p></div><div className="course-hero-stats"><strong>10,188 FT<small>CAMP MUIR BASE</small></strong><strong>1:3 RATIO<small>LEAD GUIDE OVERSIGHT</small></strong></div></div></section>
    <section className="course-detail-layout course-shell"><article className="course-main-content">
      <section id="overview" className="course-content-section"><span className="course-kicker course-red-kicker">THE PACIFIC NORTHWEST PROVING GROUND</span><h2>COURSE OVERVIEW &amp; HIMALAYAN RELEVANCE</h2><p>Mount Rainier’s glacial terrain offers dynamic ice, serac zones, and crevasse environments used by climbers preparing for Himalayan routes. The Nisqually and Cowlitz glaciers make a demanding outdoor classroom for glacier travel, team communication, and supervised rescue practice.</p><p>This three-day intensive moves beyond classroom demonstrations. Participants practice as a rope team, build familiarity with snow anchors, and work through rescue scenarios under instructor supervision. Conditions vary, and the day’s plan changes with the mountain.</p><div className="course-pillar-grid">{pillars.map(([title, body], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{body}</p></article>)}</div></section>
      <section className="course-content-section" id="syllabus"><span className="course-kicker">INSTRUCTIONAL SYLLABUS</span><h2>WHAT YOU WILL MASTER</h2><div className="course-day-list">{syllabus.map((day) => <article key={day.day}><div className="course-day-heading"><strong>{day.day}</strong><div><h3>{day.title}</h3><span>{day.location}</span></div></div><ul>{day.schedule.map(([time, description]) => <li key={time}><strong>{time}</strong><span>{description}</span></li>)}</ul></article>)}</div></section>
      <section className="course-content-section course-prerequisites"><div><span className="course-kicker">PREPARE FOR THE FIELD</span><h2>PREREQUISITES &amp; PHYSICAL STANDARDS</h2><p>Because the clinic operates on active alpine glaciers in variable weather, participants should arrive with baseline fitness and cold-weather readiness.</p></div><div className="course-prereq-grid">{prerequisites.map(([title, body]) => <article key={title}><Check size={18} /><div><strong>{title}</strong><p>{body}</p></div></article>)}</div></section>
      <section className="course-content-section" id="gear"><span className="course-kicker">EQUIPMENT ARCHITECTURE</span><h2>REQUIRED TECHNICAL GEAR</h2><p>Himalayan Zen supplies team safety rigging, ropes, and shared technical anchors. Climbers bring personal mountaineering equipment.</p><div className="course-gear-grid"><GearList title="PROVIDED BY HIMALAYAN ZEN" label="TEAM GEAR" items={providedGear} /><GearList title="CLIMBER’S PERSONAL KIT" label="REQUIRED" items={personalGear} urgent /></div><p className="course-gear-note">Boot, crampon, and ice-axe rentals may be available through the Portland Gear Depot by advance reservation.</p></section>
      <section className="course-content-section" id="instructors"><span className="course-kicker">INSTRUCTIONAL LEADERSHIP</span><h2>MEET YOUR LEAD INSTRUCTORS</h2><div className="course-instructor-grid"><Instructor image="/marcus-profile.png" name="MARCUS VANCE" role="CASCADES LEAD GUIDE & TECHNICAL DIRECTOR" credential="AMGA SPI / WILDERNESS EMT" alt="Portrait of Cascades instructor Marcus Vance" body="Pacific Northwest guide and rescue professional leading readiness reviews, glacier instruction, and supervised rescue skills." /><Instructor image="/pasang-profile.png" name="PASANG GELU SHERPA" role="SENIOR GUEST MOUNTAIN GUIDE" credential="8-TIME EVEREST SUMMITEEER" alt="Portrait of senior Sherpa guide Pasang Gelu" body="An experienced Himalayan guide sharing perspective on rope-team habits, high-altitude movement, and expedition systems." /></div></section>
      <section className="course-content-section course-profile-section" id="profile"><div className="course-profile-heading"><div><span className="course-kicker">SPATIAL TOPOLOGY</span><h2>RAINIER FIELD LAB PROFILE &amp; ROUTE VECTOR</h2></div><span>NISQUALLY LAB SECTOR</span></div><div className="course-profile-chart"><svg viewBox="0 0 700 180" role="img" aria-labelledby="rainier-profile-title"><title id="rainier-profile-title">Elevation profile from Paradise to Camp Muir and the Nisqually crevasse lab</title><line x1="50" x2="680" y1="30" y2="30" /><line x1="50" x2="680" y1="80" y2="80" /><line x1="50" x2="680" y1="130" y2="130" /><text x="10" y="34">14,411 FT</text><text x="10" y="84">10,188 FT</text><text x="10" y="134">5,400 FT</text><polygon points="50,150 180,125 320,80 480,65 590,35 680,25 680,165 50,165" /><polyline points="50,150 180,125 320,80 480,65 590,35 680,25" /><circle cx="50" cy="150" r="4" /><circle cx="320" cy="80" r="4" /><circle cx="480" cy="65" r="5" /><circle cx="680" cy="25" r="4" /><text x="50" y="165">PARADISE · DAY 1</text><text x="275" y="72">CAMP MUIR</text><text x="430" y="55">NISQUALLY LAB</text><text x="578" y="20">COLUMBIA CREST</text></svg></div><p>Primary training terrain concentrates between 7,000 and 10,800 feet; the final itinerary is set by current mountain conditions.</p></section>
    </article><aside className="course-sidebar"><CourseRegistration /><section className="course-credit"><span>HIMALAYAN ZEN DIRECT INCENTIVE</span><h3>100% EXPEDITION PIPELINE CREDIT</h3><p>Course tuition may be credited toward a qualifying Himalayan Zen expedition booked within 18 months of course completion. Confirm eligibility and terms with the expedition desk.</p><small>VALID FOR 18 MONTHS · TERMS APPLY</small></section><section className="course-parameters"><h3>FIELD OPERATING PARAMETERS</h3><div><ShieldCheck size={18} /><p><strong>COHORT CAPACITY</strong><span>Six students per session; guide ratios are set for the day’s conditions.</span></p></div><div><MapPin size={18} /><p><strong>MEETING HEADQUARTERS</strong><span>Ashford Base and Paradise Visitor Center, Mount Rainier National Park.</span></p></div><div><Check size={18} /><p><strong>COURSE REVIEW</strong><span>Instructor feedback and a skills review at the end of the clinic.</span></p></div></section><section className="course-support"><h3>QUESTIONS ABOUT GEAR OR FITNESS?</h3><p>Speak directly with our Cascades Expedition Desk before enrolling.</p><a href="tel:+15039982034">+1-503-998-2034</a><a href="mailto:ops@himalayanzen.com">ops@himalayanzen.com</a></section></aside></section>
    <section className="course-related"><div className="course-shell"><div className="course-related-heading"><div><span className="course-kicker">TECHNICAL CLIMBING CONTINUUM</span><h2>RELATED TRAINING MODULES</h2></div><Link href="/courses">VIEW ALL COURSES <ArrowRight size={14} /></Link></div><div className="course-related-grid">{[['/hood-card.png', 'MOUNT HOOD, OR · 2 DAYS', 'MOUNT HOOD STEEP SNOW & ICE ASCENT', '$1,180'], ['/hypoxia-lab.png', 'PORTLAND LAB HQ · 4 DAYS', '8,000M PHYSIOLOGICAL & HYPOXIC CONDITIONING', '$1,890'], ['/dispatch-gear.png', 'NORTH CASCADES · 1–7 DAYS', 'CUSTOM 1:1 EXPEDITION PREP & GEAR AUDIT', '$650 / DAY']].map(([image, meta, title, price]) => <article key={title}><Image src={image} alt="" width={560} height={350} /><span>{meta}</span><h3>{title}</h3><strong>{price}</strong></article>)}</div></div></section>
    <section className="course-assurance"><div className="course-shell"><div><ShieldCheck size={34} /><div><h2>AMGA-ACCREDITED BUSINESS &amp; AUTHORIZED PERMITTEE</h2><p>Mount Rainier clinics operate under commercial use authorization issued by the National Park Service Wilderness Branch.</p></div></div><a href="#register">ENROLL NOW <ArrowRight size={14} /></a></div></section>
  </main><LandingFooter /></>
}

function GearList({ title, label, items, urgent = false }: { title: string; label: string; items: string[]; urgent?: boolean }) {
  return <section className="course-gear-list"><div><h3>{title}</h3><span className={urgent ? 'is-required' : ''}>{label}</span></div><ul>{items.map((item) => <li key={item}><i className={urgent ? 'gear-red' : ''} />{item}</li>)}</ul><p>{urgent ? 'Rental boots, crampons, and axes may be available by advance reservation.' : 'Included in the course fee; shared safety hardware is not subject to supplemental rental fees.'}</p></section>
}

function Instructor({ image, name, role, credential, alt, body }: { image: string; name: string; role: string; credential: string; alt: string; body: string }) {
  return <article className="course-instructor"><Image src={image} alt={alt} width={80} height={80} /><div><h3>{name}</h3><span>{role}</span><small>{credential}</small></div><p>{body}</p></article>
}
