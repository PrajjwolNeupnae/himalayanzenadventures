import type { Trip } from '@/lib/admin-demo-data'

export type FieldValue = string | string[]
export type PackageDraft = Record<string, FieldValue>

export type BuilderField = {
  key: string
  label: string
  kind: 'text' | 'textarea' | 'list'
  required?: boolean
  placeholder?: string
  maxLength?: number
}

export type BuilderSection = {
  number: string
  title: string
  description: string
  fields: BuilderField[]
}

export const builderSections: BuilderSection[] = [
  {
    number: '01',
    title: 'Navigation & Global Chrome',
    description: 'Header controls, navigation anchors, and the announcement ticker',
    fields: [
      { key: 'ticker', label: 'Announcement & status ticker', kind: 'text', placeholder: 'Spring 2027 dates are now open' },
      { key: 'ctaLabel', label: 'Header CTA button text', kind: 'text', placeholder: 'Reserve a place' },
      { key: 'ctaUrl', label: 'Header CTA target URL', kind: 'text', placeholder: '/contact' },
      { key: 'navLinks', label: 'Navigation menu links', kind: 'list', required: true, placeholder: 'Expeditions' },
    ],
  },
  {
    number: '02',
    title: 'Breadcrumb & Package Status',
    description: 'Parent trail, package name, and status badge',
    fields: [
      { key: 'breadcrumbParent', label: 'Breadcrumb parent label', kind: 'text', placeholder: 'Expeditions' },
      { key: 'directoryUrl', label: 'Parent directory URL', kind: 'text', placeholder: '/expeditions' },
      { key: 'packageName', label: 'Current package name', kind: 'text', required: true, placeholder: 'Everest Base Camp' },
      { key: 'statusBadge', label: 'Package status badge', kind: 'text', placeholder: 'Open for booking' },
    ],
  },
  {
    number: '03',
    title: 'Hero Section & CTA Matrix',
    description: 'Headline, location, introduction, and calls to action',
    fields: [
      { key: 'category', label: 'Category / cluster label', kind: 'text', placeholder: 'Himalayan trekking' },
      { key: 'location', label: 'Geographic location', kind: 'text', required: true, placeholder: 'Khumbu, Nepal' },
      { key: 'heroTitle', label: 'Main H1 heading', kind: 'text', required: true, placeholder: 'Everest Base Camp' },
      { key: 'subtitle', label: 'Subtitle / route descriptor', kind: 'text', placeholder: 'Trek to the foot of the highest peak on Earth' },
      { key: 'maxElevation', label: 'Max elevation (dual unit)', kind: 'text', required: true, placeholder: '5,545 m / 18,192 ft' },
      { key: 'intro', label: 'Introductory narrative', kind: 'textarea', required: true, placeholder: 'The opening paragraph shown on the public page' },
      { key: 'primaryCta', label: 'Primary CTA button', kind: 'text', placeholder: 'Reserve a place' },
      { key: 'secondaryCta', label: 'Secondary CTA button', kind: 'text', placeholder: 'Download the itinerary' },
    ],
  },
  {
    number: '04',
    title: 'Key Package Statistics Strip',
    description: 'Six headline figures shown beneath the hero',
    fields: [
      { key: 'statDuration', label: 'Stat 1: Duration', kind: 'text', required: true, placeholder: '18 days' },
      { key: 'statElevation', label: 'Stat 2: Max elevation', kind: 'text', placeholder: '5,545 M' },
      { key: 'statDifficulty', label: 'Stat 3: Difficulty', kind: 'text', placeholder: 'Moderate' },
      { key: 'statRatio', label: 'Stat 4: Guide ratio', kind: 'text', placeholder: '1:2 Sherpa guide' },
      { key: 'statSeason', label: 'Stat 5: Season', kind: 'text', placeholder: 'Spring 2027' },
      { key: 'statTuition', label: 'Stat 6: Base tuition', kind: 'text', required: true, placeholder: '$6,890' },
    ],
  },
  {
    number: '05',
    title: 'Sticky Section Jump Navigation',
    description: 'Anchors shown in the sticky jump bar on the public page',
    fields: [{ key: 'jumpAnchors', label: 'Section jump anchors', kind: 'list', required: true, placeholder: 'Route & camps' }],
  },
  {
    number: '06',
    title: 'Two-Column Overview & Specifications',
    description: 'Narrative summary and the highlight chips beside it',
    fields: [
      { key: 'overviewBody', label: 'Overview narrative', kind: 'textarea', required: true, placeholder: 'Describe the route, the people, and what makes this departure distinct' },
      { key: 'highlights', label: 'Feature highlight chips', kind: 'list', placeholder: 'Supplemental oxygen' },
    ],
  },
  {
    number: '07',
    title: 'Route Topo & High-Altitude Camps',
    description: 'Camp names and elevations along the route',
    fields: [{ key: 'camps', label: 'Camp name and elevation', kind: 'list', required: true, placeholder: 'Base Camp, 5,364 m' }],
  },
  {
    number: '08',
    title: 'Detailed Day-Wise Master Itinerary',
    description: 'One entry per day, in travel order',
    fields: [{ key: 'itinerary', label: 'Day-by-day entries', kind: 'list', required: true, placeholder: 'Day 1: Arrive in Kathmandu' }],
  },
  {
    number: '09',
    title: 'Safety Protocols, Oxygen & Evacuation',
    description: 'Medical standards, oxygen policy, and evacuation plan',
    fields: [
      { key: 'safetyProtocol', label: 'Safety protocol', kind: 'textarea', required: true, placeholder: 'Acclimatization schedule, medical checks, and guide authority' },
      { key: 'oxygenPolicy', label: 'Oxygen policy', kind: 'text', placeholder: 'Supplemental oxygen above 7,500 m' },
      { key: 'evacuationPlan', label: 'Evacuation plan', kind: 'textarea', placeholder: 'Helicopter and ground evacuation procedure' },
    ],
  },
  {
    number: '10',
    title: 'Financial Transparency: Inclusions & Exclusions',
    description: 'What the tuition covers and what it does not',
    fields: [
      { key: 'inclusions', label: 'Inclusions', kind: 'list', required: true, placeholder: 'Domestic flights' },
      { key: 'exclusions', label: 'Exclusions', kind: 'list', placeholder: 'International airfare' },
      { key: 'depositPolicy', label: 'Deposit and payment schedule', kind: 'text', placeholder: '30% deposit, balance due 90 days before departure' },
    ],
  },
  {
    number: '11',
    title: 'Application, Medical Intake & Vetting',
    description: 'Eligibility benchmarks and the intake form',
    fields: [
      { key: 'benchmark', label: 'Minimum elevation benchmark', kind: 'text', placeholder: '5,500 m on a previous expedition' },
      { key: 'technicalProfile', label: 'Technical climbing profile', kind: 'text', placeholder: 'Trekking fitness, no technical climbing required' },
      { key: 'intakeFields', label: 'Configured intake form fields', kind: 'list', required: true, placeholder: 'Medical history' },
    ],
  },
  {
    number: '12',
    title: 'SEO Settings & Publishing Repository',
    description: 'Search metadata, sharing card, and URL',
    fields: [
      { key: 'seoTitle', label: 'SEO page title', kind: 'text', required: true, placeholder: 'Everest Base Camp Trek | Himalayan Zen' },
      { key: 'metaDescription', label: 'Meta description', kind: 'textarea', required: true, maxLength: 160, placeholder: 'A short summary for search results' },
      { key: 'slug', label: 'URL slug', kind: 'text', required: true, placeholder: 'everest-base-camp' },
      { key: 'focusKeyword', label: 'Focus keyword', kind: 'text', placeholder: 'Everest Base Camp trek' },
    ],
  },
]

