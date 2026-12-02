import { useId } from 'react'
import { Icon } from './admin-ui'
import type { BuilderField, BuilderSection, FieldValue, PackageDraft } from '@/lib/package-builder'

type BuilderSectionCardProps = {
  section: BuilderSection
  draft: PackageDraft
  complete: boolean
  filled: number
  total: number
  open: boolean
  visible: boolean
  onToggleOpen: () => void
  onToggleVisible: () => void
  onChange: (key: string, value: FieldValue) => void
}

export function BuilderSectionCard({
  section,
  draft,
  complete,
  filled,
  total,
  open,
  visible,
  onToggleOpen,
  onToggleVisible,
  onChange,
}: BuilderSectionCardProps) {
  const bodyId = useId()
  const titleId = useId()

  return (
    <section className={`dossier-section${open ? ' is-open' : ''}`} id={`section-${section.number}`}>
      <div className="dossier-head">
        <h2 className="dossier-title" id={titleId}>
          <button type="button" className="dossier-toggle" aria-expanded={open} aria-controls={bodyId} onClick={onToggleOpen}>
            <span className="dossier-number">{section.number} //</span>
            <span className="dossier-titles">
              <span className="dossier-name">{section.title}</span>
              <span className="dossier-desc">{section.description}</span>
            </span>
            <span className={`dossier-state${complete ? ' is-ready' : ''}`}>
              {complete ? 'Ready' : `${filled}/${total} filled`}
            </span>
            <Icon name="expand_more" className="dossier-chevron" />
          </button>
        </h2>
        <label className="dossier-visible">
          <input type="checkbox" checked={visible} onChange={onToggleVisible} />
          <span>Visible on published page</span>
        </label>
      </div>

      {open && (
        <div className="dossier-body" id={bodyId} role="region" aria-labelledby={titleId}>
          {section.fields.map((field) => (
            <FieldEditor
              key={field.key}
              field={field}
              value={draft[field.key] ?? ''}
              onChange={(value) => onChange(field.key, value)}
            />
          ))}
        </div>
      )}
    </section>
  )
}

function FieldEditor({ field, value, onChange }: { field: BuilderField; value: FieldValue; onChange: (value: FieldValue) => void }) {
  const controlId = useId()
  const requiredMark = field.required ? <span className="required-mark" title="Required">*</span> : null

  if (field.kind === 'list') {
    return (
      <div className="field field-wide">
        <span className="field-label" id={controlId}>
          {field.label}
          {requiredMark}
        </span>
        <ListEditor
          labelId={controlId}
          label={field.label}
          items={Array.isArray(value) ? value : []}
          placeholder={field.placeholder}
          onChange={onChange}
        />
      </div>
    )
  }

  const text = typeof value === 'string' ? value : ''

  if (field.kind === 'textarea') {
    return (
      <div className="field field-wide">
        <div className="field-head">
          <label className="field-label" htmlFor={controlId}>
            {field.label}
            {requiredMark}
          </label>
          {field.maxLength && <span className="field-count">{text.length}/{field.maxLength}</span>}
        </div>
        <textarea
          id={controlId}
          rows={3}
          value={text}
          maxLength={field.maxLength}
          placeholder={field.placeholder}
          onChange={(event) => onChange(event.target.value)}
        />
      </div>
    )
  }

  return (
    <div className="field">
      <div className="field-head">
        <label className="field-label" htmlFor={controlId}>
          {field.label}
          {requiredMark}
        </label>
      </div>
      <input id={controlId} type="text" value={text} placeholder={field.placeholder} onChange={(event) => onChange(event.target.value)} />
    </div>
  )
}

function ListEditor({
  labelId,
  label,
  items,
  placeholder,
  onChange,
}: {
  labelId: string
  label: string
  items: string[]
  placeholder?: string
  onChange: (items: FieldValue) => void
}) {
  return (
    <div className="list-editor" role="group" aria-labelledby={labelId}>
      <ol className="list-items">
        {items.map((item, index) => (
          <li className="list-item" key={index}>
            <span className="list-index">{String(index + 1).padStart(2, '0')}</span>
            <input
              type="text"
              aria-label={`${label} ${index + 1}`}
              value={item}
              placeholder={placeholder}
              onChange={(event) => onChange(items.map((current, i) => (i === index ? event.target.value : current)))}
            />
            <button
              type="button"
              className="icon-btn"
              aria-label={`Remove ${label} ${index + 1}`}
              onClick={() => onChange(items.filter((_, i) => i !== index))}
            >
              <Icon name="close" />
            </button>
          </li>
        ))}
      </ol>
      <button type="button" className="btn btn-ghost btn-small" onClick={() => onChange([...items, ''])}>
        <Icon name="add" />
        Add item
      </button>
    </div>
  )
}
