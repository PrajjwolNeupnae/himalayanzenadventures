import type { Metadata } from 'next'
import { ExpeditionHeader, LandingFooter } from '@/components/site-chrome'
import { ExpeditionHero } from '@/components/expedition-hero'
import { ExpeditionDirectory } from '@/components/expedition-directory'
import { ExpeditionGuides } from '@/components/expedition-guides'
import { ExpeditionInclusions } from '@/components/expedition-inclusions'
import { ExpeditionScreening } from '@/components/expedition-screening'
import { ExpeditionJournal } from '@/components/expedition-journal'
import { ExpeditionConsult } from '@/components/expedition-consult'
import '../expeditions-page.css'

export const metadata: Metadata = {
  title: 'Expeditions & High Peaks | Himalayan Zen',
  description: 'Guided Himalayan Zen expeditions across the 8,000m peaks and alpine preparation objectives, with named guides, clear inclusions, and field dispatches.',
}

export default function ExpeditionsPage() {
  return (
    <>
      <ExpeditionHeader />
      <main className="directory-page expeditions-page">
        <ExpeditionHero />
        <ExpeditionDirectory />
        <ExpeditionGuides />
        <ExpeditionInclusions />
        <ExpeditionScreening />
        <ExpeditionJournal />
        <ExpeditionConsult />
      </main>
      <LandingFooter />
    </>
  )
}
