import Link from 'next/link'
import Image from 'next/image'
import { getTranslations } from 'next-intl/server'
import type { Locale } from '@/types'
import { cjenikSumEur, getBundle, giftLine } from '@/lib/bundles-data'
import { formatEur } from '@/lib/prices'
import { nb } from '@/lib/shop'
import { IMAGE_RATIOS } from '@/lib/image-ratios'
import { Bow } from './Deco'

const PIECES = [
  { file: 'proteincokolada700g-v3', h: 98, left: 47, z: 0 },
  { file: 'isolimun-prednja-v3', h: 75, left: 22, z: 1 },
  { file: 'gelnaranca-prednja', h: 77, left: 0, z: 2 },
]

/** Blagdanska traka „Paket 1 kao poklon”. */
export async function GiftStrip({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: 'shop' })
  const tb = await getTranslations({ locale, namespace: 'bundles' })
  const bundle = getBundle('paket-1')!
  const option = bundle.options[0]
  return (
    <section className="holiday-only block-gap" aria-labelledby="poklon">
      <div className="plane-g on-dark grid items-center gap-x-9 gap-y-5 rounded-xl px-5 py-6 md:grid-cols-[20rem_1fr_auto] md:px-9">
        <div className="relative h-[13.4rem] w-full max-w-80" aria-hidden="true">
          {PIECES.map((p) => {
            const src = `/images/products-web/${p.file}.webp`
            const ratio = IMAGE_RATIOS[src]
            return (
              <Image
                key={p.file}
                src={src}
                alt=""
                width={Math.round(500 * ratio)}
                height={500}
                quality={90}
                sizes="150px"
                className="absolute bottom-0 w-auto max-w-none drop-shadow-[0_8px_8px_rgb(0_0_0/0.4)]"
                style={{ height: `${p.h}%`, left: `${p.left}%`, zIndex: p.z, aspectRatio: String(ratio) }}
              />
            )
          })}
          <Bow className="absolute -bottom-3 left-[62%] z-10 w-26" />
        </div>
        <div>
          <h2 id="poklon" className="h2">{t('asGift', { name: bundle.name[locale] })}</h2>
          <p className="mt-2">{nb(bundle.tagline[locale])}. {tb('gift')}: {giftLine(option, locale)}.</p>
        </div>
        <div>
          <p className="tabular text-[2rem] font-semibold leading-tight">{formatEur(option.priceEur, locale)}</p>
          <p className="t-small tabular">{t('separately', { price: formatEur(cjenikSumEur(option), locale) })}</p>
          <Link href={`${locale === 'hr' ? '' : `/${locale}`}/paketi/paket-1`} className="btn mt-3 w-full">{tb('cta')}</Link>
        </div>
      </div>
    </section>
  )
}
