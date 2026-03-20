import type { Metadata, Viewport } from 'next'
import { instrumentSerif, inter, jetbrainsMono } from '@/lib/fonts'
import Cursor from '@/components/ui/Cursor'
import './globals.css'

export const metadata: Metadata = {
  title: 'COMPOUND — AI Product Studio',
  description: 'We design and build AI-native digital products. Models deprecate. Architecture compounds.',
  applicationName: 'COMPOUND',
  metadataBase: new URL('https://compound.studio'),
  manifest: '/site.webmanifest',
  alternates: {
    canonical: '/',
  },
  keywords: ['AI product studio', 'AI design', 'AI development', 'product design', 'Cologne', 'Germany'],
  authors: [{ name: 'COMPOUND' }],
  creator: 'COMPOUND',
  publisher: 'COMPOUND',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://compound.studio',
    siteName: 'COMPOUND',
    title: 'COMPOUND — AI Product Studio',
    description: 'We design and build AI-native digital products. Models deprecate. Architecture compounds.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'COMPOUND — AI Product Studio',
    description: 'We design and build AI-native digital products. Models deprecate. Architecture compounds.',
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
}

export const viewport: Viewport = {
  themeColor: '#0A0A08',
  width: 'device-width',
  initialScale: 1,
}

// JSON-LD structured data for Organization
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'COMPOUND',
  description: 'AI Product Studio that designs and builds AI-native digital products.',
  url: 'https://compound.studio',
  logo: 'https://compound.studio/favicon.svg',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Cologne',
    addressCountry: 'DE',
  },
  sameAs: [],
  foundingDate: '2024',
  slogan: 'Models deprecate. Architecture compounds.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased bg-ground text-text overflow-x-hidden">
        <Cursor />
        {children}
      </body>
    </html>
  )
}
