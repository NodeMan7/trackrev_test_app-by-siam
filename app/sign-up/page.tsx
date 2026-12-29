'use client'
import { FormEvent, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useSignUp } from '@clerk/nextjs'
import { AuthShell } from '@/components/AuthShell'
import { afterAuth } from '@/lib/clerk-navigate'

export default function SignUpPage() {
  const { signUp, errors, fetchStatus } = useSignUp()
  const router = useRouter()
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [code, setCode] = useState('')
  const [message, setMessage] = useState('')
  const busy = fetchStatus === 'fetching'
  const verifying = signUp.status === 'missing_requirements' && signUp.unverifiedFields.includes('email_address')

  const f = errors?.fields
  const shown = message || f?.username?.message || f?.emailAddress?.message || f?.password?.message || f?.code?.message || errors?.global?.[0]?.message

  async function start(e: FormEvent) {
    e.preventDefault(); setMessage('')
    const { error } = await signUp.password({ username, emailAddress: email, password })
    if (error) return
    await signUp.verifications.sendEmailCode()
  }

  async function verify(e: FormEvent) {
    e.preventDefault(); setMessage('')
    await signUp.verifications.verifyEmailCode({ code })
    if (signUp.status === 'complete') await signUp.finalize({ navigate: afterAuth(router.push) })
    else if (!errors?.fields?.code) setMessage('Could not complete sign up.')
  }

  return (
    <AuthShell title={verifying ? 'Check your email' : 'Create your account'} subtitle={verifying ? `We sent a code to ${signUp.emailAddress ?? email}` : 'Start in under a minute'}>
      {verifying ? (
        <form onSubmit={verify}>
          <label>Verification code<input value={code} onChange={(e) => setCode(e.target.value)} inputMode="numeric" required /></label>
          {shown && <p className="error">{shown}</p>}
          <button className="btn" disabled={busy}>{busy ? 'Verifying…' : 'Verify'}</button>
          <button type="button" className="ghost" onClick={() => signUp.verifications.sendEmailCode()}>Send a new code</button>
        </form>
      ) : (
        <form onSubmit={start}>
          <label>Username<input value={username} onChange={(e) => setUsername(e.target.value)} minLength={4} autoComplete="username" required /></label>
          <label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
          <label>Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} minLength={8} required /></label>
          <div id="clerk-captcha" />
          {shown && <p className="error">{shown}</p>}
          <button className="btn" disabled={busy}>{busy ? 'Creating…' : 'Sign up'}</button>
        </form>
      )}
      <p className="muted">Have an account? <Link href="/sign-in">Sign in</Link></p>
    </AuthShell>
  )
}
