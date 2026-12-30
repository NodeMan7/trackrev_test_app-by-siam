import type { Metadata } from 'next'
import Script from 'next/script'
import { ClerkProvider } from '@clerk/nextjs'
import { Identify } from '@/components/Identify'
import './globals.css'

export const metadata: Metadata = { title: 'Lunova' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body>
          {children}
          <Identify />
          <Script
            src="https://track.getlunova.uk/p.js"
            data-id="7adb5cff-10e0-49c1-b8c0-9b6ad9a87643"
            strategy="afterInteractive"
          />
        </body>
      </html>
    </ClerkProvider>
  )
}
