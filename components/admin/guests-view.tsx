import { KpiCard, SampleTag } from './admin-ui'
import type { Booking } from '@/lib/admin-demo-data'

type GuestsViewProps = {
  guests: Booking[]
  returningGuestCount: number
  search: string
}

export function GuestsView({ guests, returningGuestCount, search }: GuestsViewProps) {
  const query = search.trim().toLowerCase()
  const visibleGuests = guests.filter(({ guest, email }) => !query || [guest, email].some((value) => value.toLowerCase().includes(query)))

  return (
    <div className="stack">
      <div className="kpi-grid kpi-grid-2">
        <KpiCard
          label="Unique guests"
          caption="From sample reservations"
          value={String(guests.length).padStart(2, '0')}
          detail="Distinct email addresses"
          icon="group"
        />
        <KpiCard
          label="Returning guests"
          caption="Booked more than once"
          value={String(returningGuestCount).padStart(2, '0')}
          detail="Repeat travelers in the sample data"
          icon="trending_up"
        />
      </div>

      <section className="panel" aria-labelledby="guests-title">
        <div className="panel-head">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-bar" aria-hidden="true" />
              Traveler directory
            </p>
            <h2 id="guests-title">Guests</h2>
          </div>
        </div>
        <div className="table-wrap">
          <table className="data-table">
            <caption className="sr-only">Guest directory</caption>
            <thead>
              <tr>
                <th scope="col">Guest</th>
                <th scope="col">Last journey</th>
                <th scope="col">Departure</th>
                <th scope="col">Booked</th>
              </tr>
            </thead>
            <tbody>
              {visibleGuests.length === 0 ? (
                <tr>
                  <td colSpan={4} className="empty-cell">No guests match this search.</td>
                </tr>
              ) : (
                visibleGuests.map((guest) => (
                  <tr key={guest.email}>
                    <td>
                      <span className="guest-name">{guest.guest}</span>
                      <span className="guest-email">{guest.email}</span>
                    </td>
                    <td>{guest.trip}</td>
                    <td>{guest.departure}</td>
                    <td>{guest.bookedAt}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <p className="panel-note">
          <SampleTag /> Guest records are derived from sample reservations.
        </p>
      </section>
    </div>
  )
}
