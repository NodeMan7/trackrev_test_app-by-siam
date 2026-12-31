import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server'
import { NextResponse } from 'next/server'

const isPublic = createRouteMatcher(['/', '/sign-in(.*)', '/sign-up(.*)', '/api/stripe/webhook'])

export default clerkMiddleware(async (auth, req) => {
  if (isPublic(req)) return
  // Partner links arrive with ?_vid=…, which the pixel reads from the address bar. Keep it through the sign-in redirect.
  const vid = req.nextUrl.searchParams.get('_vid')
  if (vid && !(await auth()).userId) {
    const signIn = new URL('/sign-in', req.url)
    signIn.searchParams.set('_vid', vid)
    return NextResponse.redirect(signIn)
  }
  await auth.protect()
})

export const config = {
  matcher: ['/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|txt)).*)', '/(api|trpc)(.*)'],
}
