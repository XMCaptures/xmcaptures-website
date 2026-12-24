// GitHub OAuth start (Cloudflare Pages Function).
// Modes: default popup (Decap /admin), ?mode=redirect&return=/edit same-tab (visual editor, iPhone-safe).
// Requires Pages env vars: GITHUB_OAUTH_CLIENT_ID, GITHUB_OAUTH_CLIENT_SECRET (secret, never in repo).
export async function onRequestGet({request, env}) {
  if (!env.GITHUB_OAUTH_CLIENT_ID) return new Response('OAuth not configured yet. See README.', {status: 501});
  const url = new URL(request.url);
  const mode = url.searchParams.get('mode') === 'redirect' ? 'redirect' : 'popup';
  let ret = url.searchParams.get('return') || '/edit';
  if (!['/edit','/edit/'].includes(ret)) ret = '/edit';
  const state = crypto.randomUUID().replace(/-/g,'') + crypto.randomUUID().replace(/-/g,'');
  const redirect = `${url.origin}/api/callback`;
  const auth = `https://github.com/login/oauth/authorize?client_id=${encodeURIComponent(env.GITHUB_OAUTH_CLIENT_ID)}&redirect_uri=${encodeURIComponent(redirect)}&scope=repo,user&state=${state}`;
  const cookie = (n,v)=>`${n}=${encodeURIComponent(v)}; Path=/; Max-Age=600; HttpOnly; Secure; SameSite=Lax`;
  const headers = new Headers({Location: auth});
  headers.append('Set-Cookie', cookie('xm_oauth_state', state));
  headers.append('Set-Cookie', cookie('xm_oauth_mode', mode));
  headers.append('Set-Cookie', cookie('xm_oauth_return', ret));
  return new Response(null, {status: 302, headers});
}
