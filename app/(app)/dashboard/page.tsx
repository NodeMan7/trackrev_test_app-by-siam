import { Suspense } from 'react'
import { currentUser } from '@clerk/nextjs/server'
import { CreditsCard } from '@/components/CreditsCard'
import { ReferEarn } from '@/components/ReferEarn'
import { db } from '@/lib/supabase'

export default async function Dashboard() {
  const user = await currentUser()
  const email = user?.primaryEmailAddress?.emailAddress
  const key = process.env.NEXT_PUBLIC_TRK_PUBLISHABLE_KEY
  // Anyone who has bought a credit pack counts as paid.
  const { count } = user
    ? await db().from('purchases').select('*', { count: 'exact', head: true }).eq('clerk_user_id', user.id)
    : { count: 0 }
  return (
    <>
      <h1>Hi {user?.username ?? user?.primaryEmailAddress?.emailAddress}</h1>
      {user?.username && <p className="muted">{user.primaryEmailAddress?.emailAddress}</p>}
      <Suspense><CreditsCard /></Suspense>
      {key && user && email && <ReferEarn publishableKey={key} userId={user.id} email={email} tier={count ? 'paid' : 'free'} />}
    </>
  )
}
