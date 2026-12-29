'use client'
import { FormEvent, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useSignIn } from '@clerk/nextjs'
import { AuthShell } from '@/components/AuthShell'
import { afterAuth } from '@/lib/clerk-navigate'

export default function SignInPage() {
  const { signIn, errors, fetchStatus } = useSignIn()
  const router = useRouter()
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [code, setCode] = useState('')
  const [message, setMessage] = useState('')
  const busy = fetchStatus === 'fetching'
  const needsCode = signIn.status === 'needs_client_trust' || signIn.status === 'needs_second_factor'

  const finish = () => signIn.finalize({ navigate: afterAuth(router.push) })
  const fieldError = errors?.fields?.identifier?.message ?? errors?.fields?.password?.message ?? errors?.fields?.code?.message
  const shown = message || fieldError || errors?.global?.[0]?.message

  async function submit(e: FormEvent) {
    e.preventDefault(); setMessage('')
    const { error } = await signIn.password({ identifier, password })
    if (error) return
    if (signIn.status === 'complete') await finish()
    else if (signIn.status === 'needs_client_trust') await signIn.mfa.sendEmailCode()
    else if (signIn.status !== 'needs_second_factor') setMessage('Could not complete sign in.')
  }

  async function verify(e: FormEvent) {
    e.preventDefault(); setMessage('')
    await signIn.mfa.verifyEmailCode({ code })
    if (signIn.status === 'complete') await finish()
  }

  return (
    <AuthShell title={needsCode ? 'Check your email' : 'Welcome back'} subtitle={needsCode ? 'Enter the code we emailed you' : 'Sign in to your account'}>
      {needsCode ? (
        <form onSubmit={verify}>
          <label>Verification code<input value={code} onChange={(e) => setCode(e.target.value)} inputMode="numeric" required /></label>
          {shown && <p className="error">{shown}</p>}
          <button className="btn" disabled={busy}>{busy ? 'Verifying…' : 'Verify'}</button>
          <button type="button" className="ghost" onClick={() => signIn.reset()}>Start over</button>
        </form>
      ) : (
        <form onSubmit={submit}>
          <label>Email or username<input type="text" value={identifier} onChange={(e) => setIdentifier(e.target.value)} required /></label>
          <label>Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required /></label>
          {shown && <p className="error">{shown}</p>}
          <button className="btn" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
        </form>
      )}
      <p className="muted">No account? <Link href="/sign-up">Sign up</Link></p>
    </AuthShell>
  )
}
