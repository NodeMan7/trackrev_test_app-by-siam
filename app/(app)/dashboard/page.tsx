import { Suspense } from 'react'
import { currentUser } from '@clerk/nextjs/server'
import { CreditsCard } from '@/components/CreditsCard'

export default async function Dashboard() {
  const user = await currentUser()
  return (
    <>
      <h1>Hi {user?.username ?? user?.primaryEmailAddress?.emailAddress}</h1>
      {user?.username && <p className="muted">{user.primaryEmailAddress?.emailAddress}</p>}
      <Suspense><CreditsCard /></Suspense>
    </>
  )
}
