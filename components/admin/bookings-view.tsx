import { useState, type FormEvent } from 'react'
import { Icon, SampleTag, StatusPill, money } from './admin-ui'
import type { Booking, Trip } from '@/lib/admin-demo-data'

const bookingStatuses: Booking['status'][] = ['Confirmed', 'Awaiting payment', 'Pending review', 'Cancelled']

type BookingsViewProps = {
  bookings: Booking[]
  totalCount: number
  trips: Trip[]
  statusFilter: string
  selectedBooking: Booking | null
  onFilter: (value: string) => void
  onSelect: (booking: Booking) => void
  onStatusChange: (id: string, status: Booking['status']) => void
  onExport: () => void
  onCreate: (event: FormEvent<HTMLFormElement>) => void
}

export function BookingsView({
  bookings,
  totalCount,
  trips,
  statusFilter,
  selectedBooking,
  onFilter,
  onSelect,
  onStatusChange,
  onExport,
  onCreate,
}: BookingsViewProps) {
  const [adding, setAdding] = useState(false)

  function handleCreate(event: FormEvent<HTMLFormElement>) {
    onCreate(event)
    setAdding(false)
  }

  return (
    <div className="bookings-layout">
      <section className="panel" aria-labelledby="bookings-title">
        <div className="panel-head">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-bar" aria-hidden="true" />
              Guest activity
            </p>
            <h2 id="bookings-title">Reservations</h2>
          </div>
          <div className="panel-actions">
            <select className="filter-select" aria-label="Filter by status" value={statusFilter} onChange={(event) => onFilter(event.target.value)}>
              <option>All statuses</option>
              {bookingStatuses.map((status) => (
                <option key={status}>{status}</option>
              ))}
            </select>
            <button type="button" className="btn btn-secondary" onClick={onExport}>
              <Icon name="download" />
              Export CSV
            </button>
            <button type="button" className="btn btn-primary" aria-expanded={adding} onClick={() => setAdding((current) => !current)}>
              <Icon name={adding ? 'close' : 'add'} />
              {adding ? 'Close' : 'Add booking'}
            </button>
          </div>
        </div>

        {adding && (
          <form className="form-panel" onSubmit={handleCreate}>
            <div className="form-grid">
              <label>
                Guest name
                <input name="guest" required placeholder="Traveler name" />
              </label>
              <label>
                Email
                <input name="email" type="email" required placeholder="guest@example.com" />
              </label>
              <label>
                Trip
                <select name="trip" required defaultValue={trips[0]?.name}>
                  {trips.map((trip) => (
                    <option key={trip.id} value={trip.name}>
                      {trip.name}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Departure date
                <input name="departure" type="date" required />
              </label>
              <label>
                Travelers
                <input name="guests" type="number" min="1" required defaultValue={1} />
              </label>
              <label>
                Total (USD)
                <input name="total" type="number" min="0" required placeholder="4290" />
              </label>
            </div>
            <div className="form-actions">
              <button type="button" className="btn btn-secondary" onClick={() => setAdding(false)}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                <Icon name="add" />
                Save booking
              </button>
            </div>
          </form>
        )}

        <div className="table-wrap">
          <table className="data-table">
            <caption className="sr-only">Reservations</caption>
            <thead>
              <tr>
                <th scope="col">Booking</th>
                <th scope="col">Guest</th>
                <th scope="col">Journey</th>
                <th scope="col">Departure</th>
                <th scope="col">Payment</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {bookings.length === 0 ? (
                <tr>
                  <td colSpan={6} className="empty-cell">No reservations match these filters.</td>
                </tr>
              ) : (
                bookings.map((booking) => {
                  const isSelected = selectedBooking?.id === booking.id
                  return (
                    <tr key={booking.id} className={isSelected ? 'is-selected' : undefined}>
                      <td>
                        <button type="button" className="booking-id" aria-pressed={isSelected} onClick={() => onSelect(booking)}>
                          {booking.id}
                        </button>
                        <span className="pkg-meta">{booking.bookedAt}</span>
                      </td>
                      <td>
                        <span className="guest-name">{booking.guest}</span>
                        <span className="guest-email">{booking.email}</span>
                      </td>
                      <td>
                        {booking.trip}
                        <span className="pkg-meta">
                          {booking.guests} traveler{booking.guests === 1 ? '' : 's'}
                        </span>
                      </td>
                      <td>{booking.departure}</td>
                      <td>
                        <span className="price-small">{money(booking.paid)}</span>
                        <span className="pkg-meta">of {money(booking.total)}</span>
                      </td>
                      <td>
                        <StatusPill status={booking.status} />
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
        <p className="panel-note">
          <SampleTag /> Showing {bookings.length} of {totalCount} sample reservations.
        </p>
      </section>

      <aside className="panel detail-panel" aria-labelledby="detail-title">
        <p className="eyebrow">Reservation</p>
        {selectedBooking ? (
          <>
            <h2 id="detail-title" className="detail-title">{selectedBooking.id}</h2>
            <dl className="detail-list">
              <div>
                <dt>Guest</dt>
                <dd>{selectedBooking.guest}</dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>{selectedBooking.email}</dd>
              </div>
              <div>
                <dt>Journey</dt>
                <dd>{selectedBooking.trip}</dd>
              </div>
              <div>
                <dt>Departure</dt>
                <dd>{selectedBooking.departure}</dd>
              </div>
              <div>
                <dt>Travelers</dt>
                <dd>{selectedBooking.guests}</dd>
              </div>
              <div>
                <dt>Paid</dt>
                <dd>{money(selectedBooking.paid)}</dd>
              </div>
              <div>
                <dt>Balance</dt>
                <dd>{money(Math.max(0, selectedBooking.total - selectedBooking.paid))}</dd>
              </div>
            </dl>
            <p className="eyebrow detail-status-label">Status</p>
            <div className="status-choices" role="group" aria-label="Booking status">
              {bookingStatuses.map((status) => (
                <button key={status} type="button" aria-pressed={selectedBooking.status === status} onClick={() => onStatusChange(selectedBooking.id, status)}>
                  {status}
                </button>
              ))}
            </div>
          </>
        ) : (
          <p className="empty-detail">Select a booking to review its payment and status.</p>
        )}
      </aside>
    </div>
  )
}
