import type { NextConfig } from 'next'
import { initOpenNextCloudflareForDev } from '@opennextjs/cloudflare'

// getlunova.uk forwards to the app. /api is left alone so webhooks sent there keep working.
const toApp = { has: [{ type: 'host' as const, value: 'getlunova.uk' }], permanent: false }

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: '/', destination: 'https://app.getlunova.uk/dashboard', ...toApp },
      { source: '/:path((?!api/|_next/).+)', destination: 'https://app.getlunova.uk/:path', ...toApp },
    ]
  },
}

initOpenNextCloudflareForDev()

export default nextConfig
