import { BuyButton } from '@/components/BuyButton'
import { PLANS } from '@/lib/plans'

export default function Pricing() {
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
            <BuyButton plan={p.id} label={`Buy ${p.credits} credits`} />
          </div>
        ))}
      </div>
    </>
  )
}
