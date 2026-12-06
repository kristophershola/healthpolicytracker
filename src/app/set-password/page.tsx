'use client';

import { Suspense, useEffect, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CircleCheck, Loader2, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface InviteInfo {
  email: string;
  name: string;
  role: string;
}

function SetPasswordForm() {
  const searchParams = useSearchParams();
  const token = searchParams.get('token') || '';

  const [checking, setChecking] = useState(true);
  const [invite, setInvite] = useState<InviteInfo | null>(null);
  const [tokenError, setTokenError] = useState('');

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    let active = true;
    async function verify() {
      if (!token) {
        setTokenError('This password setup link is missing or invalid.');
        setChecking(false);
        return;
      }
      try {
        const res = await fetch(
          `/api/auth/set-password?token=${encodeURIComponent(token)}`
        );
        const data = await res.json();
        if (!active) return;
        if (!res.ok || !data?.valid) {
          setTokenError(
            data?.error || 'This password setup link is invalid or expired.'
          );
        } else {
          setInvite({
            email: data.email,
            name: data.name,
            role: data.role,
          });
        }
      } catch {
        if (active) {
          setTokenError('Unable to verify password setup link.');
        }
      } finally {
        if (active) setChecking(false);
      }
    }
    verify();
    return () => {
      active = false;
    };
  }, [token]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError('');

    if (password.length < 6) {
      setSubmitError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setSubmitError('Passwords do not match.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/auth/set-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setSubmitError(data?.error || 'Unable to set password.');
        setIsSubmitting(false);
        return;
      }
      setCompleted(true);
    } catch {
      setSubmitError('Unable to set password right now. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <div className="hidden lg:flex lg:w-1/2 bg-black text-white p-12 flex-col justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
            <Shield className="w-5 h-5 text-black" />
          </div>
          <span className="font-semibold text-xl">OpenPolicy</span>
        </div>

        <div className="space-y-6">
          <h1 className="text-4xl font-semibold leading-tight">
            Activate your account
          </h1>
          <p className="text-gray-400 text-lg">
            Set a secure password to start tracking health policy commitments
            and accountability updates.
          </p>
        </div>

        <p className="text-gray-500 text-sm">
          2024 OpenPolicy. All rights reserved.
        </p>
      </div>

      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center">
            <div className="lg:hidden flex items-center gap-2 justify-center mb-8">
              <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <span className="font-semibold text-xl">OpenPolicy</span>
            </div>
            <h2 className="text-2xl font-semibold">Set your password</h2>
            {invite && (
              <p className="text-gray-600 mt-2 text-sm">
                {invite.name} ({invite.email}) · {invite.role}
              </p>
            )}
          </div>

          {checking ? (
            <div className="flex items-center justify-center py-8 text-gray-500 gap-2 text-sm">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Verifying invitation link...</span>
            </div>
          ) : tokenError ? (
            <div className="space-y-6">
              <div className="p-4 bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg">
                {tokenError}
              </div>
              <Button
                asChild
                className="w-full h-12 bg-black hover:bg-gray-800 rounded-lg"
              >
                <Link href="/login">Back to Sign in</Link>
              </Button>
            </div>
          ) : completed ? (
            <div className="space-y-6 text-center">
              <div className="p-5 bg-green-50 border border-green-200 rounded-xl space-y-2">
                <CircleCheck className="w-8 h-8 text-green-600 mx-auto" />
                <p className="text-sm font-semibold text-gray-900">
                  Password set successfully
                </p>
                <p className="text-xs text-gray-600">
                  Your account ({invite?.email}) is now active. You can sign in
                  with your new password.
                </p>
              </div>
              <Button
                asChild
                className="w-full h-12 bg-black hover:bg-gray-800 rounded-lg"
              >
                <Link href="/login">Continue to Sign in</Link>
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {submitError && (
                <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg">
                  {submitError}
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="new-password">New Password</Label>
                <Input
                  id="new-password"
                  type="password"
                  placeholder="Enter a strong password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="h-12"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirm-password">Confirm Password</Label>
                <Input
                  id="confirm-password"
                  type="password"
                  placeholder="Re-enter your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  className="h-12"
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-12 bg-black hover:bg-gray-800 rounded-lg"
              >
                {isSubmitting ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  'Set password'
                )}
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default function SetPasswordPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <Loader2 className="w-5 h-5 animate-spin text-gray-500" />
        </div>
      }
    >
      <SetPasswordForm />
    </Suspense>
  );
}
