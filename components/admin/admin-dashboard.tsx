'use client'

import { useMemo, useState, type FormEvent } from 'react'
import { AdminOverview } from './admin-overview'
import { AdminSidebar } from './admin-sidebar'
import { BookingsView } from './bookings-view'
import { DeparturesView } from './departures-view'
import { GuestsView } from './guests-view'
import { PackageBuilder } from './package-builder'
import { Icon, SampleTag, shortDate } from './admin-ui'
import {
  demoBookings,
  demoDepartures,
  demoTrips,
  type AdminView,
  type Booking,
  type Departure,
  type Trip,
} from '@/lib/admin-demo-data'
import { createPackageDraft, type FieldValue, type PackageDraft } from '@/lib/package-builder'

const pageMeta: Record<AdminView, { crumb: string; title: string; description: string }> = {
  overview: {
    crumb: 'Ops ctrl // Dashboard overview',
    title: 'Operations overview',
    description: 'Season telemetry, roster capacity, and the master list of expeditions and packages.',
  },
  packages: {
    crumb: 'Ops ctrl // Dossiers & packages',
    title: 'Package builder & expedition dossier CMS',
    description: 'A structured 12-section dossier that governs each package’s public content, telemetry specs, and enrollment.',
  },
  departures: {
    crumb: 'Ops ctrl // Departures & rosters',
    title: 'Departure & rosters',
    description: 'Set dates, guide assignments, and the places open on each departure.',
  },
  bookings: {
    crumb: 'Ops ctrl // Bookings',
    title: 'Bookings',
    description: 'Review reservations and payment progress in one place.',
  },
  guests: {
    crumb: 'Ops ctrl // Guests',
    title: 'Guests',
    description: 'A record of every traveler in your care.',
  },
}

const searchPlaceholders: Partial<Record<AdminView, string>> = {
  overview: 'Search expeditions and regions',
  bookings: 'Search bookings, guests, or trips',
  guests: 'Search guests by name or email',
}

