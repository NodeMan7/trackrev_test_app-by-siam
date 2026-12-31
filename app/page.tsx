import { redirect } from 'next/navigation'
import { auth } from '@clerk/nextjs/server'

export default async function Home({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  // Keep the query string: TrackRev partner links arrive with ?_vid=…
  const query = new URLSearchParams(await searchParams).toString()
  const { userId } = await auth()
  redirect((userId ? '/dashboard' : '/sign-in') + (query ? `?${query}` : ''))
}
