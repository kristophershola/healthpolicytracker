import crypto from 'crypto';

export const SESSION_COOKIE_NAME = 'hpt_admin_session';

export const ADMIN_USER = {
  email: 'admin@ismph.org',
  name: 'ISMPH Admin',
  role: 'Administrator',
  organization: 'ISMPH',
} as const;

const ADMIN_PASSWORD = 'admin';
const SESSION_SECRET =
  process.env.AUTH_SECRET || 'hpt-ismph-admin-session-secret-v1';

export function verifyCredentials(email: string, password: string): boolean {
  return (
    email.trim().toLowerCase() === ADMIN_USER.email &&
    password === ADMIN_PASSWORD
  );
}

export function createSessionToken(email: string): string {
  const payload = Buffer.from(
    JSON.stringify({ email, role: 'admin', iat: Date.now() })
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');
  return `${payload}.${sig}`;
}

export function verifySessionToken(
  token: string | undefined
): typeof ADMIN_USER | null {
  if (!token) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;

  const [payload, sig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');

  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (
    sigBuf.length !== expectedBuf.length ||
    !crypto.timingSafeEqual(sigBuf, expectedBuf)
  ) {
    return null;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(payload, 'base64url').toString('utf8')
    );
    if (parsed?.email === ADMIN_USER.email) {
      return ADMIN_USER;
    }
    return null;
  } catch {
    return null;
  }
}
