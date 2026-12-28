/**
 * Cloudflare Pages Function: GET /api/auth
 * Starts the GitHub OAuth flow for Decap CMS.
 *
 * Required Cloudflare Pages environment variables:
 * - GITHUB_CLIENT_ID
 * - GITHUB_CLIENT_SECRET
 */
export async function onRequestGet(context) {
  const { request, env } = context;
  const clientId = env.GITHUB_CLIENT_ID;

  if (!clientId) {
    return new Response('Missing GITHUB_CLIENT_ID environment variable.', {
      status: 500,
    });
  }

  const url = new URL(request.url);
  const scope = url.searchParams.get('scope') || 'repo,user';

  const stateBytes = new Uint8Array(16);
  crypto.getRandomValues(stateBytes);
  const state = Array.from(stateBytes, (b) => b.toString(16).padStart(2, '0')).join('');

  const redirectUri = `${url.origin}/api/callback`;
  const githubAuthUrl = new URL('https://github.com/login/oauth/authorize');
  githubAuthUrl.searchParams.set('client_id', clientId);
  githubAuthUrl.searchParams.set('redirect_uri', redirectUri);
  githubAuthUrl.searchParams.set('scope', scope);
  githubAuthUrl.searchParams.set('state', state);

  const headers = new Headers({
    Location: githubAuthUrl.toString(),
    'Set-Cookie': `decap_oauth_state=${state}; HttpOnly; Secure; SameSite=Lax; Path=/api/callback; Max-Age=600`,
  });

  return new Response(null, { status: 302, headers });
}
