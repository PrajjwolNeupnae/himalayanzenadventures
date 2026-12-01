'use client'

import { useMemo, useState, type FormEvent } from 'react'
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  CalendarDays,
  Check,
  ChevronDown,
  CircleAlert,
  Clock3,
  Compass,
  Download,
  Mail,
  MapPin,
  Menu,
  Mountain,
  Plus,
  Search,
  SlidersHorizontal,
  UsersRound,
  X,
} from 'lucide-react'
import {
  demoBookings,
  demoDepartures,
  demoTrips,
  type AdminView,
  type Booking,
  type Departure,
  type Trip,
} from '@/lib/admin-demo-data'

const navItems: { id: AdminView; label: string; icon: typeof BarChart3 }[] = [
  { id: 'overview', label: 'Overview', icon: BarChart3 },
  { id: 'trips', label: 'Trips', icon: Mountain },
  { id: 'departures', label: 'Departures', icon: CalendarDays },
  { id: 'bookings', label: 'Bookings', icon: Compass },
  { id: 'guests', label: 'Guests', icon: UsersRound },
]

const titles: Record<AdminView, { title: string; description: string }> = {
  overview: { title: 'Operations overview', description: 'A clear view of the journeys and people moving with you.' },
  trips: { title: 'Trips', description: 'Shape the routes, seasons, and experiences your team offers.' },
  departures: { title: 'Departures', description: 'Coordinate dates, guide assignments, and available places.' },
  bookings: { title: 'Bookings', description: 'Review reservations and payment progress in one place.' },
  guests: { title: 'Guests', description: 'Keep a thoughtful record of every traveler in your care.' },
}

