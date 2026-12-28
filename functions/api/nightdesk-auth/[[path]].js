// Public Pages hosts are the only web clients. No forwarding of cookies,
// user-controlled destinations or self-reported IP / gateway headers.
const allowed=new Set(['https://madeinmagius-site.pages.dev','https://hiiraginemu.github.io'])
const destination='https://nightdesk-identity.senamikoto.workers.dev/'
export async function onRequest({request,env}){
 const url=new URL(request.url)
 const origin=request.headers.get('Origin')
 const action=/^\/api\/nightdesk-auth\/(start|verify|read|save|logout|delete)$/.exec(url.pathname)?.[1]
 const headers={'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff',Vary:'Origin'}
 const fail=(status,error='invalid')=>Response.json({ok:false,error},{status,headers})
 if(url.origin!=='https://madeinmagius-site.pages.dev'||url.search||!action)return fail(404)
 if(!allowed.has(origin))return fail(403)
 headers['Access-Control-Allow-Origin']=origin
 if(request.method==='OPTIONS'){
  headers['Access-Control-Allow-Methods']='POST, OPTIONS'
  headers['Access-Control-Allow-Headers']='Content-Type, Authorization'
  headers['Access-Control-Max-Age']='600'
  return new Response(null,{status:204,headers})
 }
 if(request.method!=='POST')return fail(405)
 if(!/^application\/json(?:;|$)/i.test(request.headers.get('content-type')||''))return fail(415)
 const source=request.headers.get('CF-Connecting-IP')
 if(!source||!env.ND_MAIL_GATEWAY)return fail(503,'disabled')
 if(Number(request.headers.get('Content-Length'))>1024||!request.body)return fail(413)
 const reader=request.body.getReader(),raw=new Uint8Array(1024)
 let len=0
 try{
  for(;;){
   const {done,value}=await reader.read()
   if(done)break
   if(len+value.length>raw.length){await reader.cancel();return fail(413)}
   raw.set(value,len);len+=value.length
  }
  const h={'Content-Type':'application/json','X-Desk-Gateway':env.ND_MAIL_GATEWAY,'X-Desk-Source':source}
  if(!['start','verify'].includes(action)){
   const auth=request.headers.get('Authorization')||''
   if(!/^Bearer [a-f0-9]{64}$/.test(auth))return fail(401,'unauthorized')
   h.Authorization=auth
  }
  const r=await fetch(destination+action,{method:'POST',headers:h,body:raw.slice(0,len),redirect:'manual',signal:AbortSignal.timeout(12000)})
  if(!r.headers.get('content-type')?.includes('application/json'))return fail(503,'offline')
  return Response.json(await r.json(),{status:r.status,headers})
 }catch{return fail(503,'offline')}
}
