import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Check, Download, MapPin, ShieldCheck, X } from 'lucide-react'
import { ExpeditionHeader, LandingFooter } from '@/components/site-chrome'
import { ExpeditionAccordion } from '@/components/expedition-accordion'
import { ItineraryAccordion } from '@/components/itinerary-accordion'

const metrics = [
  ['DURATION', '60 DAYS', 'APR 05 – JUN 03'],
  ['ROUTE', 'SOUTH COL', 'SOUTHEAST RIDGE'],
  ['PEAK ELEVATION', '8,848.86 M', 'HIGHEST ON EARTH'],
  ['GUIDING RATIO', '1:1 SHERPA', 'CERTIFIED SUMMITEER'],
  ['EXPEDITION ROSTER', '8 CLIMBERS', '4 SPOTS REMAINING'],
  ['BASE INVESTMENT', '$68,500', 'USD ALL-INCLUSIVE'],
]

const features = [
  { title: '1:1 SHERPA RATIO', body: 'A dedicated, internationally licensed Sherpa partner focused on your pace, oxygen flow, and safety throughout the summit push.' },
  { title: 'SUMMIT OXYGEN MATRIX', body: 'Six 4-liter carbon-fiber cylinders, TopOut masks, redundant regulators, and emergency reserves at Camp 3 and the South Col.' },
  { title: 'BOUTIQUE BASE CAMP', body: 'Private sleeping domes, thermal mattresses, a heated dining marquee, espresso bar, satellite connectivity, and a resident medical officer.' },
  { title: 'PACIFIC NW FOUNDATION', body: 'Pre-season acclimatization guidance, aerobic benchmarks, and technical gear consults with our Oregon alpine director.' },
]

const camps = [
  { stage: 'STAGE 01', elevation: '5,364 M / 17,598 FT', title: 'EVEREST BASE CAMP', body: 'Set on the active Khumbu Glacier. The operational heart of the expedition, with private sleeping domes, heated dining, Starlink, medical support, and a full-time kitchen team.', meta: ['ROLE: ACCLIMATIZATION HUB', 'DURATION: 3–4 WEEKS'] },
  { stage: 'STAGE 02', elevation: '6,065 M / 19,900 FT', title: 'CAMP 1 · WESTERN CWM', body: 'Established above the Khumbu Icefall. A transition point beyond the seracs and ladders, before crossing the broad glaciated floor of the Western Cwm.', meta: ['HAZARD: ICEFALL MOVEMENT', 'TRANSIT: 5–8 HOURS'] },
  { stage: 'STAGE 03', elevation: '6,400 M / 21,000 FT', title: 'CAMP 2 · ADVANCED BASE', body: 'Set beneath the immense wall of Lhotse, with semi-permanent cook tents, individual sleeping units, and oxygen reserves for acclimatization rotations.', meta: ['ROLE: STAGING CITADEL', 'REST CYCLES: 2 ROTATIONS'] },
  { stage: 'STAGE 04', elevation: '7,200 M / 23,625 FT', title: 'CAMP 3 · LHOTSE FACE', body: 'A narrow shelf on the 45-degree blue-ice face. Climbers remain clipped to fixed lines; supplemental oxygen is typically introduced for sleeping.', meta: ['TERRAIN: HARD BLUE ICE', 'OXYGEN START: 1.5 L/MIN'] },
  { stage: 'STAGE 05', elevation: '7,920 M / 26,000 FT', title: 'CAMP 4 · SOUTH COL', body: 'The windswept plateau between Everest and Lhotse. Rest, hydrate, and prepare here for the midnight summit bid above the Death Zone threshold.', meta: ['ZONE: DEATH ZONE', 'REST WINDOW: 6–10 HOURS'], urgent: true },
  { stage: 'FINAL STAGE', elevation: '8,848.86 M / 29,031.7 FT', title: 'THE SUMMIT CREST', body: 'Cross the Balcony, South Summit, and Hillary Step to reach the apex of the planet, then descend together under the direction of your guides.', meta: ['SUMMIT PUSH: 12–16 HRS', 'O₂ FLOW: 4.0 L/MIN'], summit: true },
]