const money = (value: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value)
const shortDate = (value: string) => new Date(`${value}T00:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })

function StatusBadge({ status }: { status: string }) {
  const tone = status.toLowerCase().replaceAll(' ', '-')
  return <span className={`admin-status admin-status-${tone}`}><i aria-hidden="true" />{status}</span>
}

function SampleTag() {
  return <span className="sample-tag"><i aria-hidden="true" /> SAMPLE</span>
}

function MetricCard({ label, value, detail, icon: Icon, trend }: { label: string; value: string; detail: string; icon: typeof BarChart3; trend?: 'up' | 'down' }) {
  return (
    <article className="metric-card">
      <div className="metric-card-top"><span>{label}</span><span className="metric-icon"><Icon size={16} aria-hidden="true" /></span></div>
      <strong>{value}</strong>
      <div className="metric-detail">{trend === 'up' ? <ArrowUpRight size={14} /> : trend === 'down' ? <ArrowDownRight size={14} /> : null}<span>{detail}</span></div>
    </article>
  )
}

function CapacityBar({ booked, capacity }: { booked: number; capacity: number }) {
  const percentage = Math.min(100, Math.round((booked / capacity) * 100))
  return <div className="capacity-wrap"><div className="capacity-track" role="progressbar" aria-label={`${booked} of ${capacity} places booked`} aria-valuemin={0} aria-valuemax={capacity} aria-valuenow={booked}><span style={{ width: `${percentage}%` }} /></div><span>{booked}/{capacity}</span></div>
}

function EmptyMessage({ title, detail }: { title: string; detail: string }) {
  return <div className="admin-empty"><span className="empty-icon"><Compass size={20} aria-hidden="true" /></span><strong>{title}</strong><p>{detail}</p></div>
}

export function AdminDashboard() {
  const [view, setView] = useState<AdminView>('overview')
  const [trips, setTrips] = useState(demoTrips)
  const [departures, setDepartures] = useState(demoDepartures)
  const [bookings, setBookings] = useState(demoBookings)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All statuses')
  const [addingTrip, setAddingTrip] = useState(false)
  const [addingDeparture, setAddingDeparture] = useState(false)
  const [addingBooking, setAddingBooking] = useState(false)
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  const viewMeta = titles[view]
  const filteredBookings = useMemo(() => bookings.filter((booking) => {
    const query = search.trim().toLowerCase()
    const matchesSearch = !query || [booking.id, booking.guest, booking.email, booking.trip].some((value) => value.toLowerCase().includes(query))
    const matchesStatus = statusFilter === 'All statuses' || booking.status === statusFilter
    return matchesSearch && matchesStatus
  }), [bookings, search, statusFilter])
  const guests = useMemo(() => {
    const byEmail = new Map<string, Booking>()
    bookings.forEach((booking) => {
      if (!byEmail.has(booking.email)) byEmail.set(booking.email, booking)
    })
    return [...byEmail.values()]
  }, [bookings])
  const returningGuestCount = useMemo(() => {
    const bookingCounts = new Map<string, number>()
    bookings.forEach((booking) => bookingCounts.set(booking.email, (bookingCounts.get(booking.email) ?? 0) + 1))
    return [...bookingCounts.values()].filter((count) => count > 1).length
  }, [bookings])
  const guestCount = bookings.reduce((total, booking) => total + booking.guests, 0)
  const paidTotal = bookings.reduce((total, booking) => total + booking.paid, 0)

  function createTrip(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const values = new FormData(event.currentTarget)
    const nextTrip: Trip = {
      id: `TR-${String(trips.length + 1).padStart(3, '0')}`,
      name: String(values.get('name')).trim(),
      region: String(values.get('region')).trim(),
      season: String(values.get('season')).trim(),
      duration: String(values.get('duration')).trim(),
      price: Number(values.get('price')),
      status: 'Draft',
    }
    setTrips((current) => [nextTrip, ...current])
    setAddingTrip(false)
    event.currentTarget.reset()
  }

  function createDeparture(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const values = new FormData(event.currentTarget)
    const trip = String(values.get('trip'))
    const nextDeparture: Departure = {
      id: `DEP-${String(2700 + departures.length + 1)}`,
      trip,
      region: trips.find((item) => item.name === trip)?.region ?? 'Himalaya',
      startDate: String(values.get('startDate')),
      endDate: String(values.get('endDate')),
      guide: String(values.get('guide')).trim(),
      booked: 0,
      capacity: Number(values.get('capacity')),
      status: 'Open',
    }
    setDepartures((current) => [nextDeparture, ...current])
    setAddingDeparture(false)
    event.currentTarget.reset()
  }

  function createBooking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const values = new FormData(event.currentTarget)
    const nextBooking: Booking = {
      id: `HZ-${27036 + bookings.length}`,
      guest: String(values.get('guest')).trim(),
      email: String(values.get('email')).trim().toLowerCase(),
      trip: String(values.get('trip')),
      departure: shortDate(String(values.get('departure'))),
      guests: Number(values.get('guests')),
      total: Number(values.get('total')),
      paid: 0,
      status: 'Pending review',
      bookedAt: new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date()),
    }
    setBookings((current) => [nextBooking, ...current])
    setAddingBooking(false)
    event.currentTarget.reset()
  }

  function changeBookingStatus(id: string, status: Booking['status']) {
    setBookings((current) => current.map((booking) => booking.id === id ? { ...booking, status } : booking))
    setSelectedBooking((current) => current?.id === id ? { ...current, status } : current)
  }

  function exportBookings() {
    const rows = [['Booking', 'Guest', 'Email', 'Trip', 'Departure', 'Guests', 'Total', 'Paid', 'Status'], ...filteredBookings.map((booking) => [booking.id, booking.guest, booking.email, booking.trip, booking.departure, String(booking.guests), String(booking.total), String(booking.paid), booking.status])]
    const csv = rows.map((row) => row.map((cell) => `"${cell.replaceAll('"', '""')}"`).join(',')).join('\n')
    const link = document.createElement('a')
    link.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    link.download = 'himalayan-zen-demo-bookings.csv'
    link.click()
    URL.revokeObjectURL(link.href)
  }

  return (
    <div className="admin-app">
      <aside className={`admin-sidebar ${mobileNavOpen ? 'admin-sidebar-open' : ''}`}>
        <a href="/" className="admin-brand" aria-label="Himalayan Zen home">
          <span className="admin-brand-mark">HZ</span>
          <span><strong>HIMALAYAN ZEN</strong><small>EXPEDITION OPERATIONS</small></span>
        </a>
        <div className="admin-workspace"><span className="workspace-avatar">HZ</span><span><strong>Himalayan Zen</strong><small>Team workspace</small></span><ChevronDown size={15} aria-hidden="true" /></div>
        <nav className="admin-nav" aria-label="Admin navigation">
          <span className="nav-caption">WORKSPACE</span>
          {navItems.map(({ id, label, icon: Icon }) => (
            <button type="button" className={`admin-nav-item ${view === id ? 'admin-nav-active' : ''}`} key={id} onClick={() => { setView(id); setMobileNavOpen(false); setSearch('') }} aria-current={view === id ? 'page' : undefined}>
              <Icon size={17} strokeWidth={1.8} aria-hidden="true" /><span>{label}</span>{id === 'bookings' && <span className="nav-count">{bookings.length}</span>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="guide-card"><span className="guide-card-icon"><Compass size={17} aria-hidden="true" /></span><strong>Good journeys start here.</strong><p>Keep your team, guests, and mountain plans in sync.</p><button type="button" onClick={() => setView('trips')}>Explore trip tools <ArrowRight size={13} /></button></div>
          <a className="sidebar-site-link" href="/"><ArrowUpRight size={14} aria-hidden="true" /> View public website</a>
          <div className="sidebar-profile"><span className="profile-avatar">HZ</span><span><strong>Demo operator</strong><small>Sample workspace</small></span></div>
        </div>
      </aside>
      {mobileNavOpen && <button type="button" aria-label="Close navigation" className="mobile-nav-scrim" onClick={() => setMobileNavOpen(false)} />}

      <main className="admin-main">
        <header className="admin-header">
          <button type="button" className="mobile-menu-button" aria-label="Open navigation" onClick={() => setMobileNavOpen(true)}><Menu size={19} /></button>
          <div className="admin-heading"><div className="admin-breadcrumb"><span>HIMALAYAN ZEN</span><span>/</span><span>OPERATIONS</span></div><h1>{viewMeta.title}</h1><p>{viewMeta.description}</p></div>
          <div className="admin-header-actions"><div className="current-date"><CalendarDays size={16} aria-hidden="true" /><span>{new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date())}</span></div><button type="button" className="admin-primary-button" onClick={() => { setView('trips'); setAddingTrip(true) }}><Plus size={16} aria-hidden="true" /><span>New trip</span></button></div>
        </header>

        <div className="demo-warning" role="alert"><span className="warning-symbol"><CircleAlert size={16} aria-hidden="true" /></span><div><strong>DEMO WORKSPACE — NOT CONNECTED OR PROTECTED</strong><p>All records are fictional sample data. Changes only last in this browser session. This page has no sign-in or access protection.</p></div><SampleTag /></div>

        {view === 'overview' && <Overview bookings={bookings} departures={departures} guestCount={guestCount} paidTotal={paidTotal} onOpenBookings={() => setView('bookings')} onOpenDepartures={() => setView('departures')} onSelectBooking={(booking) => { setSelectedBooking(booking); setView('bookings') }} />}
        {view === 'trips' && <TripsView trips={trips} departures={departures} addingTrip={addingTrip} onAddClick={() => setAddingTrip((current) => !current)} onCreateTrip={createTrip} />}
        {view === 'departures' && <DeparturesView departures={departures} trips={trips} addingDeparture={addingDeparture} onAddClick={() => setAddingDeparture((current) => !current)} onCreateDeparture={createDeparture} />}
        {view === 'bookings' && <BookingsView bookings={filteredBookings} allBookings={bookings} trips={trips} departures={departures} addingBooking={addingBooking} search={search} statusFilter={statusFilter} selectedBooking={selectedBooking} onAddClick={() => setAddingBooking((current) => !current)} onCreateBooking={createBooking} onSearch={setSearch} onFilter={setStatusFilter} onSelect={setSelectedBooking} onStatusChange={changeBookingStatus} onExport={exportBookings} />}
        {view === 'guests' && <GuestsView guests={guests} returningGuestCount={returningGuestCount} search={search} onSearch={setSearch} />}

        <footer className="admin-footer"><span>HIMALAYAN ZEN · OPERATIONS DEMO</span><span>Sample content only <i /> No data is saved</span></footer>
      </main>
    </div>
  )
}

function Overview({ bookings, departures, guestCount, paidTotal, onOpenBookings, onOpenDepartures, onSelectBooking }: { bookings: Booking[]; departures: Departure[]; guestCount: number; paidTotal: number; onOpenBookings: () => void; onOpenDepartures: () => void; onSelectBooking: (booking: Booking) => void }) {
  const upcoming = departures.slice(0, 3)
  const recent = bookings.slice(0, 4)
  return (
    <section className="admin-content" aria-label="Operations overview">
      <div className="metric-grid">
        <MetricCard label="ACTIVE TRIPS" value="04" detail="Across 3 mountain regions" icon={Mountain} trend="up" />
        <MetricCard label="UPCOMING DEPARTURES" value={String(departures.length).padStart(2, '0')} detail="Dates in the sample season" icon={CalendarDays} />
        <MetricCard label="TRAVELERS BOOKED" value={String(guestCount).padStart(2, '0')} detail={`${bookings.length} sample reservations`} icon={UsersRound} trend="up" />
        <MetricCard label="PAYMENTS RECEIVED" value={money(paidTotal)} detail="Sample payment totals" icon={BarChart3} />
      </div>
      <div className="overview-grid">
        <section className="admin-panel departures-panel">
          <div className="panel-heading"><div><span className="panel-eyebrow">ON THE HORIZON</span><h2>Upcoming departures</h2></div><button className="subtle-link" type="button" onClick={onOpenDepartures}>All departures <ArrowRight size={14} /></button></div>
          <div className="upcoming-list">{upcoming.map((departure) => <article className="upcoming-row" key={departure.id}><div className="date-block"><strong>{new Date(`${departure.startDate}T00:00:00Z`).toLocaleDateString('en-US', { day: '2-digit', timeZone: 'UTC' })}</strong><span>{new Date(`${departure.startDate}T00:00:00Z`).toLocaleDateString('en-US', { month: 'short', timeZone: 'UTC' }).toUpperCase()}</span></div><div className="upcoming-main"><strong>{departure.trip}</strong><span><MapPin size={12} />{departure.region} <i /> <Clock3 size={12} />{departure.guide}</span></div><div className="upcoming-capacity"><CapacityBar booked={departure.booked} capacity={departure.capacity} /><StatusBadge status={departure.status} /></div></article>)}</div>
          <p className="panel-footnote"><SampleTag /> Dates, capacity, and guide assignments are examples.</p>
        </section>
        <section className="admin-panel season-panel"><div className="panel-heading"><div><span className="panel-eyebrow">2027 SEASON</span><h2>Places filled</h2></div><span className="season-icon"><Compass size={17} /></span></div><div className="season-summary"><strong>32<span> / 52</span></strong><span>guest places across departures</span></div><div className="season-progress"><span style={{ width: '62%' }} /></div><div className="season-legend"><span><i className="legend-booked" />32 booked</span><span><i className="legend-open" />20 available</span></div><div className="season-note"><span className="season-note-mark"><Check size={13} /></span><span>Manaslu Circuit is filling quickly. <strong>2 places left.</strong></span></div></section>
      </div>
      <section className="admin-panel recent-panel"><div className="panel-heading"><div><span className="panel-eyebrow">GUEST ACTIVITY</span><h2>Recent bookings</h2></div><button className="subtle-link" type="button" onClick={onOpenBookings}>View all bookings <ArrowRight size={14} /></button></div><BookingTable bookings={recent} compact onSelect={onSelectBooking} /></section>
    </section>
  )
}

function TripsView({ trips, departures, addingTrip, onAddClick, onCreateTrip }: { trips: Trip[]; departures: Departure[]; addingTrip: boolean; onAddClick: () => void; onCreateTrip: (event: FormEvent<HTMLFormElement>) => void }) {
  return (
    <section className="admin-content">
      <div className="section-toolbar"><div><strong>{trips.length} journeys</strong><span>·</span><span>Across Nepal, Tibet, and the Pacific Northwest</span></div><button className="admin-secondary-button" type="button" onClick={onAddClick}>{addingTrip ? <X size={15} /> : <Plus size={15} />}{addingTrip ? 'Close form' : 'Create trip'}</button></div>
      {addingTrip && <form className="admin-panel inline-form" onSubmit={onCreateTrip}><div className="form-heading"><div><span className="panel-eyebrow">NEW ITINERARY</span><h2>Create a trip <SampleTag /></h2></div><p>Saved only in this demo session.</p></div><div className="form-grid"><label>Trip name<input name="name" required placeholder="e.g. Everest Base Camp" /></label><label>Region<input name="region" required placeholder="e.g. Khumbu, Nepal" /></label><label>Season<input name="season" required placeholder="e.g. Spring 2027" /></label><label>Duration<input name="duration" required placeholder="e.g. 14 days" /></label><label>Starting price (USD)<input name="price" type="number" min="0" required placeholder="4,500" /></label></div><div className="form-actions"><button className="admin-secondary-button" type="button" onClick={onAddClick}>Cancel</button><button className="admin-primary-button" type="submit"><Plus size={15} /> Add sample trip</button></div></form>}
      <div className="trip-card-grid">{trips.map((trip, index) => <article className="trip-card" key={trip.id}><div className={`trip-card-art trip-art-${index % 4}`}><span className="trip-card-coordinate">{['27°59′ N · 86°55′ E', '28°33′ N · 84°33′ E', '31°04′ N · 81°18′ E', '45°22′ N · 121°42′ W'][index % 4]}</span><span className="trip-card-index">{trip.id}</span><Mountain size={44} strokeWidth={1} aria-hidden="true" /></div><div className="trip-card-content"><div className="trip-card-top"><StatusBadge status={trip.status} /><span>{trip.season}</span></div><h3>{trip.name}</h3><p><MapPin size={13} />{trip.region}</p><div className="trip-card-meta"><span><Clock3 size={13} />{trip.duration}</span><strong>FROM {money(trip.price)} <small>/ PERSON</small></strong></div><div className="trip-card-bottom"><span>{departures.filter((departure) => departure.trip === trip.name).length} sample departures</span><span className="trip-card-arrow" aria-hidden="true"><ArrowRight size={15} /></span></div></div></article>)}</div>
    </section>
  )
}

function DeparturesView({ departures, trips, addingDeparture, onAddClick, onCreateDeparture }: { departures: Departure[]; trips: Trip[]; addingDeparture: boolean; onAddClick: () => void; onCreateDeparture: (event: FormEvent<HTMLFormElement>) => void }) {
  return (
    <section className="admin-content">
      <div className="metric-grid compact-metrics"><MetricCard label="SCHEDULED" value={String(departures.length).padStart(2, '0')} detail="Across all itineraries" icon={CalendarDays} /><MetricCard label="PLACES BOOKED" value={String(departures.reduce((sum, item) => sum + item.booked, 0)).padStart(2, '0')} detail="Out of total capacity" icon={UsersRound} /><MetricCard label="NEAR CAPACITY" value={String(departures.filter((item) => item.status === 'Nearly full' || item.status === 'Waitlist').length).padStart(2, '0')} detail="Review availability" icon={SlidersHorizontal} /></div>
      <div className="section-toolbar"><div><strong>Departure schedule</strong><span>·</span><span>Sample season dates</span></div><button className="admin-secondary-button" type="button" onClick={onAddClick}>{addingDeparture ? <X size={15} /> : <Plus size={15} />}{addingDeparture ? 'Close form' : 'Schedule departure'}</button></div>
      {addingDeparture && <form className="admin-panel inline-form" onSubmit={onCreateDeparture}><div className="form-heading"><div><span className="panel-eyebrow">NEW DEPARTURE</span><h2>Schedule a date <SampleTag /></h2></div><p>Saved only in this demo session.</p></div><div className="form-grid"><label>Trip<select name="trip" required defaultValue="">{trips.map((trip) => <option key={trip.id} value={trip.name}>{trip.name}</option>)}</select></label><label>Lead guide<input name="guide" required placeholder="Guide name" /></label><label>Start date<input name="startDate" type="date" required /></label><label>End date<input name="endDate" type="date" required /></label><label>Guest capacity<input name="capacity" type="number" min="1" max="30" defaultValue="10" required /></label></div><div className="form-actions"><button className="admin-secondary-button" type="button" onClick={onAddClick}>Cancel</button><button className="admin-primary-button" type="submit"><Plus size={15} /> Add sample departure</button></div></form>}
      <div className="admin-panel table-panel"><div className="panel-heading"><div><span className="panel-eyebrow">FIELD SCHEDULE</span><h2>All departures</h2></div><SampleTag /></div><div className="table-scroll"><table className="admin-table departure-table"><thead><tr><th>TRIP &amp; REGION</th><th>DATES</th><th>LEAD GUIDE</th><th>GUESTS</th><th>STATUS</th></tr></thead><tbody>{departures.map((departure) => <tr key={departure.id}><td><div className="table-primary">{departure.trip}</div><div className="table-secondary"><MapPin size={12} />{departure.region} · {departure.id}</div></td><td><div className="table-primary">{shortDate(departure.startDate)}</div><div className="table-secondary">Through {shortDate(departure.endDate)}</div></td><td><div className="guide-name"><span>{departure.guide.split(' ').map((part) => part[0]).join('').slice(0, 2)}</span>{departure.guide}</div></td><td><CapacityBar booked={departure.booked} capacity={departure.capacity} /></td><td><StatusBadge status={departure.status} /></td></tr>)}</tbody></table></div></div>
    </section>
  )
}

function BookingsView({ bookings, allBookings, trips, departures, addingBooking, search, statusFilter, selectedBooking, onAddClick, onCreateBooking, onSearch, onFilter, onSelect, onStatusChange, onExport }: { bookings: Booking[]; allBookings: Booking[]; trips: Trip[]; departures: Departure[]; addingBooking: boolean; search: string; statusFilter: string; selectedBooking: Booking | null; onAddClick: () => void; onCreateBooking: (event: FormEvent<HTMLFormElement>) => void; onSearch: (value: string) => void; onFilter: (value: string) => void; onSelect: (booking: Booking | null) => void; onStatusChange: (id: string, status: Booking['status']) => void; onExport: () => void }) {
  return (
    <section className="admin-content">
      <div className="metric-grid compact-metrics"><MetricCard label="RESERVATIONS" value={String(allBookings.length).padStart(2, '0')} detail="All sample bookings" icon={Compass} /><MetricCard label="CONFIRMED" value={String(allBookings.filter((item) => item.status === 'Confirmed').length).padStart(2, '0')} detail="Ready for the journey" icon={Check} /><MetricCard label="TO FOLLOW UP" value={String(allBookings.filter((item) => item.status === 'Awaiting payment' || item.status === 'Pending review').length).padStart(2, '0')} detail="Payment or review needed" icon={Clock3} /></div>
      {addingBooking && <form className="admin-panel inline-form" onSubmit={onCreateBooking}><div className="form-heading"><div><span className="panel-eyebrow">NEW RESERVATION</span><h2>Add a booking <SampleTag /></h2></div><p>Sample entry only. No guest or payment data is saved.</p></div><div className="form-grid"><label>Guest name<input name="guest" required placeholder="Traveler name" /></label><label>Email<input name="email" type="email" required placeholder="guest@example.com" /></label><label>Trip<select name="trip" required defaultValue={trips[0]?.name ?? ''}>{trips.map((trip) => <option key={trip.id} value={trip.name}>{trip.name}</option>)}</select></label><label>Departure<select name="departure" required defaultValue={departures[0]?.startDate ?? ''}>{departures.map((departure) => <option key={departure.id} value={departure.startDate}>{departure.trip} · {shortDate(departure.startDate)}</option>)}</select></label><label>Travelers<input name="guests" type="number" min="1" max="20" defaultValue="1" required /></label><label>Trip total (USD)<input name="total" type="number" min="0" required placeholder="4,500" /></label></div><div className="form-actions"><button className="admin-secondary-button" type="button" onClick={onAddClick}>Cancel</button><button className="admin-primary-button" type="submit"><Plus size={15} /> Add sample booking</button></div></form>}
      <div className="booking-layout"><div className="admin-panel table-panel"><div className="panel-heading"><div><span className="panel-eyebrow">RESERVATION DESK</span><h2>All bookings</h2></div><div className="booking-heading-actions"><SampleTag /><button type="button" className="admin-secondary-button" onClick={onAddClick}>{addingBooking ? <X size={14} /> : <Plus size={14} />}{addingBooking ? 'Close form' : 'New booking'}</button></div></div><div className="table-toolbar"><label className="admin-search"><Search size={15} aria-hidden="true" /><span className="sr-only">Search bookings</span><input value={search} onChange={(event) => onSearch(event.target.value)} placeholder="Search guest, trip, booking..." /></label><label className="status-filter"><SlidersHorizontal size={14} /><span className="sr-only">Filter by booking status</span><select value={statusFilter} onChange={(event) => onFilter(event.target.value)}><option>All statuses</option><option>Confirmed</option><option>Awaiting payment</option><option>Pending review</option><option>Cancelled</option></select><ChevronDown size={13} /></label><button type="button" className="export-button" onClick={onExport}><Download size={14} /> Export</button></div><BookingTable bookings={bookings} onSelect={onSelect} selectedId={selectedBooking?.id} onStatusChange={onStatusChange} />{bookings.length === 0 && <EmptyMessage title="No matching reservations" detail="Try another guest name or booking status." />}<div className="table-pagination"><span>Showing <strong>{bookings.length}</strong> of <strong>{allBookings.length}</strong> sample bookings</span><div><button type="button" disabled aria-label="Previous page">‹</button><span>1</span><button type="button" disabled aria-label="Next page">›</button></div></div></div>
        {selectedBooking && <BookingDetail booking={selectedBooking} onClose={() => onSelect(null)} />}
      </div>
    </section>
  )
}

function BookingTable({ bookings, compact = false, onSelect, selectedId, onStatusChange }: { bookings: Booking[]; compact?: boolean; onSelect: (booking: Booking) => void; selectedId?: string; onStatusChange?: (id: string, status: Booking['status']) => void }) {
  return <div className="table-scroll"><table className="admin-table"><thead><tr><th>BOOKING</th><th>GUEST</th><th>JOURNEY</th><th>DEPARTURE</th><th>PAYMENT</th><th>STATUS</th></tr></thead><tbody>{bookings.map((booking) => <tr key={booking.id} className={selectedId === booking.id ? 'selected-row' : ''}><td><button type="button" className="booking-id-button" onClick={(event) => { event.stopPropagation(); onSelect(booking) }}>{booking.id}</button><div className="table-secondary">{booking.bookedAt}</div></td><td><div className="guest-cell"><span className="guest-avatar">{booking.guest.split(' ').map((part) => part[0]).join('')}</span><span><strong>{booking.guest}</strong><small>{booking.email}</small></span></div></td><td><div className="table-primary journey-cell">{booking.trip}</div><div className="table-secondary">{booking.guests} {booking.guests === 1 ? 'guest' : 'guests'}</div></td><td><div className="table-primary">{booking.departure}</div></td><td><div className="table-primary">{money(booking.paid)} <span className="payment-total">/ {money(booking.total)}</span></div><div className="table-secondary">{booking.paid >= booking.total ? 'Paid in full' : booking.paid > 0 ? 'Deposit received' : 'No payment'}</div></td><td>{compact ? <StatusBadge status={booking.status} /> : onStatusChange ? <label className="status-select-wrap" onClick={(event) => event.stopPropagation()}><span className="sr-only">Change status for {booking.id}</span><select value={booking.status} onChange={(event) => onStatusChange(booking.id, event.target.value as Booking['status'])}><option>Confirmed</option><option>Awaiting payment</option><option>Pending review</option><option>Cancelled</option></select><ChevronDown size={12} /></label> : <StatusBadge status={booking.status} />}</td></tr>)}</tbody></table></div>
}

function BookingDetail({ booking, onClose }: { booking: Booking; onClose: () => void }) {
  return (
    <aside className="booking-detail" aria-label={`Details for booking ${booking.id}`}>
      <div className="detail-top">
        <div>
          <span className="panel-eyebrow">BOOKING DETAILS</span>
          <h2>{booking.id}</h2>
        </div>
        <button type="button" className="icon-button light-icon-button" aria-label="Close booking details" onClick={onClose}>
          <X size={17} />
        </button>
      </div>
      <StatusBadge status={booking.status} />
      <div className="detail-guest">
        <span className="detail-avatar">{booking.guest.split(' ').map((part) => part[0]).join('')}</span>
        <strong>{booking.guest}</strong>
        <a href={`mailto:${booking.email}`}><Mail size={13} />{booking.email}</a>
      </div>
      <div className="detail-list">
        <div><span>JOURNEY</span><strong>{booking.trip}</strong></div>
        <div><span>DEPARTURE</span><strong>{booking.departure}</strong></div>
        <div><span>TRAVELERS</span><strong>{booking.guests} {booking.guests === 1 ? 'guest' : 'guests'}</strong></div>
        <div><span>BOOKED ON</span><strong>{booking.bookedAt}</strong></div>
      </div>
      <div className="payment-card">
        <span>PAYMENT SUMMARY</span>
        <div><span>Total</span><strong>{money(booking.total)}</strong></div>
        <div><span>Received</span><strong>{money(booking.paid)}</strong></div>
        <div className="payment-balance"><span>Balance</span><strong>{money(booking.total - booking.paid)}</strong></div>
      </div>
      <p className="detail-note"><CircleAlert size={14} /> Sample guest and payment information only. No real booking is connected.</p>
    </aside>
  )
}

function GuestsView({ guests, returningGuestCount, search, onSearch }: { guests: Booking[]; returningGuestCount: number; search: string; onSearch: (value: string) => void }) {
  const filtered = guests.filter((guest) => `${guest.guest} ${guest.email} ${guest.trip}`.toLowerCase().includes(search.trim().toLowerCase()))
  return <section className="admin-content"><div className="metric-grid compact-metrics"><MetricCard label="UNIQUE GUESTS" value={String(guests.length).padStart(2, '0')} detail="From sample reservations" icon={UsersRound} /><MetricCard label="RETURNING GUESTS" value={String(returningGuestCount).padStart(2, '0')} detail={returningGuestCount === 0 ? 'No repeat bookings in sample data' : 'Booked more than once'} icon={ArrowUpRight} /><MetricCard label="UPCOMING TRAVELERS" value={String(guests.reduce((sum, item) => sum + item.guests, 0)).padStart(2, '0')} detail="Across future departures" icon={CalendarDays} /></div><div className="admin-panel table-panel"><div className="panel-heading"><div><span className="panel-eyebrow">GUEST DIRECTORY</span><h2>Travelers</h2></div><SampleTag /></div><div className="table-toolbar"><label className="admin-search"><Search size={15} aria-hidden="true" /><span className="sr-only">Search guests</span><input value={search} onChange={(event) => onSearch(event.target.value)} placeholder="Search by name, email, or trip..." /></label><span className="guest-count-label">{filtered.length} sample guests</span></div><div className="table-scroll"><table className="admin-table guest-table"><thead><tr><th>GUEST</th><th>LAST JOURNEY</th><th>TRAVELERS</th><th>BOOKING</th><th>STATUS</th><th>CONTACT</th></tr></thead><tbody>{filtered.map((guest) => <tr key={guest.email}><td><div className="guest-cell"><span className="guest-avatar">{guest.guest.split(' ').map((part) => part[0]).join('')}</span><span><strong>{guest.guest}</strong><small>{guest.email}</small></span></div></td><td><div className="table-primary journey-cell">{guest.trip}</div><div className="table-secondary">{guest.departure}</div></td><td>{guest.guests}</td><td><span className="booking-id-button">{guest.id}</span></td><td><StatusBadge status={guest.status} /></td><td><a className="contact-link" href={`mailto:${guest.email}`} aria-label={`Email ${guest.guest}`}><Mail size={15} /></a></td></tr>)}</tbody></table></div>{filtered.length === 0 && <EmptyMessage title="No guests found" detail="Try searching for a different name or trip." />}</div></section>
}
