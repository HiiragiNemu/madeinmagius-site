// A fixed second ingress for networks where the workers.dev host is
// unreachable. No cookies, query parameters, arbitrary URLs or HTTP proxy.
const origins = new Set(['https://madeinmagius-site.pages.dev','https://hiiraginemu.github.io'])
const destination = 'https://nightdesk-bridge-0811.crynetsystemscell.workers.dev'
export async function onRequest({request}) {
  const url = new URL(request.url)
  const origin = request.headers.get('Origin')
  if (request.method !== 'GET' || !origins.has(origin)) return new Response(null,{status:403})
  if (request.headers.get('Upgrade')?.toLowerCase() !== 'websocket') return new Response(null,{status:426})
  const path = /^\/api\/nightdesk-link(\/v1\/[0-9a-f]{64}\/[hg])$/.exec(url.pathname)
  if (!path || url.search) return new Response(null,{status:404})
  try {
    const response = await fetch(destination+path[1], {
      headers:{Upgrade:'websocket',Origin:origin},redirect:'manual'
    })
    if (response.status===101 && response.webSocket) return response
    return new Response(null,{status:502})
  } catch {
    return new Response(null,{status:503})
  }
}
