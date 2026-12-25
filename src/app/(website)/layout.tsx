import type { Metadata } from 'next'
import { Amiri, Instrument_Sans, Newsreader } from 'next/font/google'
import type { ReactNode } from 'react'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { RevealObserver } from '@/components/RevealObserver.client'
import { getSite } from '@/lib/content'
import { plainText } from '@/lib/phrases'
import './globals.css'

const serif = Newsreader({ subsets: ['latin'], axes: ['opsz'], variable: '--font-newsreader' })
const sans = Instrument_Sans({ subsets: ['latin'], variable: '--font-instrument' })
const arabic = Amiri({ subsets: ['arabic'], weight: '400', variable: '--font-amiri', preload: false })

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite()
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3100'),
    title: { default: plainText(site.name), template: `%s | ${plainText(site.shortName)}` },
    description: plainText(site.description),
    // Pratinjau di GitHub Pages jangan bersaing dengan situs resmi di mesin pencari.
    ...(process.env.GITHUB_PAGES === 'true' && { robots: { index: false, follow: false } }),
  }
}

export default function WebsiteLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id" className={`${serif.variable} ${sans.variable} ${arabic.variable}`}>
      <body>
        <a href="#isi" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-gold focus:px-4 focus:py-3">
          Langsung ke isi
        </a>
        <Header />
        <main id="isi">{children}</main>
        <Footer />
        <RevealObserver />
      </body>
    </html>
  )
}
