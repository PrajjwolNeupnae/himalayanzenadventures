import { useState } from 'react'
import { Icon, KpiCard, SampleTag, StatusPill, money } from './admin-ui'
import type { Booking, Departure, Trip } from '@/lib/admin-demo-data'

type StatusFilter = 'all' | 'live' | 'draft'

const filters: { id: StatusFilter; label: string }[] = [
  { id: 'all', label: 'All packages' },
  { id: 'live', label: 'Live' },
  { id: 'draft', label: 'Drafts' },
]

type AdminOverviewProps = {
  trips: Trip[]
  departures: Departure[]
  bookings: Booking[]
  search: string
  onOpenPackage: (tripId: string) => void
  onOpenDepartures: () => void
  onCreatePackage: () => void
  onDuplicatePackage: (tripId: string) => void
}

export function AdminOverview({
  trips,
  departures,
  bookings,
  search,
  onOpenPackage,
  onOpenDepartures,
  onCreatePackage,
  onDuplicatePackage,
}: AdminOverviewProps) {
  const [filter, setFilter] = useState<StatusFilter>('all')
  const query = search.trim().toLowerCase()

  const rows = trips.map((trip) => {
    const tripDepartures = departures.filter((departure) => departure.trip === trip.name)
    return {
      trip,
      booked: tripDepartures.reduce((total, departure) => total + departure.booked, 0),
      capacity: tripDepartures.reduce((total, departure) => total + departure.capacity, 0),
    }
  })

  const liveCount = trips.filter((trip) => trip.status === 'Active').length
  const draftCount = trips.length - liveCount
  const counts: Record<StatusFilter, number> = { all: trips.length, live: liveCount, draft: draftCount }

  const visibleRows = rows.filter(({ trip }) => {
    const matchesStatus = filter === 'all' || (filter === 'live' ? trip.status === 'Active' : trip.status === 'Draft')
    const matchesQuery = !query || [trip.name, trip.region].some((value) => value.toLowerCase().includes(query))
    return matchesStatus && matchesQuery
  })

  const totalBooked = departures.reduce((total, departure) => total + departure.booked, 0)
  const totalCapacity = departures.reduce((total, departure) => total + departure.capacity, 0)
  const fillPercent = totalCapacity > 0 ? Math.round((totalBooked / totalCapacity) * 100) : 0
  const pendingVetting = bookings.filter((booking) => booking.status === 'Pending review').length
  const awaitingPayment = bookings.filter((booking) => booking.status === 'Awaiting payment').length
  const committed = bookings.reduce((total, booking) => total + booking.paid, 0)

  return (
    <div className="stack">
      <section className="ops-strip" aria-label="Operations status">
        <div className="ops-group">
          <span className="status-dot" aria-hidden="true" />
          <span className="ops-label">Demo ops center</span>
          <span className="ops-muted">No live feeds connected</span>
        </div>
        <div className="ops-group">
          <Icon name="domain" />
          <span className="ops-label">Portland HQ (PDX)</span>
          <span className="ops-muted">45.5152° N, 122.6784° W</span>
        </div>
        <div className="ops-group">
          <Icon name="location_on" />
          <span className="ops-label">Kathmandu outpost (KTM)</span>
          <span className="ops-muted">27.7172° N, 85.3240° E</span>
        </div>
      </section>

      <div className="kpi-grid">
        <KpiCard
          label="Active expeditions"
          caption="Deployed and in training"
          value={String(liveCount).padStart(2, '0')}
          detail={`${draftCount} in draft`}
          icon="terrain"
        />
        <KpiCard
          label="Roster capacity"
          caption="Across departures"
          value={String(totalBooked)}
          unit={`/ ${totalCapacity}`}
          detail={`${fillPercent}% filled · ${totalCapacity - totalBooked} places open`}
          icon="groups"
        />
        <KpiCard
          label="Climber vetting"
          caption="High-altitude dossiers"
          value={String(pendingVetting).padStart(2, '0')}
          unit="pending"
          detail={`${awaitingPayment} awaiting payment`}
          icon="clinical_notes"
          accent
        />
        <KpiCard
          label="Gross season committed"
          caption="Deposits received"
          value={money(committed)}
          detail="Sample payments only"
          icon="account_balance"
        />
      </div>

      <section className="panel master-panel" aria-labelledby="master-title">
        <div className="panel-head">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-bar" aria-hidden="true" />
              Operational directory
            </p>
            <h2 id="master-title">Expeditions &amp; packages master manager</h2>
          </div>
          <div className="panel-actions">
            <div className="segmented" role="group" aria-label="Filter packages by status">
              {filters.map((item) => (
                <button key={item.id} type="button" aria-pressed={filter === item.id} onClick={() => setFilter(item.id)}>
                  {item.label} ({counts[item.id]})
                </button>
              ))}
            </div>
            <button type="button" className="btn btn-accent" onClick={onCreatePackage}>
              <Icon name="add_circle" />
              Create expedition package
            </button>
          </div>
        </div>

        <div className="table-wrap">
          <table className="data-table">
            <caption className="sr-only">Expeditions and packages</caption>
            <thead>
              <tr>
                <th scope="col">Objective &amp; elevation</th>
                <th scope="col">Region &amp; massif</th>
                <th scope="col">Tier base price</th>
                <th scope="col">Guide ratio</th>
                <th scope="col">Permit window</th>
                <th scope="col">Status</th>
                <th scope="col">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {visibleRows.length === 0 ? (
                <tr>
                  <td colSpan={7} className="empty-cell">No packages match this filter.</td>
                </tr>
              ) : (
                visibleRows.map(({ trip, booked, capacity }) => (
                  <tr key={trip.id}>
                    <td>
                      <div className="pkg-cell">
                        <span className="pkg-thumb" aria-hidden="true">
                          <Icon name="landscape" />
                        </span>
                        <div>
                          <button type="button" className="pkg-name" onClick={() => onOpenPackage(trip.id)}>
                            {trip.name}
                          </button>
                          <span className="pkg-meta">{trip.elevation} // {trip.id}</span>
                        </div>
                      </div>
                    </td>
                    <td className="upper">{trip.region}</td>
                    <td>
                      <span className="price">{money(trip.price)}</span>
                      <span className="pkg-meta">USD / climber</span>
                    </td>
                    <td>
                      <span className="tag-dark">{trip.guideRatio}</span>
                    </td>
                    <td className="pkg-meta">{trip.permitWindow}</td>
                    <td>
                      {trip.status === 'Active' ? (
                        <StatusPill status="Active" label={`Live · ${booked}/${capacity} filled`} />
                      ) : (
                        <StatusPill status="Draft" />
                      )}
                    </td>
                    <td>
                      <div className="row-actions">
                        <button type="button" className="icon-btn" aria-label={`Edit ${trip.name}`} title="Edit blueprint" onClick={() => onOpenPackage(trip.id)}>
                          <Icon name="edit" />
                        </button>
                        <button type="button" className="icon-btn" aria-label={`Manage departures for ${trip.name}`} title="Manage departures" onClick={onOpenDepartures}>
                          <Icon name="calendar_month" />
                        </button>
                        <button type="button" className="icon-btn" aria-label={`Duplicate ${trip.name}`} title="Duplicate package" onClick={() => onDuplicatePackage(trip.id)}>
                          <Icon name="content_copy" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <p className="panel-note">
          <SampleTag /> Figures come from the sample departures and bookings.
        </p>
      </section>
    </div>
  )
}
