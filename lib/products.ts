export type ProductKind = 'expedition' | 'add-on' | 'fee'

export interface Product {
  id: string
  name: string
  description: string
  priceInCents: number
  kind: ProductKind
}

export interface DepartureWindow {
  id: string
  date: string
  description: string
  availability: 'open' | 'confirmed' | 'sold-out' | 'pending'
  slotsRemaining: number
}

export const PRODUCTS: Product[] = [
  { id: 'rainier', name: 'Mount Rainier 3-Day Glacier & Crevasse Rescue Clinic', description: 'Three-day glacier travel and supervised crevasse-rescue training in the Cascades.', priceInCents: 145000, kind: 'expedition' },
  { id: 'everest', name: 'Mount Everest 8,848m Full Logistics Expedition', description: 'Spring South Col expedition with logistics from Kathmandu to summit and return.', priceInCents: 6850000, kind: 'expedition' },
  { id: 'lobuche', name: 'Lobuche East Peak 6,119m Technical Ascent', description: 'Technical Khumbu alpine ascent and acclimatization objective.', priceInCents: 485000, kind: 'expedition' },
  { id: 'hood', name: 'Mount Hood Steep Snow & Mixed Ice Masterclass', description: 'Two-day Cascades steep snow and ice instruction.', priceInCents: 118000, kind: 'expedition' },
  { id: 'tech-kit', name: 'Alpine Technical Hardware Package', description: 'Crampons, technical ice axe, harness, and certified alpine helmet.', priceInCents: 12000, kind: 'add-on' },
  { id: 'down-bag', name: '-20°F Expedition Down Sleeping Bag & Insulated Pad', description: 'High-altitude down sleep system and insulated sleeping pad.', priceInCents: 8000, kind: 'add-on' },
  { id: 'insurance', name: 'Global Rescue & Trip Interruption Protection', description: 'Optional expedition and trip interruption protection.', priceInCents: 14500, kind: 'add-on' },
  { id: 'permit-fee', name: 'NPS Wilderness Permit & Environmental Levy', description: 'Permit and environmental levy per climber.', priceInCents: 4500, kind: 'fee' },
]

export const EXPEDITION_PRODUCTS = PRODUCTS.filter((product) => product.kind === 'expedition')
export const ADD_ON_PRODUCTS = PRODUCTS.filter((product) => product.kind === 'add-on')
export const PERMIT_FEE = PRODUCTS.find((product) => product.kind === 'fee')!
export const MAX_BOOKING_CLIMBERS = 2

export const DEPARTURE_WINDOWS: Record<string, DepartureWindow[]> = {
  rainier: [
    { id: 'rainier-june-2027', date: 'June 12–14, 2027', description: 'Nisqually & Ingraham Glacier Arena', availability: 'confirmed', slotsRemaining: 2 },
    { id: 'rainier-july-2027-sold', date: 'July 07–09, 2027', description: 'Paradise Valley & Muir Snowfield Sector', availability: 'sold-out', slotsRemaining: 0 },
    { id: 'rainier-july-2027', date: 'July 24–26, 2027', description: 'Ingraham Icefall & Cowlitz Glacier Traverses', availability: 'confirmed', slotsRemaining: 4 },
    { id: 'rainier-august-2027', date: 'August 14–16, 2027', description: 'Alpine Navigation & Crevasse Rescue Simulation', availability: 'open', slotsRemaining: 6 },
  ],
  everest: [
    { id: 'everest-spring-2027', date: 'April 05 – June 03, 2027', description: 'South Col / Southeast Ridge', availability: 'open', slotsRemaining: 3 },
    { id: 'everest-spring-2028', date: 'Spring 2028 · Dates to be confirmed', description: 'Advance interest list', availability: 'pending', slotsRemaining: 0 },
  ],
  lobuche: [
    { id: 'lobuche-spring-2027', date: 'Spring 2027 · Dates arranged with operations', description: 'Lobuche East / Khumbu Valley', availability: 'open', slotsRemaining: 2 },
  ],
  hood: [
    { id: 'hood-june-2027', date: 'June 2027 · Weekend by arrangement', description: 'Mount Hood / South Side', availability: 'open', slotsRemaining: 4 },
  ],
}
