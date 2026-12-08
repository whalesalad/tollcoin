// All markup passed to reply is fixed copy or a validated UUID.
function reply(title, body, status=200, extra={}) {
  return new Response(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${title} — Tollcoin</title><link rel="stylesheet" href="/style.css"></head><body><main class="frame reply"><p class="kicker">Tollcoin · Project updates</p><h1>${title}</h1>${body}<p><a href="/">Back to Tollcoin</a></p></main></body></html>`,{status,headers:{
    'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','Referrer-Policy':'strict-origin','X-Content-Type-Options':'nosniff',
    'Content-Security-Policy':"default-src 'none'; style-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",...extra
  }});
}
const saved=()=>reply('Thanks for your interest','<p>Your signup request is in. We’ll be in touch when there’s project news.</p>');
const invalid=()=>reply('Check your email address','<p>Please enter a valid email address in the <a href="/#updates">signup form</a>.</p>',400);
const invalidKey=()=>reply('This link is incomplete','<p>Open the unsubscribe link in your Tollcoin update.</p>',400);
const uuid = /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/;
async function fields(request) {
  const reader=request.body?.getReader();
  if (!reader) return new URLSearchParams();
  const decoder=new TextDecoder(); let text='', bytes=0;
  for (;;) {
    const {done,value}=await reader.read();
    if(done) return new URLSearchParams(text+decoder.decode());
    if((bytes+=value.length)>4096){await reader.cancel();return null;}
    text+=decoder.decode(value,{stream:true});
  }
}
export default {async fetch(request,env){
  const {origin,pathname,searchParams}=new URL(request.url);
  const leave=pathname==='/updates/leave';
  if(!leave && pathname!=='/updates/join')return env.ASSETS.fetch(request);
  if(leave && request.method==='GET'){
    const key=searchParams.get('key') || '';
    if(!uuid.test(key))return invalidKey();
    return reply('Leave the updates list',`<p>Remove your address from the Tollcoin project updates list.</p><form method="post" action="/updates/leave"><input type="hidden" name="key" value="${key}"><button>Unsubscribe</button></form>`);
  }
  if(request.method!=='POST')return reply('Method not supported','<p>Use the <a href="/#updates">signup form</a>.</p>',405,{Allow:leave?'GET, POST':'POST'});
  if(request.headers.has('Origin') && request.headers.get('Origin')!==origin)return reply('Request declined','<p>Please use the form on tollcoin.org.</p>',403);
  if(request.headers.get('Content-Type')?.split(';')[0].trim()!=='application/x-www-form-urlencoded')return reply('Unsupported form','<p>Please submit the website form.</p>',415);
  try {
    const {success}=await env.SIGNUP_LIMIT.limit({key:'tollcoin-updates:'+ (request.headers.get('CF-Connecting-IP') || 'local')});
    if(!success)return reply('Please try again shortly','<p>There have been several requests from this connection. Try again in a minute.</p>',429,{'Retry-After':'60'});
    const data=await fields(request);
    if(!data)return reply('Form too large','<p>Please use the website form.</p>',413);
    if(leave){
      const key=data.get('key') || '';
      if(!uuid.test(key))return invalidKey();
      await env.UPDATES_DB.prepare('DELETE FROM subscribers WHERE leave_key = ?').bind(key).run();
      return reply('You’re unsubscribed','<p>This address is off the updates list.</p>');
    }
    if(data.get('website'))return saved();
    const email=(data.get('email') || '').trim();
    if(email.length>254 || !/^[^\s@\x00-\x1f\x7f]+@[^\s@\x00-\x1f\x7f]+\.[^\s@\x00-\x1f\x7f]+$/.test(email))return invalid();
    await env.UPDATES_DB.prepare('INSERT INTO subscribers (email, consent_version, leave_key) VALUES (?, ?, ?) ON CONFLICT(email) DO NOTHING').bind(email,'project-updates-v1',crypto.randomUUID()).run();
    return saved();
  } catch {
    return reply('Please try again','<p>We couldn’t complete your request. Please try again in a few minutes.</p>',503,{'Retry-After':'60'});
  }
}};
