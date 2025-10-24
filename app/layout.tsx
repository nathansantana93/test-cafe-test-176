import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'Test Cafe - Best Coffee in Town',
  description: 'Experience the warmth and comfort of Test Cafe. Serving the finest coffee and delicious treats in a cozy, welcoming atmosphere.',
  keywords: ['coffee', 'cafe', 'coffee shop', 'espresso', 'best coffee'],
  authors: [{ name: 'Test Cafe' }],
  openGraph: {
    title: 'Test Cafe - Best Coffee in Town',
    description: 'Experience the warmth and comfort of Test Cafe. Serving the finest coffee and delicious treats.',
    url: 'https://testcafe.com',
    siteName: 'Test Cafe',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Test Cafe',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Test Cafe - Best Coffee in Town',
    description: 'Experience the warmth and comfort of Test Cafe.',
    images: ['https://images.unsplash.com/photo-1511920170033-f8396924c348?w=1200&h=630'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans flex flex-col min-h-screen`}>
        <Header />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