const itinerary = [
  ['DAY 01', 'Arrive Kathmandu & Welcome Briefing', '1,400 M / 4,593 FT', 'Arrive at Tribhuvan International Airport. Transfer to the expedition hotel for gear checks, guide orientation, satellite communications, and a welcome dinner.'],
  ['DAY 02', 'Expedition Briefing & Ministry Clearances', '1,400 M / 4,593 FT', 'Meet the Nepal Ministry of Tourism and Sagarmatha National Park liaison team. Complete technical gear vetting, medical-kit checks, and air-transit planning.'],
  ['DAY 03', 'Fly to Lukla & Trek to Phakding', '2,840 M → 2,610 M', 'Take the scenic flight to Tenzing–Hillary Airport, meet the Sherpa support team, and begin the trek along the Dudh Kosi to Phakding.'],
  ['DAY 04', 'Trek to Namche Bazaar', '3,440 M / 11,286 FT', 'Cross high suspension bridges, pass the park gate at Monjo, and climb through pine forest to the Sherpa trading town of Namche Bazaar.'],
  ['DAY 05', 'Namche Rest & Active Acclimatization', '3,440 M → 3,880 M', 'Hike to the Everest View Hotel for a first panorama of Everest, Lhotse, and Ama Dablam. Descend through Khumjung before returning to Namche.'],
  ['DAY 06', 'Trek to Tengboche Monastery', '3,860 M / 12,664 FT', 'Follow ridge trails above the Imja Khola, climb through rhododendron forest, and arrive at Tengboche for an evening monastery visit.'],
  ['DAY 07', 'Trek to Dingboche', '4,410 M / 14,468 FT', 'Continue into true alpine terrain beneath Ama Dablam and arrive at the stone-walled agricultural village of Dingboche.'],
  ['DAY 08', 'Acclimatization Hike · Nangkartshang Peak', '5,080 M / 16,666 FT', 'Climb the ridge above Dingboche for an important acclimatization benchmark and wide views toward Makalu, Island Peak, and Cholatse.'],
  ['DAY 09', 'Trek to Lobuche via Thokla Pass', '4,940 M / 16,207 FT', 'Cross the terminal moraine and visit the memorial chortens at Thokla Pass before continuing to Lobuche.'],
  ['DAY 10', 'Gorak Shep & Kala Patthar', '5,164 M → 5,545 M', 'Follow the Khumbu lateral moraine to Gorak Shep, then climb Kala Patthar for sunset views of Everest’s South Col and Western Cwm.'],
  ['DAY 11', 'Arrive Everest Base Camp', '5,364 M / 17,598 FT', 'Move into private geodesic sleeping domes, meet the base medical team, set up camp systems, and settle in at Himalayan Zen Base Camp.'],
  ['DAYS 12–14', 'Puja Blessing & Khumbu Icefall Drills', '5,364 M – 5,600 M', 'Hold the traditional Puja ceremony, then practice ladder transitions, crevasse crossings, fixed-line movement, and rescue protocols.'],
  ['DAYS 15–18', 'Rotation 1 · Camp 1 & Camp 2', '6,065 M → 6,400 M', 'Transit the Icefall before dawn, overnight at Camp 1, and continue across the Western Cwm to Camp 2 for two nights.'],
  ['DAYS 19–21', 'Touch Camp 3 & Descend to Base Camp', '7,200 M → 5,364 M', 'Climb the Lhotse Face to touch Camp 3 without supplemental oxygen, then descend through the Western Cwm and Icefall for recovery.'],
  ['DAYS 22–26', 'Active Rest & Physiological Review', '5,364 M / 17,598 FT', 'Recover at Base Camp while the resident physician reviews oxygen saturation, hematocrit, and respiratory capacity.'],
  ['DAYS 27–32', 'Rotation 2 · High Camp 3 Sleep', '7,200 M · SLEEP ZONE', 'Return to Camp 2 and sleep overnight at Camp 3, completing a critical adaptation rotation before descending to Base Camp.'],
  ['DAYS 33–38', 'Down-Valley Recovery', '3,750 M – 4,240 M', 'Rest in Deboche or Pheriche, where lower altitude supports recovery from the rotations and a return of energy before the summit phase.'],
  ['DAYS 39–43', 'Return to Base Camp · Weather Watch', '5,364 M / 17,598 FT', 'Re-ascend to Base Camp, review forecasts, and complete final checks on masks, oxygen cylinders, and regulators.'],
  ['DAYS 44–49', 'Summit Push · South Col Route', '5,364 M → 8,848.86 M', 'Move through Camps 2, 3, and 4 as conditions allow, then make the summit bid via the Balcony, South Summit, and Hillary Step.'],
  ['DAYS 50–52', 'Summit Weather Contingency', 'WEATHER BUFFER', 'Three planned buffer days allow the team to wait for a suitable weather window without compromising safety.'],
  ['DAYS 53–54', 'Return to Base Camp & Celebration', '5,364 M / 17,598 FT', 'Descend through the Icefall, meet the base-camp team, complete a medical debrief, and share a celebratory dinner.'],
  ['DAYS 55–56', 'Base Camp Packout & Cleanup', '5,364 M / 17,598 FT', 'Dismantle camp, pack oxygen and equipment, and remove waste in line with Sagarmatha environmental guidelines.'],
  ['DAYS 57–58', 'Helicopter Transfer to Kathmandu', '1,400 M / 4,593 FT', 'Transfer from Base Camp to Kathmandu, check into the expedition hotel, and recover before the closing program.'],
  ['DAY 59', 'Ministry Debrief & Summit Gala', '1,400 M / 4,593 FT', 'Verify summit logs with the Ministry of Tourism and celebrate with the Western and Sherpa guiding team.'],
  ['DAY 60', 'Depart Kathmandu', 'INTERNATIONAL TRANSIT', 'Private airport transfer to Tribhuvan International Airport for onward travel.'],
]

