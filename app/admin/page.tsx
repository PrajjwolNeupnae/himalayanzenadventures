import type { Metadata } from 'next'
import { AdminDashboard } from '@/components/admin/admin-dashboard'

export const metadata: Metadata = {
  title: 'Operations Demo | Himalayan Zen',
  description: 'A sample operations dashboard for Himalayan Zen expeditions, departures, bookings, and guests.',
  robots: { index: false, follow: false },
}

export default function AdminPage() {
  return <AdminDashboard />
}
