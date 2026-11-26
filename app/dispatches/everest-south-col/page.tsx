import type { Metadata } from 'next'
import { EverestDispatchArticle } from '@/components/dispatch-article'

export const metadata: Metadata = {
  title: 'The Silence Above 8,000 Meters | Himalayan Zen Dispatch #84',
  description: 'Pasang Sherpa’s field report on the Everest South Col summit push, weather window, oxygen telemetry, and descent protocol.',
}

export default function EverestDispatchPage() {
  return <EverestDispatchArticle />
}
