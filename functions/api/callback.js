/**
 * Cloudflare Pages Function: GET /api/callback
 * Exchanges the GitHub OAuth code for an access token and returns it to Decap CMS.
 */
function renderCallbackHtml(status, content, expectedOrigin) {
  const serializedContent = JSON.stringify(content).replace(/</g, '\\u003c');
  const serializedOrigin = JSON.stringify(expectedOrigin);

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Authorizing...</title>
  </head>
  <body>
    <script>
      (function () {
        var expectedOrigin = ${serializedOrigin};
        function receiveMessage(event) {
          if (event.origin !== expectedOrigin) return;
          window.opener.postMessage(
            'authorization:github:${status}:' + JSON.stringify(${serializedContent}),
            event.origin
          );
          window.removeEventListener('message', receiveMessage, false);
          window.close();
        }
        window.addEventListener('message', receiveMessage, false);
        window.opener.postMessage('authorizing:github', expectedOrigin);
      })();
    </script>
  </body>
</html>`;
}

function getCookie(cookieHeader, name) {
  if (!cookieHeader) return null;
  const match = cookieHeader
    .split(';')
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${name}=`));
  return match ? match.slice(name.length + 1) : null;
}

export async function onRequestGet(context) {
  const { request, env } = context;
  const clientId = env.GITHUB_CLIENT_ID;
  const clientSecret = env.GITHUB_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    return new Response('Missing GitHub OAuth environment variables.', {
      status: 500,
    });
  }

  const url = new URL(request.url);
  const code = url.searchParams.get('code');
  const state = url.searchParams.get('state');
  const storedState = getCookie(request.headers.get('Cookie'), 'decap_oauth_state');

  const clearCookie =
    'decap_oauth_state=; HttpOnly; Secure; SameSite=Lax; Path=/api/callback; Max-Age=0';

  if (!code || !state || !storedState || state !== storedState) {
    return new Response(
      renderCallbackHtml('error', { message: 'Invalid OAuth state or missing code.' }, url.origin),
      {
        status: 400,
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'Set-Cookie': clearCookie,
        },
      }
    );
  }

  const tokenResponse = await fetch('https://github.com/login/oauth/access_token', {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      'User-Agent': 'HyperFuze-Decap-OAuth',
    },
    body: JSON.stringify({
      client_id: clientId,
      client_secret: clientSecret,
      code,
    }),
  });

  const data = await tokenResponse.json();

  if (!tokenResponse.ok || data.error || !data.access_token) {
    return new Response(
      renderCallbackHtml(
        'error',
        { message: data.error_description || data.error || 'OAuth token exchange failed.' },
        url.origin
      ),
      {
        status: 400,
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'Set-Cookie': clearCookie,
        },
      }
    );
  }

  return new Response(
    renderCallbackHtml(
      'success',
      { token: data.access_token, provider: 'github' },
      url.origin
    ),
    {
      status: 200,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Set-Cookie': clearCookie,
      },
    }
  );
}
