import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title:
    'OpenPolicy - Track Health Commitments. Measure Real Progress. Demand Accountability.',
  description:
    'OpenPolicy helps organizations track legislation, understand regulatory changes, and act on policy developments with AI-powered insights.',
  openGraph: {
    title:
      'OpenPolicy - Track Health Commitments. Measure Real Progress. Demand Accountability.',
    description:
      'Track legislation, understand regulatory changes, and act on policy developments with AI-powered insights.',
    images: [
      {
        url: 'https://bolt.new/static/og_default.png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title:
      'OpenPolicy - Track Health Commitments. Measure Real Progress. Demand Accountability.',
    description:
      'Track legislation, understand regulatory changes, and act on policy developments with AI-powered insights.',
    images: [
      {
        url: 'https://bolt.new/static/og_default.png',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
