import { cookieOptions, issueSession } from '../../_lib/auth.js';

export async function onRequestPost({ request, env }) {
  const adminUser = env.ADMIN_USER || 'admin';
  const adminPassword = env.ADMIN_PASSWORD || 'admin';
  const sessionSecret = env.SESSION_SECRET || 'dev-session-secret-change-me';

  const body = await request.json().catch(() => null);
  const username = String(body?.username || '').trim();
  const password = String(body?.password || '');

  if (username !== adminUser || password !== adminPassword) {
    return Response.json({ ok: false, error: 'Identifiants incorrects.' }, { status: 401 });
  }

  const token = await issueSession(username, sessionSecret);
  return Response.json(
    { ok: true },
    {
      headers: {
        'Set-Cookie': cookieOptions(request, token)
      }
    }
  );
}
