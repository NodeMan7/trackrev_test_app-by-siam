import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import Link from 'next/link'

const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? ''

export default async function Home() {
  const host = (await headers()).get('host') ?? ''
  if (host.startsWith('app.')) redirect('/dashboard')
  return (
    <div className="hero">
      <strong className="logo">Lunova</strong>
      <h1>Credits-based tools, ready in minutes.</h1>
      <p>Sign up, pick a plan, and start spending credits.</p>
      <div className="row">
        <a className="btn" href={`${APP_URL}/sign-up`}>Get started</a>
        <a className="btn ghost" href={`${APP_URL}/sign-in`}>Sign in</a>
      </div>
    </div>
  )
}
