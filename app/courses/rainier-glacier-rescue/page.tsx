import type { Metadata } from 'next'
import { RainierCourse } from '@/components/rainier-course'

export const metadata: Metadata = {
  title: 'Mount Rainier Glacier & Crevasse Rescue Clinic | Himalayan Zen',
  description: 'Three-day glacier travel and crevasse-rescue training on Mount Rainier, with a detailed syllabus, equipment checklist, and 2027 session dates.',
}

export default function RainierCoursePage() {
  return <RainierCourse />
}
