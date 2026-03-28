import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import CrispWidget from '@/components/CrispWidget'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'AEVUM — Time, Reimagined',
  description:
    'The next-generation smartwatch engineered for those who define tomorrow. Precision craft meets intelligent design.',
  keywords: ['smartwatch', 'wearable', 'AEVUM', 'tech', 'innovation', 'luxury'],
  openGraph: {
    title: 'AEVUM — Time, Reimagined',
    description: 'The next-generation smartwatch engineered for those who define tomorrow.',
    type: 'website',
    siteName: 'AEVUM',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AEVUM — Time, Reimagined',
    description: 'The next-generation smartwatch engineered for those who define tomorrow.',
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        {children}
        <CrispWidget />
      </body>
    </html>
  )
}
