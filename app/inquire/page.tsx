import type { Metadata } from 'next'
import { ExpeditionIntake } from '@/components/expedition-intake'

export const metadata: Metadata = {
  title: 'Inquire & Book an Expedition | Himalayan Zen',
  description: 'Start the technical review for a Himalayan Zen expedition. Share your objective, climbing experience, and preferred consultation format.',
}

export default function InquirePage() {
  return <ExpeditionIntake />
}
