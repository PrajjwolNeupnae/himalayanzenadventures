import type { Metadata } from 'next'
import { CourseDirectory } from '@/components/course-directory'
import { ExpeditionHeader, LandingFooter } from '@/components/site-chrome'

export const metadata: Metadata = {
  title: 'Courses & U.S. Training | Himalayan Zen',
  description: 'Browse glacier rescue, steep ice, alpine, and high-altitude preparation courses in the Pacific Northwest.',
}

export default function CoursesPage() {
  return <><ExpeditionHeader /><main className="courses-directory-page"><CourseDirectory /></main><LandingFooter /></>
}
