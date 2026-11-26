import type { Metadata } from 'next'
import { AboutPage } from '@/components/about-page'

export const metadata: Metadata = {
  title: 'Our Story & Guiding Team | Himalayan Zen',
  description: 'Meet Himalayan Zen: a Portland-to-Khumbu expedition team rooted in technical preparation, Sherpa-led mountain operations, and stewardship.',
}

export default function AboutRoute() {
  return <AboutPage />
}