const itineraryIncludedDetails: Record<string, { accommodation: string; food: string }> = {
  'DAY 01': { accommodation: 'Hotel in Kathmandu', food: 'D' },
  'DAY 02': { accommodation: 'Hotel in Kathmandu', food: 'BLD' },
  'DAY 03': { accommodation: 'Teahouse / lodge', food: 'BLD' },
  'DAY 04': { accommodation: 'Teahouse / lodge', food: 'BLD' },
  'DAY 05': { accommodation: 'Teahouse / lodge', food: 'BLD' },
  'DAY 06': { accommodation: 'Teahouse / lodge', food: 'BLD' },
  'DAY 07': { accommodation: 'Teahouse / lodge', food: 'BLD' },
  'DAY 08': { accommodation: 'Teahouse / lodge', food: 'BLD' },
  'DAY 09': { accommodation: 'Teahouse / lodge', food: 'BLD' },
  'DAY 10': { accommodation: 'Teahouse / lodge', food: 'BLD' },
  'DAY 11': { accommodation: 'Expedition base-camp dome', food: 'BLD' },
  'DAYS 12–14': { accommodation: 'Base camp / training camp', food: 'BLD' },
  'DAYS 15–18': { accommodation: 'Camp 1 / Camp 2 tents', food: 'BLD' },
  'DAYS 19–21': { accommodation: 'Camp 3 / Base Camp', food: 'BLD' },
  'DAYS 22–26': { accommodation: 'Expedition base-camp dome', food: 'BLD' },
  'DAYS 27–32': { accommodation: 'Camp 2 / Camp 3 tents', food: 'BLD' },
  'DAYS 33–38': { accommodation: 'Teahouse / lodge', food: 'BLD' },
  'DAYS 39–43': { accommodation: 'Expedition base-camp dome', food: 'BLD' },
  'DAYS 44–49': { accommodation: 'High-altitude camps', food: 'BLD' },
  'DAYS 50–52': { accommodation: 'Expedition base-camp dome', food: 'BLD' },
  'DAYS 53–54': { accommodation: 'Expedition base-camp dome', food: 'BLD' },
  'DAYS 55–56': { accommodation: 'Base-camp packout camp', food: 'BLD' },
  'DAYS 57–58': { accommodation: 'Hotel in Kathmandu', food: 'BLD' },
  'DAY 59': { accommodation: 'Hotel in Kathmandu', food: 'BLD' },
  'DAY 60': { accommodation: 'Departure day', food: 'B' },
}

