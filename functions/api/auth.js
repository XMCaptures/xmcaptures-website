// Decap CMS GitHub OAuth start (Cloudflare Pages Function).
// Requires Pages env vars: GITHUB_OAUTH_CLIENT_ID, GITHUB_OAUTH_CLIENT_SECRET (secret, never in repo).
export async function onRequestGet({request, env}) {
  if (!env.GITHUB_OAUTH_CLIENT_ID) return new Response('OAuth not configured yet. See README.', {status: 501});
  const url = new URL(request.url);
  const redirect = `${url.origin}/api/callback`;
  const auth = `https://github.com/login/oauth/authorize?client_id=${env.GITHUB_OAUTH_CLIENT_ID}&redirect_uri=${encodeURIComponent(redirect)}&scope=repo,user`;
  return Response.redirect(auth, 302);
}
