import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'

const withNextIntl = createNextIntlPlugin('./src/features/i18n/request.ts')

// Trajna preusmjeravanja (301) za promijenjene adrese, za hr (bez prefiksa) i ostale jezike.
const LOCALE_PREFIXES = ['', '/en', '/de', '/sl', '/pl']
const MOVED: Array<[string, string]> = [
  ['/aktivnosti', '/dogadaji'],
  ['/sportasi', '/dogadaji'],
  ['/vodici/zasto-je-med-bolji-od-malto-dekstrina-na-maratonu', '/vodici/med-ili-energetski-gel'],
  ['/vodici/kako-sprijeciti-grceve-u-misicima-tijekom-ljetnih-voznji', '/vodici/sto-piti-na-ljetnoj-voznji'],
  ['/vodici/uloga-bjelancevina-i-meda-u-brzem-oporavku-nakon-treninga', '/vodici/protein-nakon-treninga'],
  ['/koliko-gelova-trebam', '/oporavak-nakon-treninga'],
  // paket izotonika sa shakerom zamijenjen je paketima (isti sadržaj: 2 izotonika + šejker)
  ['/proizvodi/honey-bee-power-izotonicki-napitak-paket-limun-naranca-shaker', '/paketi/paket-3'],
  // paketi od 15. 12. 2026.: stari nazivi vode na najsličniji novi paket (vidi OLD_BUNDLE_SLUGS)
  ['/paketi/mali-paket', '/paketi/paket-3'],
  ['/paketi/protein-paket', '/paketi/paket-2'],
  ['/paketi/srednji-paket', '/paketi/paket-2'],
  ['/paketi/gel-paket-30', '/paketi/paket-4'],
  ['/paketi/veliki-paket', '/paketi/paket-1'],
  ['/paketi/paket-iznenadenja', '/paketi/paket-1'],
]

const nextConfig: NextConfig = {
  async redirects() {
    return LOCALE_PREFIXES.flatMap((prefix) =>
      MOVED.map(([from, to]) => ({ source: `${prefix}${from}`, destination: `${prefix}${to}`, statusCode: 301 as const })),
    )
  },
  images: {
    // Dopuštene kvalitete za next/image. Cloudflare (OpenNext) odbija svaku kvalitetu koja nije na popisu,
    // pa se `quality={90}` na fotografijama proizvoda smije koristiti samo uz 90 na ovom popisu.
    qualities: [75, 90],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
      },
    ],
  },
}

export default withNextIntl(nextConfig)

import('@opennextjs/cloudflare').then(m => m.initOpenNextCloudflareForDev());
