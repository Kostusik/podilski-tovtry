import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Подільські Товтри - Природне диво України',
  description: 'Відкрийте унікальну красу Подільських Товтр - геологічного феномена України. Туристичні маршрути, галерея, інформація про заповідник.',
  keywords: 'Подільські Товтри, Україна, природа, туризм, заповідник, геологія',
  authors: [{ name: 'Podilski Tovtry' }],
  openGraph: {
    title: 'Подільські Товтри - Природне диво України',
    description: 'Відкрийте унікальну красу Подільських Товтр - геологічного феномена України',
    type: 'website',
    locale: 'uk_UA',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="uk">
      <body className={inter.className}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}