const safeguards = [
  ['6 CYLINDERS PER CLIMBER', 'Carbon-composite cylinders, TopOut masks, precision regulators, and planned flow rates up to 4.0 L/min for the summit bid.'],
  ['LIVE SATELLITE COMMS', 'Starlink at Base Camp and Camp 2, Garmin inReach tracking for each climber, and VHF radio monitoring around the clock.'],
  ['BASE MEDICAL DOCTOR', 'A resident expedition physician at Base Camp with a Gamow bag and high-altitude medical equipment.'],
  ['SHERPA CONTINGENCY O₂', 'Each 1:1 Sherpa partner carries reserve oxygen, a spare regulator, and a medical pack for their climber.'],
]

const inclusions = [
  ['Nepal government permits', 'Everest climbing permit, Sagarmatha National Park entry, and liaison fees.'],
  ['Khumbu Icefall Doctors fee', 'Contribution to the official rope-fixing team in the Icefall.'],
  ['1:1 Sherpa guide', 'Dedicated certified summiteer guide, including summit bonus and insurance.'],
  ['Boutique Base Camp', 'Private sleeping dome, insulated mattress, heated dining, and espresso bar.'],
  ['Oxygen infrastructure', 'Six 4-liter cylinders, TopOut mask, regulator, and summit reserve.'],
  ['Internal flights & helicopter logistics', 'Lukla flights or scheduled helicopter transfers as set out in the itinerary.'],
  ['Starlink connectivity', 'High-speed internet at Base Camp during the expedition.'],
]

const exclusions = [
  ['International flights', 'Round-trip airfare between your home country and Kathmandu.'],
  ['Personal technical gear', '8,000m down suit, triple boots, crampons, harness, and personal -40°C sleeping bag.'],
  ['Evacuation & medical insurance', 'High-altitude evacuation coverage to 8,848m with repatriation.'],
  ['Nepal entry visa', '90-day multiple-entry tourist visa, available on arrival in Kathmandu.'],
  ['Personal expenses', 'Alcohol, laundry, personal satellite-phone airtime, and discretionary tips.'],
]

