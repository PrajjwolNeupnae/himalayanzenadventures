'use client'

import { useState, type FormEvent } from 'react'
import { ArrowRight, ShieldCheck } from 'lucide-react'

export function IntakeForm() {
  const [message, setMessage] = useState('')

  function prepareApplication(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const fields = [
      `Full name: ${String(form.get('fullName') ?? '')}`,
      `Email: ${String(form.get('email') ?? '')}`,
      `Phone: ${String(form.get('phone') ?? '')}`,
      `Home city / country: ${String(form.get('city') ?? '')}`,
      `Objective: ${String(form.get('objective') ?? '')}`,
      `Season: ${String(form.get('season') ?? '')}`,
      `Guiding preference: ${String(form.get('ratio') ?? '')}`,
      `Highest altitude: ${String(form.get('altitude') ?? '')}`,
      `Certifications: ${String(form.get('certifications') ?? '')}`,
      `Previous peaks and routes: ${String(form.get('priorPeaks') ?? '')}`,
      `Consultation preference: ${String(form.get('consultation') ?? '')}`,
    ]
    const subject = encodeURIComponent(`Expedition application — ${String(form.get('objective') ?? '')}`)
    const body = encodeURIComponent(fields.join('\n'))
    setMessage('Your email app should open with a prepared application. Review it and send it to reach the expedition team.')
    window.location.href = `mailto:expeditions@himalayanzen.com?subject=${subject}&body=${body}`
  }

  return <form className="intake-form" onSubmit={prepareApplication}>
    <section className="intake-section"><div className="intake-section-title"><div><b>01</b><h2>OBJECTIVE SELECTION</h2></div><span>REQUIRED</span></div><div className="intake-grid"><label className="intake-wide">EXPEDITION / TREK / COURSE<select name="objective" defaultValue="" required><option value="" disabled>Select primary mountain objective…</option><option value="everest-south">Mt. Everest (8,848m) — South Col Expedition</option><option value="manaslu">Mt. Manaslu (8,163m) — Autumn Ascent</option><option value="ama-dablam">Ama Dablam (6,812m) — Southwest Ridge</option><option value="himlung">Himlung Himal (7,126m) — Nar Phu Valley</option><option value="kailash-kora">Mt. Kailash &amp; Western Tibet Kora</option><option value="cascades-glacier">North Cascades — Glacier &amp; Crevasse Rescue Course</option><option value="custom-private">Custom Private Expedition / Bespoke Itinerary</option></select></label><label>TARGET SEASON / WINDOW<select name="season" defaultValue="" required><option value="" disabled>Select departure window…</option><option value="spring-2027">Spring 2027 (April–May)</option><option value="summer-2027">Summer 2027 (Cascades U.S.)</option><option value="autumn-2027">Autumn 2027 (September–November)</option><option value="winter-2027">Winter 2027–2028</option><option value="spring-2028">Spring 2028 (advance interest)</option></select></label><fieldset className="intake-ratio"><legend>GUIDING RATIO</legend><div><label><input type="radio" name="ratio" value="1:1-sherpa" defaultChecked /><span><strong>1:1 SHERPA</strong><small>Dedicated summit partner</small></span></label><label><input type="radio" name="ratio" value="small-team" /><span><strong>SMALL TEAM</strong><small>Maximum eight climbers</small></span></label></div></fieldset></div></section>
    <section className="intake-section"><div className="intake-section-title"><div><b>02</b><h2>CLIMBER PROFILE</h2></div><span>CONFIDENTIAL</span></div><div className="intake-grid"><label>FULL LEGAL NAME *<input name="fullName" autoComplete="name" placeholder="As shown on passport" required /></label><label>EMAIL ADDRESS *<input name="email" type="email" autoComplete="email" placeholder="climber@domain.com" required /></label><label>PHONE / WHATSAPP *<input name="phone" type="tel" autoComplete="tel" placeholder="+1 (503) 000-0000" required /></label><label>HOME CITY / COUNTRY *<input name="city" autoComplete="country-name" placeholder="Portland, OR / USA" required /></label></div></section>
    <section className="intake-section"><div className="intake-section-title"><div><b>03</b><h2>TECHNICAL MOUNTAINEERING RESUME</h2></div><span>VETTING DATA</span></div><div className="intake-grid"><label>HIGHEST ALTITUDE ATTAINED<select name="altitude" defaultValue="" required><option value="" disabled>Select altitude bracket…</option><option value="under-4000">Under 4,000m (13,123 ft)</option><option value="4000-5500">4,000–5,500m</option><option value="5500-6500">5,500–6,500m</option><option value="6500-7500">6,500–7,500m</option><option value="8000-plus">8,000m+</option></select></label><label>TECHNICAL CERTIFICATIONS<input name="certifications" placeholder="AIARE, WFR, AMGA courses" /></label><label className="intake-wide">PRIOR PEAKS &amp; TECHNICAL ROUTES *<textarea name="priorPeaks" placeholder="List recent summits, route grades, and years completed." rows={4} required /></label></div><div className="intake-privacy"><ShieldCheck size={16} /><p>For your privacy, please do not include medical records or sensitive health details here. The expedition team will arrange a private follow-up for medical and dietary review.</p></div></section>
    <section className="intake-section"><div className="intake-section-title"><div><b>04</b><h2>PREFERRED CONSULTATION</h2></div><span>NEXT STEP</span></div><fieldset className="intake-consult-options"><legend className="sr-only">Preferred consultation format</legend><label><input type="radio" name="consultation" value="video-call" defaultChecked /><span><strong>1:1 VIDEO CALL</strong><small>30-minute technical briefing with the Portland Expedition Director.</small></span></label><label><input type="radio" name="consultation" value="written-brief" /><span><strong>WRITTEN BRIEF</strong><small>Receive a route overview, gear list, and permit information by email.</small></span></label></fieldset><label className="intake-terms"><input type="checkbox" name="riskAcknowledgement" required /><span>I understand that high-altitude mountaineering involves inherent risk. An application does not guarantee acceptance or a summit attempt.</span></label><button className="intake-submit" type="submit">PREPARE EXPEDITION APPLICATION <ArrowRight size={15} /></button><p className="intake-submit-note" aria-live="polite">{message || 'Your email app opens a draft; the application is sent only after you review and send it.'}</p></section>
  </form>
}
