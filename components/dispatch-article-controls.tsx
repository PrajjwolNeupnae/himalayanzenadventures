'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ArrowRight, Check, Printer, Share2 } from 'lucide-react'

export function ReadingProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const updateProgress = () => {
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight
      setProgress(scrollableHeight <= 0 ? 0 : Math.min(100, (window.scrollY / scrollableHeight) * 100))
    }

    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', updateProgress)
    return () => {
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', updateProgress)
    }
  }, [])

  return <div className="dispatch-reading-progress" aria-hidden="true"><span style={{ width: `${progress}%` }} /></div>
}

export function ArticleActions() {
  const [message, setMessage] = useState('')
  const [archived, setArchived] = useState(false)

  const shareLog = async () => {
    const shareData = { title: 'The Silence Above 8,000 Meters', url: window.location.href }
    if (navigator.share) {
      try {
        await navigator.share(shareData)
        setMessage('Dispatch shared.')
        return
      } catch {
        setMessage('Share cancelled.')
        return
      }
    }
    try {
      await navigator.clipboard.writeText(window.location.href)
      setMessage('Dispatch link copied.')
    } catch {
      setMessage('Copy this URL to share the dispatch.')
    }
  }

  return <div className="dispatch-actions"><Link href="/dispatches" className="dispatch-action-button">ARCHIVE <ArrowRight size={14} /></Link><button type="button" className={archived ? 'dispatch-action-button is-saved' : 'dispatch-action-button'} onClick={() => setArchived((saved) => !saved)} aria-pressed={archived}>{archived ? <Check size={14} /> : null}{archived ? 'SAVED' : 'SAVE LOG'}</button><button type="button" className="dispatch-action-button" onClick={shareLog}><Share2 size={14} /> SHARE LOG</button><button type="button" className="dispatch-action-button dispatch-print" onClick={() => window.print()}><Printer size={14} /> PRINT TOPO</button><span className="dispatch-action-status" aria-live="polite">{message}</span></div>
}