function ExpeditionHero() {
  return (
    <>
      <nav className="ev-breadcrumb ev-shell" aria-label="Breadcrumb">
        <div><Link href="/">HOME</Link><span>/</span><Link href="/#featured">EXPEDITIONS</Link><span>/</span><Link href="/#featured">8,000M</Link><span>/</span><strong>MOUNT EVEREST (8,848.86M)</strong></div>
        <div className="ev-breadcrumb-meta"><span className="ev-roster"><i /> SPRING 2027 ROSTER OPEN</span><span>GEO: 27°59′17″N 86°55′31″E</span></div>
      </nav>
      <section className="ev-hero" aria-labelledby="everest-title">
        <Image src="/everest-hero.png" alt="Golden light catches the ridges of Mount Everest" fill priority sizes="100vw" />
        <div className="ev-hero-scrim" />
        <div className="ev-hero-content ev-shell"><span className="ev-hero-tag">8,000M EXPEDITION <i>·</i> NEPAL &amp; KHUMBU HIMAL</span><h1 id="everest-title">MOUNT EVEREST</h1><p className="ev-hero-route">8,848.86 M / 29,031.7 FT · SOUTH COL VIA KHUMBU ICEFALL</p><p className="ev-hero-description">The definitive high-altitude Himalayan journey. Guided under uncompromising safety standards with veteran Everest Sherpa summiteers, boutique Base Camp living, and rigorous Portland-managed technical preparation.</p><div className="ev-hero-actions"><a href="#application-form" className="ev-button ev-button-blue">APPLY FOR EXPEDITION <ArrowRight size={15} /></a><a href="#itinerary" className="ev-button ev-button-outline"><Download size={15} /> EXPEDITION BRIEF</a></div></div>
      </section>
      <section className="ev-metrics" aria-label="Expedition at a glance"><div className="ev-shell ev-metrics-grid">{metrics.map(([label, value, note], index) => <div className="ev-metric" key={label}><span>{label}</span><strong>{value}</strong><small className={index === 4 ? 'ev-blue' : ''}>{note}</small></div>)}</div></section>
      <nav className="ev-quick-nav" aria-label="On this page"><div className="ev-shell ev-quick-nav-inner"><a href="#overview">OVERVIEW</a><a href="#difference">THE ZEN STANDARD</a><a href="#camps">ROUTE &amp; CAMPS</a><a href="#itinerary">60-DAY TIMELINE</a><a href="#oxygen">OXYGEN &amp; SAFETY</a><a href="#inclusions">INCLUSIONS</a><a className="ev-quick-apply" href="#application-form">APPLY NOW</a></div></nav>
    </>
  )
}

function ExpeditionOverview() {
  return <section className="ev-overview ev-section" id="overview"><div className="ev-shell"><div className="ev-overview-grid"><div className="ev-overview-main"><span className="ev-section-index">// 01 ARCHITECTURE OF ASCENT</span><h2>THE HIGHEST SUMMIT ON EARTH.<br />GUIDED WITH UNCOMPROMISING CARE.</h2><div className="ev-blue-rule" /><p className="ev-lede">Climbing Mount Everest via the South Col is not merely a high-altitude endurance trial; it is a tactical alpine campaign requiring seamless meteorological forecasting, precise oxygen infrastructure, and close coordination between Western alpine mentors and Nepali Sherpa masters.</p><p className="ev-body-copy">Himalayan Zen Treks maintains a boutique roster: eight climbers per season, paired 1:1 with certified high-altitude Sherpa summiteers. We coordinate directly from Portland and Kathmandu, so gear vetting, conditioning check-ins, and acclimatization planning begin well before the team reaches the Khumbu Glacier.</p><ExpeditionAccordion id="difference" items={features} /></div><aside className="ev-overview-aside"><div className="ev-protocol"><span className="ev-section-index">EXPEDITION SPECS // SUMMARY</span><h3>EXPEDITION PROTOCOL AT A GLANCE</h3><dl>{[['PRIMARY REGION', 'Khumbu Himal, Nepal'], ['MAX ALTITUDE', '8,848.86 m (29,031.7 ft)'], ['ICEFALL ROTATIONS', '2 phased cycles'], ['OXYGEN FLOW', '2.0–4.0 L/min'], ['COMMUNICATIONS', 'Starlink & VHF'], ['EXPEDITION DOCTOR', 'Resident at EBC (5,364m)']].map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl><div className="ev-prerequisite"><strong>TECHNICAL PREREQUISITE</strong><p>Applicants must present a verified summit log including at least one 7,000m+ Himalayan or South American peak before confirmation.</p></div></div><figure className="ev-overview-photo"><Image src="/summit-climber.png" alt="A climber rests on a snowy Himalayan summit above the clouds" width={800} height={540} /><figcaption><span>FIELD DISPATCH ARCHIVE</span><strong>SUMMIT PUSH · SOUTH SUMMIT TRANSIT</strong></figcaption></figure></aside></div></div></section>
}

