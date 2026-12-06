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
    'Every health policy decision on public record. See what changed, what it means, and what to do next.',
  openGraph: {
    title:
      'OpenPolicy - Track Health Commitments. Measure Real Progress. Demand Accountability.',
    description:
      'Every health policy decision on public record. See what changed, what it means, and what to do next.',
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
      'Every health policy decision on public record. See what changed, what it means, and what to do next.',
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
