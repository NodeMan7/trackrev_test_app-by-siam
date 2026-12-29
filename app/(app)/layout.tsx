import Link from 'next/link'
import { SignOutButton } from '@clerk/nextjs'

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <header className="nav">
        <strong className="logo">Lunova</strong>
        <nav>
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/pricing">Pricing</Link>
        </nav>
        <SignOutButton redirectUrl="/sign-in"><button className="ghost">Sign out</button></SignOutButton>
      </header>
      <main className="container">{children}</main>
    </div>
  )
}
