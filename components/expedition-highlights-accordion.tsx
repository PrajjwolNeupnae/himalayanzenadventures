'use client'

import { useState } from 'react'

const features = [
  ['1:1 SHERPA RATIO', 'A dedicated, internationally licensed Sherpa partner focused on your pace, oxygen flow, and safety throughout the summit push.'],
  ['SUMMIT OXYGEN MATRIX', 'Six 4-liter carbon-fiber cylinders, TopOut masks, redundant regulators, and emergency reserves at Camp 3 and the South Col.'],
  ['BOUTIQUE BASE CAMP', 'Private sleeping domes, thermal mattresses, a heated dining marquee, espresso bar, satellite connectivity, and a resident medical officer.'],
  ['PACIFIC NW FOUNDATION', 'Pre-season acclimatization guidance, aerobic benchmarks, and technical gear consults with our Oregon alpine director.'],
]

export function ExpeditionHighlightsAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className="ev-feature-accordion" id="difference">
      {features.map(([title, body], index) => {
        const itemId = `expedition-feature-${index + 1}`
        const isOpen = openIndex === index

        return (
          <div className="ev-feature-accordion-item" key={title}>
            <h3 className="ev-feature-accordion-header">
              <button
                type="button"
                className="ev-feature-accordion-button"
                id={`${itemId}-heading`}
                aria-expanded={isOpen}
                aria-controls={`${itemId}-panel`}
                onClick={() => setOpenIndex(isOpen ? null : index)}
              >
                <span>{title}</span>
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
              <div className="ev-feature-accordion-body"><p>{body}</p></div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
