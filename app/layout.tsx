import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { SiteHeader, SiteFooter } from '@/components/navigation/site-chrome';
import { SkipToContent } from '@/components/layout/skip-to-content';
import { Toaster } from '@/components/ui/toaster';
import { ClientTrackingWrapper } from '@/components/providers/client-tracking-wrapper';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL('https://aimphysiotherapy.ca'),
  title: 'Alberta Injury Management | Physiotherapy & Rehabilitation in Edmonton',
  description: 'AIM provides physiotherapy, WCB rehabilitation, MVA recovery, and return-to-work programs in Edmonton.',
  keywords: 'physiotherapy Edmonton, WCB rehabilitation Alberta, MVA recovery, injury management, return to work programs, workplace injury prevention',
  openGraph: {
    type: 'website',
    locale: 'en_CA',
    url: 'https://aimphysiotherapy.ca',
    siteName: 'Alberta Injury Management',
    title: 'Alberta Injury Management | Physiotherapy & Rehabilitation',
    description: 'Physiotherapy and injury management for work injuries, MVA recovery, and athletic performance in Edmonton.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Alberta Injury Management',
    description: 'Physiotherapy and injury management in Edmonton',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta
          name="facebook-domain-verification"
          content="lztsxmu0cux7kz81q0u3mspvxnc9pf"
        />
        {/* Patient-linked advertising/analytics egress is held, pending privacy review. No third-party tag bootstrap. */}
      </head>
      <body className={inter.className}>
        <ClientTrackingWrapper>
          <SkipToContent />
          <SiteHeader />
          <main id="main-content" className="min-h-screen">
            {children}
          </main>
          <SiteFooter />
          <Toaster />
        </ClientTrackingWrapper>
      </body>
    </html>
  );
}
