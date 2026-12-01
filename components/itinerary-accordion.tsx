'use client'

import { useState } from 'react'

type ItineraryItem = {
  day: string
  title: string
  elevation: string
  body: string
  accommodation?: string
  food?: string
}

type ItineraryAccordionProps = {
  items: ItineraryItem[]
}

export function ItineraryAccordion({ items }: ItineraryAccordionProps) {
  const [openItems, setOpenItems] = useState<Set<number>>(() => new Set([0]))

  function toggleItem(index: number) {
    setOpenItems((current) => {
      const next = new Set(current)
      if (next.has(index)) next.delete(index)
      else next.add(index)
      return next
    })
  }

  return (
    <div className="ev-itinerary-accordion">
      <div className="ev-itinerary-toolbar">
        <p className="ev-itinerary-key"><strong>MEAL KEY</strong> · B Breakfast · L Lunch · D Dinner</p>
        <div className="ev-itinerary-navigation" role="group" aria-label="Itinerary display controls">
          <button type="button" onClick={() => setOpenItems(new Set(items.map((_, index) => index)))}>
            Expand all
          </button>
          <button type="button" onClick={() => setOpenItems(new Set())}>
            Collapse all
          </button>
        </div>
      </div>
      <div className="ev-itinerary-list">
        {items.map((item, index) => {
          const panelId = `itinerary-panel-${index + 1}`
          const headingId = `itinerary-heading-${index + 1}`
          const isOpen = openItems.has(index)

          return (
            <article className={`ev-day${isOpen ? ' is-open' : ''}`} key={item.day}>
              <h3 className="ev-day-heading">
                <button
                  type="button"
                  className="ev-day-toggle"
                  id={headingId}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(index)}
                >
                  <span className="ev-day-heading-main">
                    <span className={index === 10 ? 'ev-day-number ev-day-current' : 'ev-day-number'}>{item.day}</span>
                    <span className="ev-day-title">{item.title}</span>
                  </span>
                  <span className="ev-day-toggle-end">
                    <strong>{item.elevation}</strong>
                    <span className="ev-day-indicator" aria-hidden="true">{isOpen ? '−' : '+'}</span>
                  </span>
                </button>
              </h3>
              <div
                className="ev-day-collapse"
                id={panelId}
                role="region"
                aria-labelledby={headingId}
                hidden={!isOpen}
              >
                <div className="ev-day-body">
                  <p>{item.body}</p>
                  {(item.accommodation || item.food) && (
                    <div className="ev-day-included">
                      <span className="ev-day-included-label">Included details</span>
                      <dl>
                        {item.accommodation && (
                          <div>
                            <dt>Accommodation</dt>
                            <dd>{item.accommodation}</dd>
                          </div>
                        )}
                        {item.food && (
                          <div>
                            <dt>Food</dt>
                            <dd>{item.food}</dd>
                          </div>
                        )}
                      </dl>
                    </div>
                  )}
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
