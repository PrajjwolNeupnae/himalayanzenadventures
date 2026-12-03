export type AdminView = 'overview' | 'packages' | 'departures' | 'bookings' | 'guests'

export type Trip = {
  id: string
  name: string
  region: string
  elevation: string
  season: string
  duration: string
  guideRatio: string
  permitWindow: string
  price: number
  status: 'Active' | 'Draft'
}

export type Departure = {
  id: string
  trip: string
  region: string
  startDate: string
  endDate: string
  guide: string
  booked: number
  capacity: number
  status: 'Open' | 'Nearly full' | 'Waitlist'
}

export type Booking = {
  id: string
  guest: string
  email: string
  trip: string
  departure: string
  guests: number
  total: number
  paid: number
  status: 'Confirmed' | 'Awaiting payment' | 'Pending review' | 'Cancelled'
  bookedAt: string
}

export const demoTrips: Trip[] = [
  { id: 'TR-001', name: 'Everest Base Camp & Kala Patthar', region: 'Khumbu, Nepal', elevation: '5,545 M', season: 'Spring 2027', duration: '18 days', guideRatio: '1:2 Sherpa guide', permitWindow: 'MAR 01 – MAY 31, 2027', price: 6890, status: 'Active' },
  { id: 'TR-002', name: 'Manaslu Circuit', region: 'Gorkha, Nepal', elevation: '5,106 M', season: 'Autumn 2027', duration: '16 days', guideRatio: '1:3 Trek leader', permitWindow: 'SEP 01 – OCT 15, 2027', price: 4290, status: 'Active' },
  { id: 'TR-003', name: 'Mount Kailash Kora', region: 'Ngari, Tibet', elevation: '5,636 M', season: 'Summer 2027', duration: '14 days', guideRatio: '1:4 Guide team', permitWindow: 'JUN 01 – JUL 15, 2027', price: 5190, status: 'Active' },
  { id: 'TR-004', name: 'Annapurna Sanctuary', region: 'Annapurna, Nepal', elevation: '4,130 M', season: 'Spring 2027', duration: '12 days', guideRatio: '1:4 Guide team', permitWindow: 'APR 01 – MAY 15, 2027', price: 3490, status: 'Draft' },
  { id: 'TR-005', name: 'Mount Hood Alpine Skills', region: 'Oregon, USA', elevation: '3,429 M', season: 'Winter 2027', duration: '4 days', guideRatio: '1:4 Instructor', permitWindow: 'JAN 10 – JAN 25, 2027', price: 1290, status: 'Active' },
]

export const demoDepartures: Departure[] = [
  { id: 'DEP-2701', trip: 'Everest Base Camp & Kala Patthar', region: 'Khumbu, Nepal', startDate: '2027-03-18', endDate: '2027-04-04', guide: 'Tenzing Sherpa', booked: 8, capacity: 12, status: 'Open' },
  { id: 'DEP-2702', trip: 'Manaslu Circuit', region: 'Gorkha, Nepal', startDate: '2027-09-12', endDate: '2027-09-28', guide: 'Pemba Lama', booked: 10, capacity: 12, status: 'Nearly full' },
  { id: 'DEP-2703', trip: 'Mount Kailash Kora', region: 'Ngari, Tibet', startDate: '2027-06-08', endDate: '2027-06-22', guide: 'Sonam Tsering', booked: 6, capacity: 10, status: 'Open' },
  { id: 'DEP-2704', trip: 'Annapurna Sanctuary', region: 'Annapurna, Nepal', startDate: '2027-04-21', endDate: '2027-05-03', guide: 'Mingma Rai', booked: 0, capacity: 10, status: 'Open' },
  { id: 'DEP-2705', trip: 'Mount Hood Alpine Skills', region: 'Oregon, USA', startDate: '2027-01-16', endDate: '2027-01-20', guide: 'Lena Ortiz', booked: 8, capacity: 8, status: 'Waitlist' },
]

export const demoBookings: Booking[] = [
  { id: 'HZ-27041', guest: 'Maya Patel', email: 'maya.patel@example.com', trip: 'Everest Base Camp & Kala Patthar', departure: 'Mar 18, 2027', guests: 2, total: 13780, paid: 5000, status: 'Confirmed', bookedAt: 'Nov 28, 2026' },
  { id: 'HZ-27040', guest: 'Elliot Morgan', email: 'elliot.morgan@example.com', trip: 'Manaslu Circuit', departure: 'Sep 12, 2027', guests: 1, total: 4290, paid: 1000, status: 'Awaiting payment', bookedAt: 'Nov 26, 2026' },
  { id: 'HZ-27039', guest: 'Priya Nair', email: 'priya.nair@example.com', trip: 'Mount Kailash Kora', departure: 'Jun 08, 2027', guests: 2, total: 10380, paid: 10380, status: 'Confirmed', bookedAt: 'Nov 24, 2026' },
  { id: 'HZ-27038', guest: 'Noah Williams', email: 'noah.williams@example.com', trip: 'Mount Hood Alpine Skills', departure: 'Jan 16, 2027', guests: 1, total: 1290, paid: 0, status: 'Pending review', bookedAt: 'Nov 21, 2026' },
  { id: 'HZ-27037', guest: 'Aiko Tanaka', email: 'aiko.tanaka@example.com', trip: 'Everest Base Camp & Kala Patthar', departure: 'Mar 18, 2027', guests: 1, total: 6890, paid: 2000, status: 'Confirmed', bookedAt: 'Nov 19, 2026' },
  { id: 'HZ-27036', guest: 'Lucas Bennett', email: 'lucas.bennett@example.com', trip: 'Manaslu Circuit', departure: 'Sep 12, 2027', guests: 1, total: 4290, paid: 0, status: 'Cancelled', bookedAt: 'Nov 17, 2026' },
]
