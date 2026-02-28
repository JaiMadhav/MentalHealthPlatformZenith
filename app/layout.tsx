import type { Metadata, Viewport } from 'next'
import './globals.css'
import ServiceWorkerRegistration from '@/components/ServiceWorkerRegistration'
import { AudioProvider } from '@/contexts/AudioContext'
import MobileNav from '@/components/MobileNav'

export const metadata: Metadata = {
  title: 'ZENSAFE - Emotional First Aid',
  description: 'Calm support during difficult times. You are safe here.',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'ZENSAFE',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#a8d5ba',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="ZENSAFE" />
      </head>
      <body>
        <AudioProvider>
          <ServiceWorkerRegistration />
          {children}
          <MobileNav />
        </AudioProvider>
      </body>
    </html>
  )
}