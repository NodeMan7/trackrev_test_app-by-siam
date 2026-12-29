import { currentUser } from '@clerk/nextjs/server'
import { PLANS } from '@/lib/plans'

export default async function Pricing() {
  const user = await currentUser()
  const checkout = (link: string) => {
    const url = new URL(link)
    url.searchParams.set('client_reference_id', user!.id)
    const email = user!.primaryEmailAddress?.emailAddress
    if (email) url.searchParams.set('prefilled_email', email)
    return url.toString()
  }
  return (
    <>
      <h1>Pricing</h1>
      <p className="muted">One-time credit packs. Test mode: use card 4242 4242 4242 4242.</p>
      <div className="grid">
        {PLANS.map((p) => (
          <div className="card" key={p.id}>
            <h3>{p.name}</h3>
            <div className="price">${p.price}</div>
            <p>{p.credits} credits</p>
            <a className="btn" href={checkout(p.link)}>Buy {p.credits} credits</a>
          </div>
        ))}
      </div>
    </>
  )
}
