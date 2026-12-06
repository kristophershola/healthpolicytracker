import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Set Password - Health Policy Tracker',
  description:
    'Set your password to activate your Health Policy Tracker account.',
};

export default function SetPasswordLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
