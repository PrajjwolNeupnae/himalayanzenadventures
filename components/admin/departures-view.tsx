import { useState, type FormEvent } from 'react'
import { CapacityBar, Icon, SampleTag, StatusPill, shortDate } from './admin-ui'
import type { Departure, Trip } from '@/lib/admin-demo-data'

type DeparturesViewProps = {
  departures: Departure[]
  trips: Trip[]
  onCreate: (event: FormEvent<HTMLFormElement>) => void
}

export function DeparturesView({ departures, trips, onCreate }: DeparturesViewProps) {
  const [adding, setAdding] = useState(false)

  function handleCreate(event: FormEvent<HTMLFormElement>) {
    onCreate(event)
    setAdding(false)
  }

  return (
    <div className="stack">
      <section className="panel" aria-labelledby="departures-title">
        <div className="panel-head">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-bar" aria-hidden="true" />
              Operational calendar
            </p>
            <h2 id="departures-title">Departure &amp; rosters</h2>
          </div>
          <button type="button" className="btn btn-primary" aria-expanded={adding} onClick={() => setAdding((current) => !current)}>
            <Icon name={adding ? 'close' : 'add'} />
            {adding ? 'Close form' : 'Add departure'}
          </button>
        </div>

        {adding && (
          <form className="form-panel" onSubmit={handleCreate}>
            <div className="form-grid">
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
                Start date
                <input name="startDate" type="date" required />
              </label>
              <label>
                End date
                <input name="endDate" type="date" required />
              </label>
              <label>
                Guide
                <input name="guide" required placeholder="Guide name" />
              </label>
              <label>
                Capacity
                <input name="capacity" type="number" min="1" required defaultValue={10} />
              </label>
            </div>
            <div className="form-actions">
              <button type="button" className="btn btn-secondary" onClick={() => setAdding(false)}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                <Icon name="add" />
                Save departure
              </button>
            </div>
          </form>
        )}

        <div className="table-wrap">
          <table className="data-table">
            <caption className="sr-only">Scheduled departures</caption>
            <thead>
              <tr>
                <th scope="col">Dates</th>
                <th scope="col">Expedition</th>
                <th scope="col">Guide</th>
                <th scope="col">Places</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {departures.map((departure) => (
                <tr key={departure.id}>
                  <td>
                    <span className="date-cell">{shortDate(departure.startDate)}</span>
                    <span className="pkg-meta">to {shortDate(departure.endDate)}</span>
                  </td>
                  <td>
                    <span className="pkg-name-static">{departure.trip}</span>
                    <span className="pkg-meta">{departure.region} · {departure.id}</span>
                  </td>
                  <td>{departure.guide}</td>
                  <td>
                    <CapacityBar booked={departure.booked} capacity={departure.capacity} />
                  </td>
                  <td>
                    <StatusPill status={departure.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="panel-note">
          <SampleTag /> Dates, capacity, and guide assignments are examples. Nothing is saved between sessions.
        </p>
      </section>
    </div>
  )
}
