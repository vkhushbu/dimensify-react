import { Inter, Figtree } from "next/font/google";
import "./../styles/fonts.css";
import "./../styles/bootstrap-utilities.min.css";
import "./../styles/globals.css";
import { Metadata } from 'next';
import { Suspense } from 'react';
import ClientLayout from './client-layout';

const interFont = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const figtreeFont = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: 'Dimensify - AI-Powered 3D Model Generation',
  description: 'Transform your ideas into stunning 3D models with AI. Generate, edit, and share 3D models instantly.',
  openGraph: {
    title: 'Dimensify - AI-Powered 3D Model Generation',
    description: 'Transform your ideas into stunning 3D models with AI. Generate, edit, and share 3D models instantly.',
    url: 'https://dimensify.ai',
    siteName: 'Dimensify',
    images: [
      {
        url: '/images/og-image.jpg', // Update to use absolute path
        width: 1200,
        height: 630,
        alt: 'Dimensify - AI-Powered 3D Model Generation',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  other: {
    'og:image': 'https://dimensify.ai/images/og-image.jpg', // Add explicit og:image
    'image': 'https://dimensify.ai/images/og-image.jpg', // Add standard image meta
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dimensify - AI-Powered 3D Model Generation',
    description: 'Transform your ideas into stunning 3D models with AI. Generate, edit, and share 3D models instantly.',
    images: ['https://dimensify.ai/images/og-image.jpg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${interFont.variable} ${figtreeFont.variable}`}>
      <body>
        <Suspense>
          <ClientLayout>{children}</ClientLayout>
        </Suspense>
      </body>
    </html>
  );
}