const allFields = builderSections.flatMap((section) => section.fields)

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

function seedFromTrip(trip: Trip): Record<string, string> {
  return {
    packageName: trip.name,
    location: trip.region,
    heroTitle: trip.name,
    maxElevation: trip.elevation,
    statDuration: trip.duration,
    statElevation: trip.elevation,
    statRatio: trip.guideRatio,
    statSeason: trip.season,
    statTuition: `$${trip.price.toLocaleString('en-US')}`,
    seoTitle: `${trip.name} | Himalayan Zen`,
    slug: slugify(trip.name),
  }
}

export function createPackageDraft(trip?: Trip): PackageDraft {
  const seeded: Record<string, string> = trip ? seedFromTrip(trip) : {}
  return Object.fromEntries(
    allFields.map((field): [string, FieldValue] => [field.key, seeded[field.key] ?? (field.kind === 'list' ? [] : '')]),
  )
}

const isFilled = (value: FieldValue | undefined) =>
  Array.isArray(value) ? value.some((item) => item.trim() !== '') : (value ?? '').trim() !== ''

export function sectionCompletion(section: BuilderSection, draft: PackageDraft) {
  const filled = section.fields.filter((field) => isFilled(draft[field.key])).length
  const complete = section.fields.every((field) => !field.required || isFilled(draft[field.key]))
  return { filled, total: section.fields.length, complete }
}
