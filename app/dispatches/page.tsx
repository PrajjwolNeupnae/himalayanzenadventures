import type { Metadata } from 'next'
import { DispatchArchive } from '@/components/dispatch-archive'

export const metadata: Metadata = {
  title: 'Field Dispatches & Climber Stories | Himalayan Zen',
  description: 'Summit logs, Sherpa perspectives, and technical expedition reports from Himalayan Zen field teams.',
}

export default function DispatchesPage() {
  return <DispatchArchive />
}
