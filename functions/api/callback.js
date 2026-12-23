// Decap CMS GitHub OAuth callback. Exchanges code, posts token to opener (Decap protocol).
export async function onRequestGet({request, env}) {
  const code = new URL(request.url).searchParams.get('code');
  if (!code || !env.GITHUB_OAUTH_CLIENT_ID || !env.GITHUB_OAUTH_CLIENT_SECRET)
    return new Response('OAuth not configured yet. See README.', {status: 501});
  const r = await fetch('https://github.com/login/oauth/access_token', {
    method: 'POST', headers: {'content-type':'application/json', accept:'application/json'},
    body: JSON.stringify({client_id: env.GITHUB_OAUTH_CLIENT_ID, client_secret: env.GITHUB_OAUTH_CLIENT_SECRET, code})
  });
  const data = await r.json();
  const msg = data.access_token
    ? `authorization:github:success:${JSON.stringify({token:data.access_token, provider:'github'})}`
    : `authorization:github:error:${JSON.stringify(data)}`;
  return new Response(`<!doctype html><script>(function(){function send(e){window.opener.postMessage(${JSON.stringify(msg)}, e.origin);window.removeEventListener('message',send)}window.addEventListener('message',send);window.opener.postMessage('authorizing:github','*')})()</script>`, {headers:{'content-type':'text/html'}});
}
