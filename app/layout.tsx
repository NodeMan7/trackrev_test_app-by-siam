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
            src="https://app.trackrev.io/p.js"
            data-id="d277b849-aaeb-4256-8f15-44817a9b30cf"
            strategy="afterInteractive"
          />
        </body>
      </html>
    </ClerkProvider>
  )
}
