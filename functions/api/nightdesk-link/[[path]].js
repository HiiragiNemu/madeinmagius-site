// A fixed second ingress for networks where the workers.dev host is
// unreachable. No cookies, query parameters, arbitrary URLs or HTTP proxy.
const origins = new Set(['https://madeinmagius-site.pages.dev','https://hiiraginemu.github.io'])
const legacy = 'https://nightdesk-bridge-0811.crynetsystemscell.workers.dev'
const primary = 'https://nightdesk-bridge.senamikoto.workers.dev'
export async function onRequest({request}) {
  const url = new URL(request.url)
  const origin = request.headers.get('Origin')
  if (request.method !== 'GET' || !origins.has(origin)) return new Response(null,{status:403})
  if (request.headers.get('Upgrade')?.toLowerCase() !== 'websocket') return new Response(null,{status:426})
  const path = /^\/api\/nightdesk-link\/(v[12])(\/[0-9a-f]{64}\/[hg])$/.exec(url.pathname)
  if (!path || url.search) return new Response(null,{status:404})
  try {
    // Keep v1 for 0.8.11 and mixed-version pairs. Both Workers speak v1.
    const destination = path[1]==='v2' ? primary : legacy
    const response = await fetch(destination+'/v1'+path[2], {
      headers:{Upgrade:'websocket',Origin:origin},redirect:'manual'
    })
    if (response.status===101 && response.webSocket) return response
    return new Response(null,{status:502})
  } catch {
    return new Response(null,{status:503})
  }
}
