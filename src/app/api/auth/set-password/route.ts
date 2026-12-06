import { NextResponse } from 'next/server';
import { verifyPasswordSetToken } from '@/lib/auth';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const token = searchParams.get('token');
  const payload = verifyPasswordSetToken(token);

  if (!payload) {
    return NextResponse.json(
      { valid: false, error: 'This password setup link is invalid or expired.' },
      { status: 400 }
    );
  }

  return NextResponse.json({
    valid: true,
    email: payload.email,
    name: payload.name,
    role: payload.role,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const token = typeof body?.token === 'string' ? body.token : '';
    const password = typeof body?.password === 'string' ? body.password : '';

    const payload = verifyPasswordSetToken(token);
    if (!payload) {
      return NextResponse.json(
        { error: 'This password setup link is invalid or expired.' },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: 'Password must be at least 6 characters.' },
        { status: 400 }
      );
    }

    return NextResponse.json({
      ok: true,
      email: payload.email,
      name: payload.name,
      role: payload.role,
    });
  } catch {
    return NextResponse.json(
      { error: 'Unable to set password right now.' },
      { status: 400 }
    );
  }
}
