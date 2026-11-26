'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const sessions = [
  { id: 'rainier-june-2027', date: 'JUNE 12–14, 2027', details: 'SATURDAY – MONDAY · NISQUALLY SECTOR', status: '2 SPOTS LEFT' },
  { id: 'rainier-july-2027-sold', date: 'JULY 07–09, 2027', details: 'PEAK GLACIER RUN · COWLITZ SECTOR', status: 'SOLD OUT', disabled: true },
  { id: 'rainier-july-2027', date: 'JULY 24–26, 2027', details: 'SATURDAY – MONDAY · LIVE ICEFALL DRILLS', status: '4 SPOTS LEFT' },
  { id: 'rainier-august-2027', date: 'AUGUST 14–16, 2027', details: 'LATE-SEASON CREVASSE LAB', status: 'OPEN' },
]

export function CourseRegistration() {
  const [selectedSession, setSelectedSession] = useState('rainier-june-2027')

  return <aside className="course-registration" id="register"><div className="course-register-heading"><span>UPCOMING ROSTER</span><strong>2027</strong></div><h2>COURSE REGISTRATION &amp; DATES</h2><fieldset><legend className="sr-only">Choose a course session</legend>{sessions.map((session) => <label key={session.id} className={`course-session${session.disabled ? ' is-sold' : ''}`}><input type="radio" name="course-session" value={session.id} checked={selectedSession === session.id} disabled={session.disabled} onChange={() => setSelectedSession(session.id)} /><span className="course-session-copy"><strong>{session.date}</strong><small>{session.details}</small></span><span className="course-session-status">{session.status}</span></label>)}</fieldset><div className="course-price-line"><div><span>TOTAL COURSE TUITION</span><strong>$1,450 <small>USD</small></strong></div><div><span>DEPOSIT</span><strong>$450</strong><small>BALANCE DUE 30 DAYS PRIOR</small></div></div><Link className="course-register-button" href={`/checkout?product=rainier&session=${selectedSession}`}>REQUEST YOUR ROPE POSITION <ArrowRight size={15} /></Link><p className="course-register-note">The selected session carries into Stripe checkout. Availability is confirmed by operations.</p></aside>
}