export function AdminDashboard() {
  const [view, setView] = useState<AdminView>('overview')
  const [trips, setTrips] = useState(demoTrips)
  const [departures, setDepartures] = useState(demoDepartures)
  const [bookings, setBookings] = useState(demoBookings)
  const [drafts, setDrafts] = useState<Record<string, PackageDraft>>(() =>
    Object.fromEntries(demoTrips.map((trip): [string, PackageDraft] => [trip.id, createPackageDraft(trip)])),
  )
  const [selectedTripId, setSelectedTripId] = useState(demoTrips[0].id)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All statuses')
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  const selectedTrip = trips.find((trip) => trip.id === selectedTripId) ?? trips[0]
  const selectedDraft = drafts[selectedTrip.id] ?? createPackageDraft(selectedTrip)
  const selectedSeatsOpen = departures
    .filter((departure) => departure.trip === selectedTrip.name)
    .reduce((total, departure) => total + departure.capacity - departure.booked, 0)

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

  const meta = pageMeta[view]

  function navigate(next: AdminView) {
    setView(next)
    setSearch('')
    setMobileNavOpen(false)
  }

  function nextTripId() {
    return `TR-${String(trips.length + 1).padStart(3, '0')}`
  }

  function openPackage(tripId: string) {
    setSelectedTripId(tripId)
    navigate('packages')
  }

  function createDraftPackage() {
    const id = nextTripId()
    const trip: Trip = {
      id,
      name: 'Untitled expedition',
      region: '',
      elevation: '',
      season: '',
      duration: '',
      guideRatio: '',
      permitWindow: '',
      price: 0,
      status: 'Draft',
    }
    setTrips((current) => [...current, trip])
    setDrafts((current) => ({ ...current, [id]: createPackageDraft() }))
    setSelectedTripId(id)
    navigate('packages')
  }

  function duplicatePackage(tripId: string) {
    const source = trips.find((trip) => trip.id === tripId)
    if (!source) return
    const id = nextTripId()
    const copy: Trip = { ...source, id, name: `${source.name} (copy)`, status: 'Draft' }
    setTrips((current) => [...current, copy])
    setDrafts((current) => ({
      ...current,
      [id]: { ...(current[tripId] ?? createPackageDraft(source)), packageName: copy.name },
    }))
  }

  function updateDraftField(key: string, value: FieldValue) {
    setDrafts((current) => ({
      ...current,
      [selectedTrip.id]: { ...(current[selectedTrip.id] ?? createPackageDraft(selectedTrip)), [key]: value },
    }))
  }

  function createDeparture(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const values = new FormData(event.currentTarget)
    const trip = String(values.get('trip'))
    const nextDeparture: Departure = {
      id: `DEP-${2700 + departures.length + 1}`,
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
    event.currentTarget.reset()
  }

  function changeBookingStatus(id: string, status: Booking['status']) {
    setBookings((current) => current.map((booking) => (booking.id === id ? { ...booking, status } : booking)))
    setSelectedBooking((current) => (current?.id === id ? { ...current, status } : current))
  }

  function exportBookings() {
    const rows = [
      ['Booking', 'Guest', 'Email', 'Trip', 'Departure', 'Guests', 'Total', 'Paid', 'Status'],
      ...filteredBookings.map((booking) => [
        booking.id,
        booking.guest,
        booking.email,
        booking.trip,
        booking.departure,
        String(booking.guests),
        String(booking.total),
        String(booking.paid),
        booking.status,
      ]),
    ]
    const csv = rows.map((row) => row.map((cell) => `"${cell.replaceAll('"', '""')}"`).join(',')).join('\n')
    const link = document.createElement('a')
    link.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    link.download = 'himalayan-zen-demo-bookings.csv'
    link.click()
    URL.revokeObjectURL(link.href)
  }

  return (
    <div className="admin-app">
      <AdminSidebar view={view} open={mobileNavOpen} bookingCount={bookings.length} onNavigate={navigate} />
      {mobileNavOpen && (
        <button type="button" className="mobile-nav-scrim" aria-label="Close navigation" onClick={() => setMobileNavOpen(false)} />
      )}

      <div className="admin-main">
        <header className="admin-topbar">
          <button
            type="button"
            className="mobile-menu-button"
            aria-label="Open navigation"
            aria-expanded={mobileNavOpen}
            onClick={() => setMobileNavOpen(true)}
          >
            <Icon name="menu" />
          </button>
          {searchPlaceholders[view] ? (
            <label className="admin-search">
              <Icon name="search" />
              <span className="sr-only">Search</span>
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder={searchPlaceholders[view]}
              />
            </label>
          ) : (
            <span className="topbar-spacer" />
          )}
          <div className="topbar-actions">
            <span className="topbar-date">
              {new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date())}
            </span>
            <button type="button" className="btn btn-primary" onClick={createDraftPackage}>
              <Icon name="add" />
              New package
            </button>
          </div>
        </header>

        <div className="admin-content">
          <div className="page-heading">
            <p className="crumb">{meta.crumb}</p>
            <h1>{meta.title}</h1>
            <p className="page-description">{meta.description}</p>
          </div>

          <div className="demo-notice" role="note">
            <Icon name="info" />
            <div>
              <strong>Demo workspace · not connected or protected</strong>
              <p>All records are fictional sample data. Changes only last in this browser session, and this page has no sign-in or access protection.</p>
            </div>
            <SampleTag />
          </div>

          {view === 'overview' && (
            <AdminOverview
              trips={trips}
              departures={departures}
              bookings={bookings}
              search={search}
              onOpenPackage={openPackage}
              onOpenDepartures={() => navigate('departures')}
              onCreatePackage={createDraftPackage}
              onDuplicatePackage={duplicatePackage}
            />
          )}
          {view === 'packages' && (
            <PackageBuilder
              trips={trips}
              selectedTrip={selectedTrip}
              draft={selectedDraft}
              seatsOpen={selectedSeatsOpen}
              onSelectTrip={setSelectedTripId}
              onChangeField={updateDraftField}
            />
          )}
          {view === 'departures' && <DeparturesView departures={departures} trips={trips} onCreate={createDeparture} />}
          {view === 'bookings' && (
            <BookingsView
              bookings={filteredBookings}
              totalCount={bookings.length}
              trips={trips}
              statusFilter={statusFilter}
              selectedBooking={selectedBooking}
              onFilter={setStatusFilter}
              onSelect={setSelectedBooking}
              onStatusChange={changeBookingStatus}
              onExport={exportBookings}
              onCreate={createBooking}
            />
          )}
          {view === 'guests' && <GuestsView guests={guests} returningGuestCount={returningGuestCount} search={search} />}

          <footer className="admin-footer">
            <span>Himalayan Zen · Operations demo</span>
            <span>Sample content only · nothing is saved</span>
          </footer>
        </div>
      </div>
    </div>
  )
}
