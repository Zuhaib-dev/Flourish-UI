'use client'

import Script from 'next/script'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

const CLARITY_PROJECT_ID = 'zpximgo7l3'

declare global {
  interface Window {
    clarity?: (...args: unknown[]) => void
  }
}

function tagCurrentPage() {
  const clarity = window.clarity
  if (typeof clarity !== 'function') return false
  const page = `${window.location.pathname}${window.location.search}`
  clarity('set', 'page', page)
  clarity('set', 'title', document.title)
  return true
}

export default function MicrosoftClarity() {
  const pathname = usePathname()
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    // Preview iframes are separate documents. Loading the tag there
    // splits one visit into an extra session and hides the parent page.
    setEnabled(window.top === window.self)
  }, [])

  useEffect(() => {
    if (!enabled) return

    let attempts = 0
    let taggedAt = -1
    const timer = window.setInterval(() => {
      attempts += 1
      if (tagCurrentPage() && taggedAt < 0) taggedAt = attempts
      const titleSettled = taggedAt >= 0 && attempts >= taggedAt + 4
      if (titleSettled || attempts >= 40) window.clearInterval(timer)
    }, 250)

    return () => window.clearInterval(timer)
  }, [enabled, pathname])

  if (!enabled) return null

  return (
    <Script id="microsoft-clarity" strategy="afterInteractive">
      {`(function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
      })(window, document, "clarity", "script", "${CLARITY_PROJECT_ID}");`}
    </Script>
  )
}
