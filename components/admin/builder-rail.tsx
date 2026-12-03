import { Icon } from './admin-ui'
import type { Trip } from '@/lib/admin-demo-data'
import type { FieldValue, PackageDraft } from '@/lib/package-builder'

export type Signoffs = { portland: boolean; kathmandu: boolean }

type Completion = { number: string; title: string; complete: boolean }

type BuilderRailProps = {
  trip: Trip
  draft: PackageDraft
  completions: Completion[]
  seatsOpen: number
  signoffs: Signoffs
  canPublish: boolean
  onSignoff: (key: keyof Signoffs, checked: boolean) => void
  onPublish: () => void
}

const textOf = (value: FieldValue | undefined) => (typeof value === 'string' ? value.trim() : '')

function publishHint(openCount: number, signoffs: Signoffs) {
  if (openCount > 0) return `Complete ${openCount} open ${openCount === 1 ? 'section' : 'sections'} before publishing.`
  if (!signoffs.portland || !signoffs.kathmandu) return 'Both sign-offs are required before publishing.'
  return 'All sections are ready and both sign-offs are recorded.'
}

export function BuilderRail({ trip, draft, completions, seatsOpen, signoffs, canPublish, onSignoff, onPublish }: BuilderRailProps) {
  const readyCount = completions.filter((item) => item.complete).length
  const openCount = completions.length - readyCount

  return (
    <aside className="builder-rail" aria-label="Publishing tools">
      <section className="rail-panel" aria-labelledby="portal-card-title">
        <div className="rail-head">
          <h2 id="portal-card-title">Public portal card</h2>
          <span className="live-tag">Live sync</span>
        </div>
        <article className="portal-card">
          <div className="portal-media">
            <Icon name="landscape" className="portal-icon" />
            <span className="portal-grade">{trip.elevation || 'Elevation pending'}</span>
          </div>
          <div className="portal-body">
            <p className="eyebrow">{textOf(draft.location) || 'Location pending'}</p>
            <h3>{textOf(draft.packageName) || trip.name}</h3>
            <dl className="portal-stats">
              <div>
                <dt>Duration</dt>
                <dd>{textOf(draft.statDuration) || '–'}</dd>
              </div>
              <div>
                <dt>Ratio</dt>
                <dd>{textOf(draft.statRatio) || '–'}</dd>
              </div>
              <div>
                <dt>Tuition</dt>
                <dd>{textOf(draft.statTuition) || '–'}</dd>
              </div>
            </dl>
            <p className="portal-foot">{trip.season ? `${trip.season} · ` : ''}{seatsOpen} seats open</p>
          </div>
        </article>
      </section>

      <section className="rail-panel" aria-labelledby="manifest-title">
        <div className="rail-head">
          <h2 id="manifest-title">Readiness manifest</h2>
          <span className="rail-count">{readyCount} / {completions.length} indexed</span>
        </div>
        <ol className="manifest">
          {completions.map((item) => (
            <li key={item.number}>
              <a href={`#section-${item.number}`}>
                {item.number} // {item.title}
              </a>
              <span className={`manifest-state${item.complete ? ' is-ready' : ''}`}>{item.complete ? 'Ready' : 'Open'}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="rail-panel" aria-labelledby="quick-jump-title">
        <div className="rail-head">
          <h2 id="quick-jump-title">Section quick-jump</h2>
        </div>
        <nav aria-label="Jump to a section" className="quick-jump">
          {completions.map((item) => (
            <a key={item.number} href={`#section-${item.number}`}>
              {item.number}
            </a>
          ))}
        </nav>
      </section>

      <section className="rail-panel" aria-labelledby="signoff-title">
        <div className="rail-head">
          <h2 id="signoff-title">Dual-command authorization</h2>
          <span className="eyebrow">Level 2</span>
        </div>
        <p className="rail-text">Publication needs sign-off from both the Portland headquarters and the Kathmandu outpost.</p>
        <label className="signoff">
          <input type="checkbox" checked={signoffs.portland} onChange={(event) => onSignoff('portland', event.target.checked)} />
          <span>
            <strong>M. Vance</strong>
            <small>Portland HQ · Technical director</small>
          </span>
        </label>
        <label className="signoff">
          <input type="checkbox" checked={signoffs.kathmandu} onChange={(event) => onSignoff('kathmandu', event.target.checked)} />
          <span>
            <strong>T. Norbu</strong>
            <small>Kathmandu outpost · Chief logistics</small>
          </span>
        </label>
        <p className="rail-text">{publishHint(openCount, signoffs)}</p>
        <button type="button" className="btn btn-primary btn-block" disabled={!canPublish} onClick={onPublish}>
          <Icon name="verified" />
          Publish and lock roster
        </button>
      </section>
    </aside>
  )
}
