'use client'

import { useEffect } from 'react'

// Extend window to hold the Crisp global
declare global {
  interface Window {
    $crisp: unknown[]
    CRISP_WEBSITE_ID: string
  }
}

/**
 * Crisp live-chat widget.
 *
 * Setup:
 * 1. Create a free account at https://app.crisp.chat
 * 2. Add your Website ID to .env.local:
 *    NEXT_PUBLIC_CRISP_WEBSITE_ID=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
 * 3. To enable AI / chatbot responses:
 *    Crisp Dashboard → Plugins → CrispyBird (AI) — available on Essentials plan.
 *    Alternatively use the free "Automated Campaigns" (bot flows) for rule-based replies.
 */
export default function CrispWidget() {
  const websiteId = process.env.NEXT_PUBLIC_CRISP_WEBSITE_ID

  useEffect(() => {
    if (!websiteId) return // Skip if not configured

    window.$crisp = []
    window.CRISP_WEBSITE_ID = websiteId

    // Customize look
    window.$crisp.push(['config', 'color:theme', ['black']])
    window.$crisp.push(['config', 'hide:vacation', [false]])

    // Load Crisp script async
    const script = document.createElement('script')
    script.src = 'https://client.crisp.chat/l.js'
    script.async = true
    document.head.appendChild(script)

    return () => {
      document.head.removeChild(script)
    }
  }, [websiteId])

  // Nothing to render — Crisp injects its own UI
  return null
}
