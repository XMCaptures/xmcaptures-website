// GitHub OAuth callback. Popup mode: post token to opener (Decap protocol).
// Redirect mode: send browser back to /edit with token in hash fragment (cleared by editor).
function cookies(request){
  const out={};
  (request.headers.get('cookie')||'').split(';').forEach(p=>{const i=p.indexOf('=');if(i>0)out[p.slice(0,i).trim()]=decodeURIComponent(p.slice(i+1).trim());});
  return out;
}
export async function onRequestGet({request, env}) {
  const url = new URL(request.url);
  const c = cookies(request);
  const mode = c.xm_oauth_mode === 'redirect' ? 'redirect' : 'popup';
  let ret = c.xm_oauth_return || '/edit';
  if (!['/edit','/edit/'].includes(ret)) ret = '/edit';
  const clear = ['xm_oauth_state','xm_oauth_mode','xm_oauth_return'].map(n=>`${n}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax`);
  const fail = (msg)=>{
    if (mode==='redirect'){
      const h=new Headers({Location:`${url.origin}${ret}#error=${encodeURIComponent(msg)}`});
      clear.forEach(v=>h.append('Set-Cookie',v));
      return new Response(null,{status:302,headers:h});
    }
    const m=`authorization:github:error:${JSON.stringify({error:msg})}`;
    return new Response(`<!doctype html><p>Login failed: ${msg}</p><p><a href="/edit">Back to editor</a></p><script>(function(){function send(e){if(window.opener)window.opener.postMessage(${JSON.stringify(m)},e.origin);window.removeEventListener('message',send)}window.addEventListener('message',send);if(window.opener)window.opener.postMessage('authorizing:github','*')})()</script>`,{headers:{'content-type':'text/html'}});
  };
  const code = url.searchParams.get('code');
  const state = url.searchParams.get('state');
  if (url.searchParams.get('error')) return fail(url.searchParams.get('error_description')||url.searchParams.get('error'));
  if (!code) return fail('No code returned from GitHub. Tap Login again.');
  if (!c.xm_oauth_state || !state || state !== c.xm_oauth_state) return fail('Login session expired. Tap Login again.');
  if (!env.GITHUB_OAUTH_CLIENT_ID || !env.GITHUB_OAUTH_CLIENT_SECRET) return fail('OAuth not configured yet.');
  let data;
  try{
    const r = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST', headers: {'content-type':'application/json', accept:'application/json'},
      body: JSON.stringify({client_id: env.GITHUB_OAUTH_CLIENT_ID, client_secret: env.GITHUB_OAUTH_CLIENT_SECRET, code, redirect_uri:`${url.origin}/api/callback`})
    });
    data = await r.json();
  }catch(e){ return fail('Could not reach GitHub. Try again.'); }
  if (!data.access_token) return fail(data.error_description || data.error || 'GitHub did not return a token.');
  if (mode==='redirect'){
    const h=new Headers({Location:`${url.origin}${ret}#token=${encodeURIComponent(data.access_token)}`});
    clear.forEach(v=>h.append('Set-Cookie',v));
    h.set('Referrer-Policy','no-referrer');
    h.set('Cache-Control','no-store');
    return new Response(null,{status:302,headers:h});
  }
  const msg = `authorization:github:success:${JSON.stringify({token:data.access_token, provider:'github'})}`;
  const h=new Headers({'content-type':'text/html','Cache-Control':'no-store'});
  clear.forEach(v=>h.append('Set-Cookie',v));
  return new Response(`<!doctype html><script>(function(){function send(e){window.opener.postMessage(${JSON.stringify(msg)}, e.origin);window.removeEventListener('message',send)}window.addEventListener('message',send);window.opener.postMessage('authorizing:github','*')})()</script>`, {headers:h});
}
