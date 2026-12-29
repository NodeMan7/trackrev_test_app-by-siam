type Decorate = (url: string) => string

export const afterAuth = (push: (url: string) => void) =>
  ({ session, decorateUrl }: { session: { currentTask?: unknown } | null; decorateUrl: Decorate }) => {
    if (session?.currentTask) return
    const url = decorateUrl('/dashboard')
    if (url.startsWith('http')) window.location.href = url
    else push(url)
  }
