import { useState } from 'react'
import { Icon } from './admin-ui'
import { BuilderRail, type Signoffs } from './builder-rail'
import { BuilderSectionCard } from './builder-section-card'
import { builderSections, sectionCompletion, type FieldValue, type PackageDraft } from '@/lib/package-builder'
import type { Trip } from '@/lib/admin-demo-data'

type PackageBuilderProps = {
  trips: Trip[]
  selectedTrip: Trip
  draft: PackageDraft
  seatsOpen: number
  onSelectTrip: (tripId: string) => void
  onChangeField: (key: string, value: FieldValue) => void
}

const initialSignoffs: Signoffs = { portland: false, kathmandu: false }

export function PackageBuilder({ trips, selectedTrip, draft, seatsOpen, onSelectTrip, onChangeField }: PackageBuilderProps) {
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({ '01': true })
  const [hiddenSections, setHiddenSections] = useState<Record<string, boolean>>({})
  const [railVisible, setRailVisible] = useState(true)
  const [signoffs, setSignoffs] = useState<Signoffs>(initialSignoffs)
  const [notice, setNotice] = useState('')

  const completions = builderSections.map((section) => ({ section, ...sectionCompletion(section, draft) }))
  const manifest = completions.map(({ section, complete }) => ({ number: section.number, title: section.title, complete }))
  const readyCount = manifest.filter((item) => item.complete).length
  const canPublish = readyCount === builderSections.length && signoffs.portland && signoffs.kathmandu

  function setAllOpen(open: boolean) {
    setOpenSections(Object.fromEntries(builderSections.map((section): [string, boolean] => [section.number, open])))
  }

  function toggleSection(number: string) {
    setOpenSections((current) => ({ ...current, [number]: !current[number] }))
  }

  function toggleVisible(number: string) {
    setHiddenSections((current) => ({ ...current, [number]: !current[number] }))
  }

  function updateSignoff(key: keyof Signoffs, checked: boolean) {
    setSignoffs((current) => ({ ...current, [key]: checked }))
  }

  return (
    <div className="builder">
      <div className="builder-toolbar">
        <div className="package-picker">
          <label className="eyebrow" htmlFor="package-select">Editing package</label>
          <div className="package-picker-row">
            <select id="package-select" value={selectedTrip.id} onChange={(event) => onSelectTrip(event.target.value)}>
              {trips.map((trip) => (
                <option key={trip.id} value={trip.id}>
                  {trip.id} // {trip.name}
                </option>
              ))}
            </select>
            <span className={`status-pill ${selectedTrip.status === 'Active' ? 'status-dark' : 'status-muted'}`}>
              {selectedTrip.status === 'Active' ? 'Live package' : 'Draft package'}
            </span>
          </div>
        </div>
        <div className="builder-actions">
          <button type="button" className="btn btn-secondary btn-small" onClick={() => setAllOpen(true)}>
            <Icon name="unfold_more" />
            Expand all
          </button>
          <button type="button" className="btn btn-secondary btn-small" onClick={() => setAllOpen(false)}>
            <Icon name="unfold_less" />
            Collapse all
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-small"
            onClick={() => setNotice('Draft kept in this browser session only.')}
          >
            <Icon name="bookmark" />
            Save draft
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-small"
            aria-pressed={railVisible}
            onClick={() => setRailVisible((current) => !current)}
          >
            <Icon name="preview" />
            Live preview
          </button>
        </div>
      </div>

      {notice && (
        <p className="builder-notice" role="status">
          <Icon name="info" />
          {notice}
        </p>
      )}

      <div className={`builder-grid${railVisible ? '' : ' is-rail-hidden'}`}>
        <div className="builder-sections">
          {completions.map(({ section, complete, filled, total }) => (
            <BuilderSectionCard
              key={section.number}
              section={section}
              draft={draft}
              complete={complete}
              filled={filled}
              total={total}
              open={Boolean(openSections[section.number])}
              visible={!hiddenSections[section.number]}
              onToggleOpen={() => toggleSection(section.number)}
              onToggleVisible={() => toggleVisible(section.number)}
              onChange={onChangeField}
            />
          ))}
        </div>

        {railVisible && (
          <BuilderRail
            trip={selectedTrip}
            draft={draft}
            completions={manifest}
            seatsOpen={seatsOpen}
            signoffs={signoffs}
            canPublish={canPublish}
            onSignoff={updateSignoff}
            onPublish={() => setNotice('Demo only: nothing was sent to the public site.')}
          />
        )}
      </div>
    </div>
  )
}
