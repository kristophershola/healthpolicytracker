import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Admin Dashboard - Health Policy Tracker',
  description:
    'ISMPH Admin Dashboard for managing health policy commitments, AI briefs, and partner accountability.',
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
