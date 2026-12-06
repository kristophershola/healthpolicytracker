import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'OpenPolicy - AI-Powered Policy Intelligence',
  description:
    'Track legislation, understand regulatory changes, and receive real-time insights with AI-powered policy intelligence.',
};

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
