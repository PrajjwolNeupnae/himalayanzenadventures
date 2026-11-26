import type { Metadata } from 'next'
import { EverestPackage } from '@/components/expedition-package'

export const metadata: Metadata = {
  title: 'Mount Everest South Col Expedition | Himalayan Zen',
  description: 'Explore the 60-day Mount Everest South Col expedition from Himalayan Zen: route details, camps, safety systems, itinerary, inclusions, and application.',
}

export default function EverestPage() {
  return <EverestPackage />
}