function RouteAndCamps() {
  return <section className="ev-camps ev-section" id="camps"><div className="ev-shell"><div className="ev-section-heading"><div><span className="ev-section-index">// 02 TACTICAL TOPOGRAPHY</span><h2>ROUTE &amp; CAMP BREAKDOWN</h2><p>From the bustling moraine of Everest Base Camp to the narrow ridge above the South Col, every altitude tier is a deliberate phase of the expedition.</p></div><span className="ev-route-chip">SOUTH COL / SOUTHEAST RIDGE · NEPAL ROUTE</span></div><ExpeditionAccordion id="camp-breakdown" className="ev-camp-accordion" items={camps.map((camp) => ({ title: camp.title, body: camp.body, label: camp.stage, value: camp.elevation, meta: camp.meta, urgent: 'urgent' in camp && camp.urgent, final: 'summit' in camp && camp.summit }))} /><div className="ev-gallery">{[['/everest-summit.png', 'Summit climber on the roof of the world', 'TOP OF THE WORLD // 8,848M'], ['/everest-ridge.png', 'Roped climbers traverse the Southeast Ridge', 'SOUTHEAST RIDGE TRAVERSE'], ['/everest-camp.png', 'Expedition tents at Everest Base Camp', 'FIELD CAMP // KHUMBU GLACIER']].map(([src, alt, caption]) => <figure className="ev-gallery-item" key={src}><Image src={src} alt={alt} fill sizes="(max-width: 760px) 100vw, 33vw" /><figcaption>{caption}</figcaption></figure>)}</div></div></section>
}

function ExpeditionItinerary() {
  const items = itinerary.map(([day, title, elevation, body]) => ({
    day,
    title,
    elevation,
    body,
    ...itineraryIncludedDetails[day],
  }))

  return <section className="ev-itinerary ev-section" id="itinerary"><div className="ev-shell"><div className="ev-section-heading"><div><span className="ev-section-index">// 03 STRATEGIC CHRONOLOGY</span><h2>60-DAY DETAILED ITINERARY</h2><p>Day-by-day progression from Kathmandu to the summit and return, paced around acclimatization windows and weather buffers.</p></div><span className="ev-route-chip">EXPEDITION PROTOCOL: 60-DAY SEQUENTIAL LOG</span></div><ItineraryAccordion items={items} /></div></section>
}

function SafetySection() {
  return <section className="ev-safety ev-section" id="oxygen"><div className="ev-shell"><div className="ev-safety-heading"><span className="ev-section-index">// 04 CRITICAL INFRASTRUCTURE</span><h2>OXYGEN, SAFETY &amp;<br />LOGISTICAL INTEGRITY</h2><p>At extreme altitude, redundancy matters. Our expedition pairs oxygen infrastructure with medical support, communications, and continuous guide judgment.</p></div><div className="ev-safeguard-grid">{safeguards.map(([title, body], index) => <article className="ev-safeguard" key={title}><span className="ev-safeguard-icon">{index === 0 ? <MapPin size={23} /> : index === 1 ? <ArrowRight size={23} /> : index === 2 ? <ShieldCheck size={23} /> : <Check size={23} />}</span><h3>{title}</h3><p>{body}</p></article>)}</div><div className="ev-safety-stats"><div><strong>100%</strong><span>1:1 SUMMIT GUIDING</span></div><div><strong>6 × 4L</strong><span>OXYGEN / CLIMBER</span></div><div><strong>8 MAX</strong><span>STRICT ROSTER CAP</span></div><div><strong>24 / 7</strong><span>WEATHER WATCH</span></div></div></div></section>
}

function InclusionsSection() {
  return <section className="ev-inclusions ev-section" id="inclusions"><div className="ev-shell"><div className="ev-section-heading ev-inclusions-heading"><div><span className="ev-section-index">// 05 FINANCIAL TRANSPARENCY</span><h2>WHAT IS INCLUDED // NOT INCLUDED</h2><p>Complete clarity. No surprise permits, no hidden summit-bonus charges, and no logistical compromises.</p></div></div><div className="ev-inclusion-grid"><InclusionList title="COMPREHENSIVE INCLUSIONS" status="FULLY COVERED" items={inclusions} included /><InclusionList title="EXCLUSIONS" status="CLIENT RESPONSIBILITY" items={exclusions} /></div></div></section>
}

