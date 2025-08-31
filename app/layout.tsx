import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Beloop Dynamic - AI Agents, Contract Jobs & Software Development',
  description: 'Transform your business with Beloop Dynamic. We build AI agents, find top freelancers, automate processes, and develop cutting-edge software solutions. Premium quality at competitive prices.',
  keywords: 'AI agents, contract jobs, freelancers, software development, business automation, blockchain, smart contracts, web development, mobile apps',
  authors: [{ name: 'Beloop Dynamic' }],
  creator: 'Beloop Dynamic',
  publisher: 'Beloop Dynamic',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://beloopdynamic.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Beloop Dynamic - AI Agents, Contract Jobs & Software Development',
    description: 'Transform your business with Beloop Dynamic. We build AI agents, find top freelancers, automate processes, and develop cutting-edge software solutions.',
    url: 'https://beloopdynamic.com',
    siteName: 'Beloop Dynamic',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Beloop Dynamic - Premium Software Solutions',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Beloop Dynamic - AI Agents, Contract Jobs & Software Development',
    description: 'Transform your business with Beloop Dynamic. We build AI agents, find top freelancers, automate processes, and develop cutting-edge software solutions.',
    images: ['/og-image.jpg'],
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
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#0ea5e9" />
        <meta name="msapplication-TileColor" content="#0ea5e9" />
      </head>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}
