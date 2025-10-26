import type { Metadata } from 'next'
import './globals.css'
import { Providers } from './providers'

export const metadata: Metadata = {
  title: 'DegenScan - Discover Trending Base Tokens',
  description: 'Discover, track, and discuss trending Base tokens with Farcaster insights.',
  openGraph: {
    title: 'DegenScan',
    description: 'Discover trending Base tokens with social insights',
    images: ['/og-image.png'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
