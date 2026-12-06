import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import {
  SESSION_COOKIE_NAME,
  createPasswordSetToken,
  verifySessionToken,
} from '@/lib/auth';

export async function POST(request: Request) {
  const token = cookies().get(SESSION_COOKIE_NAME)?.value;
  const admin = verifySessionToken(token);

  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const email =
      typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';
    const name = typeof body?.name === 'string' ? body.name.trim() : '';
    const role = body?.role === 'Superuser' ? 'Superuser' : 'Standard User';

    if (!email || !name) {
      return NextResponse.json(
        { error: 'Name and email are required.' },
        { status: 400 }
      );
    }

    const inviteToken = createPasswordSetToken(email, name, role);
    const origin =
      request.headers.get('origin') ||
      (request.headers.get('host')
        ? `https://${request.headers.get('host')}`
        : 'https://healthpolicytracker.vercel.app');
    const setPasswordUrl = `${origin}/set-password?token=${encodeURIComponent(
      inviteToken
    )}`;

    const resendApiKey = process.env.RESEND_API_KEY;
    const fromEmail =
      process.env.EMAIL_FROM || 'Health Policy Tracker <onboarding@resend.dev>';

    if (resendApiKey) {
      const emailRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [email],
          subject: 'Set your password for Health Policy Tracker',
          html: `
            <div style="font-family: Inter, -apple-system, BlinkMacSystemFont, sans-serif; max-width: 520px; margin: 0 auto; padding: 32px 24px; color: #111827;">
              <h2 style="font-size: 20px; font-weight: 600; margin: 0 0 12px;">Welcome to Health Policy Tracker</h2>
              <p style="font-size: 14px; line-height: 1.6; color: #4b5563; margin: 0 0 20px;">
                Hi ${name}, you have been invited to join Health Policy Tracker as a <strong>${role}</strong>. Click the button below to set your password and activate your account.
              </p>
              <a href="${setPasswordUrl}" style="display: inline-block; background: #000000; color: #ffffff; text-decoration: none; font-size: 14px; font-weight: 500; padding: 12px 24px; border-radius: 8px;">
                Set Your Password
              </a>
              <p style="font-size: 12px; color: #6b7280; margin-top: 24px;">
                This link expires in 48 hours. If you did not expect this invitation, you can ignore this email.
              </p>
            </div>
          `,
        }),
      });

      if (emailRes.ok) {
        return NextResponse.json({
          ok: true,
          emailSent: true,
          setPasswordUrl,
          message: `Password setup link emailed to ${email}.`,
        });
      }
    }

    return NextResponse.json({
      ok: true,
      emailSent: false,
      setPasswordUrl,
      message: `Password setup link generated for ${email}. Configure RESEND_API_KEY in Vercel to send emails automatically, or copy and share the link below.`,
    });
  } catch {
    return NextResponse.json(
      { error: 'Failed to generate password setup link.' },
      { status: 500 }
    );
  }
}
