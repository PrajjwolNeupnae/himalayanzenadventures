'use client'

import { useState } from 'react'

type AccordionItem = {
  title: string
  body: string
  label?: string
  value?: string
  meta?: string[]
  urgent?: boolean
  final?: boolean
}

type ExpeditionAccordionProps = {
  id: string
  items: AccordionItem[]
  className?: string
  initialOpenIndex?: number | null
}

export function ExpeditionAccordion({
  id,
  items,
  className = '',
  initialOpenIndex = 0,
}: ExpeditionAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(initialOpenIndex)

  return (
    <div className={`ev-feature-accordion ${className}`.trim()} id={id}>
      {items.map((item, index) => {
        const itemId = `${id}-item-${index + 1}`
        const isOpen = openIndex === index

        return (
          <div className={`ev-feature-accordion-item${item.final ? ' is-final' : ''}`} key={item.title}>
            <h3 className="ev-feature-accordion-header">
              <button
                type="button"
                className="ev-feature-accordion-button"
                id={`${itemId}-heading`}
                aria-expanded={isOpen}
                aria-controls={`${itemId}-panel`}
                onClick={() => setOpenIndex(isOpen ? null : index)}
              >
                {item.label && (
                  <span className={`ev-feature-accordion-label${item.urgent ? ' is-urgent' : ''}${item.final ? ' is-final' : ''}`}>
                    {item.label}
                  </span>
                )}
                <span className="ev-feature-accordion-title">{item.title}</span>
                {item.value && <span className="ev-feature-accordion-value">{item.value}</span>}
                <span className="ev-feature-accordion-indicator" aria-hidden="true">{isOpen ? '−' : '+'}</span>
              </button>
            </h3>
            <div
              className="ev-feature-accordion-collapse"
              id={`${itemId}-panel`}
              role="region"
              aria-labelledby={`${itemId}-heading`}
              hidden={!isOpen}
            >
              <div className="ev-feature-accordion-body">
                <p>{item.body}</p>
                {item.meta && (
                  <div className="ev-feature-accordion-meta">
                    {item.meta.map((detail) => <span key={detail}>{detail}</span>)}
                  </div>
                )}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
