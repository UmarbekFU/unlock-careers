import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Careers at UNLOCK Admissions | Help Students Reach Top Universities',
  description:
    'Join UNLOCK Admissions and help ambitious students get into top universities worldwide. Remote mentoring positions available for students at top 20 universities.',
  keywords: [
    'education consulting jobs',
    'university admissions mentor',
    'remote education jobs',
    'college counselor',
    'UNLOCK Admissions careers',
    'university application help',
    'education consulting Uzbekistan',
  ],
  authors: [{ name: 'UNLOCK Admissions' }],
  creator: 'UNLOCK Admissions',
  publisher: 'UNLOCK Admissions',
  metadataBase: new URL('https://unlockadmissions.uz'),
  alternates: {
    canonical: '/careers',
  },
  openGraph: {
    title: 'Careers at UNLOCK Admissions | Help Students Reach Top Universities',
    description:
      'Join UNLOCK Admissions and help ambitious students get into top universities worldwide. Remote mentoring positions available.',
    url: 'https://unlockadmissions.uz/careers',
    siteName: 'UNLOCK Admissions',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'UNLOCK Admissions Careers',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Careers at UNLOCK Admissions',
    description:
      'Help students unlock their potential. Join our team of mentors from top universities.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* Organization Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'UNLOCK Admissions',
              url: 'https://unlockadmissions.uz',
              logo: 'https://unlockadmissions.uz/logo.png',
              description:
                'Education consulting company helping students get into top universities worldwide',
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Tashkent',
                addressCountry: 'UZ',
              },
              foundingDate: '2022',
              sameAs: ['https://t.me/jurat1'],
            }),
          }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
