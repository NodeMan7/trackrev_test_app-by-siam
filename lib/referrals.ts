import { cookies } from 'next/headers'
import { clerkClient, type User } from '@clerk/nextjs/server'

// Accounts older than this are existing users who clicked a partner link, not new signups.
const NEW_ACCOUNT_MS = 24 * 60 * 60 * 1000

// Reports a referred signup once. A failure never breaks the request; the next one retries.
export async function reportSignup(user: User) {
  const key = process.env.TRK_SECRET_KEY
  const vid = (await cookies()).get('trk_vid')?.value
  if (!key || !vid || user.privateMetadata.referralReported || Date.now() - user.createdAt > NEW_ACCOUNT_MS) return

  try {
    const res = await fetch('https://track.getlunova.uk/api/v1/referrals/report-signup', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        new_user_external_user_id: user.id,
        email: user.primaryEmailAddress?.emailAddress,
        _vid: decodeURIComponent(vid),
      }),
      signal: AbortSignal.timeout(3000),
    })
    if (!res.ok) return console.error('report-signup failed', res.status)
    await (await clerkClient()).users.updateUserMetadata(user.id, { privateMetadata: { referralReported: true } })
  } catch (e) {
    console.error('report-signup failed', e)
  }
}