function InclusionList({ title, status, items, included = false }: { title: string; status: string; items: string[][]; included?: boolean }) {
  return <section className="ev-inclusion-card"><div className="ev-inclusion-title"><h3>{included ? <Check size={20} /> : <X size={20} />}{title}</h3><span className={included ? 'ev-covered' : ''}>{status}</span></div><ul>{items.map(([name, detail]) => <li key={name}><span className={included ? 'ev-inclusion-check' : 'ev-inclusion-cross'}>{included ? <Check size={16} /> : <X size={16} />}</span><span><strong>{name}:</strong> {detail}</span></li>)}</ul></section>
}

function ApplicationSection() {
  return <section className="ev-application ev-section" id="application-form"><div className="ev-shell"><div className="ev-application-panel"><div className="ev-application-intro"><span className="ev-section-index">// 06 CANDIDATE SCREENING</span><h2>APPLY FOR THE<br />SPRING 2027 ROSTER</h2><p>With a limited team of eight climbers and 1:1 Sherpa support, every prospective climber begins with a technical review from our Portland operations desk.</p><div className="ev-snapshot"><h3>EXPEDITION SNAPSHOT</h3>{[['DATES', 'APR 05 – JUN 03, 2027'], ['ROSTER CAP', '8 CLIMBERS ONLY'], ['RESERVED SPOTS', '4 OF 8 CONFIRMED'], ['ALL-INCLUSIVE', '$68,500 USD']].map(([label, value]) => <div key={label}><span>{label}:</span><strong>{value}</strong></div>)}</div><div className="ev-contact-lines"><a href="tel:+15039982034">PORTLAND EXPEDITION DESK: +1-503-998-2034</a><a href="mailto:expeditions@himalayanzen.com">EXPEDITIONS@HIMALAYANZEN.COM</a></div></div><form className="ev-application-form" action="mailto:expeditions@himalayanzen.com" method="post" encType="text/plain"><div className="ev-form-grid"><label>FULL LEGAL NAME *<input name="name" autoComplete="name" placeholder="e.g. Erik Weihenmayer" required /></label><label>EMAIL ADDRESS *<input name="email" type="email" autoComplete="email" placeholder="name@domain.com" required /></label><label>DIRECT PHONE / WHATSAPP *<input name="phone" type="tel" autoComplete="tel" placeholder="+1 (555) 019-2834" required /></label><label>COUNTRY OF CITIZENSHIP *<input name="citizenship" autoComplete="country-name" placeholder="United States, UK, Japan" required /></label></div><label className="ev-resume-field">HIGH-ALTITUDE MOUNTAINEERING RESUME *<textarea name="experience" placeholder="List your previous 6,000m, 7,000m, or 8,000m peaks, routes, seasons, and oxygen experience." rows={4} required /></label><label className="ev-season-field">TARGET SEASON PREFERENCE<select name="season" defaultValue="spring-2027"><option value="spring-2027">Spring 2027 · April 5 – June 3 · 4 places open</option><option value="spring-2028">Spring 2028 · Advance waitlist priority</option></select></label><label className="ev-consent"><input type="checkbox" name="risk-acknowledgement" required /><span>I understand Mount Everest is a high-risk 8,000-meter technical climbing expedition. Submitting this application does not guarantee acceptance before technical review and interview.</span></label><button className="ev-button ev-button-blue ev-submit" type="submit">SUBMIT APPLICATION FOR REVIEW <ArrowRight size={15} /></button><p className="ev-form-note">Your email app will open with the application details addressed to the expedition desk.</p></form></div></div></section>
}

export function EverestPackage() {
  return <><ExpeditionHeader /><main className="ev-page"><ExpeditionHero /><ExpeditionOverview /><RouteAndCamps /><ExpeditionItinerary /><SafetySection /><InclusionsSection /><ApplicationSection /></main><LandingFooter /></>
}
