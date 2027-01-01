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
          {/* A partner link lands with ?_vid=… — keep it until they sign up. */}
          <Script id="trk-vid" strategy="afterInteractive">
            {`const vid = new URLSearchParams(location.search).get("_vid");
if (vid) document.cookie = \`trk_vid=\${encodeURIComponent(vid)}; path=/; max-age=31536000; SameSite=Lax\`;`}
          </Script>
          <Script
            src="https://track.getlunova.uk/p.js"
            data-id={process.env.NEXT_PUBLIC_TRK_ID}
            strategy="afterInteractive"
          />
        </body>
      </html>
    </ClerkProvider>
  )
}
