import Image from 'next/image'
import { FLAVOURS, SHAKER_IMAGE, type BundleOption, type FlavourKind, type Selection } from '@/lib/bundles-data'
import { IMAGE_RATIOS } from '@/lib/image-ratios'

interface Piece {
  src: string
  ratio: number
  /** visina u postocima prizora */
  h: number
}

const SHAKER: Piece = { src: SHAKER_IMAGE.replace('.webp', '-izrez.webp'), ratio: IMAGE_RATIOS['/images/products-web/shaker-izrez.webp'], h: 57 }
const HEIGHT: Record<FlavourKind, number> = { gel: 53, iso: 52, whey: 67, whey2: 70 }

/** Fotografije odabranih okusa; whey od 2 kg nema svoju fotografiju pa ga predstavlja posuda od 700 g. */
function pieces(option: BundleOption, selection: Selection): Piece[] {
  return option.slots.flatMap((slot) => {
    if (slot.kind === 'shaker') return Array.from({ length: slot.count }, () => SHAKER)
    const kind = slot.kind
    const photos = kind === 'whey2' ? FLAVOURS.whey : FLAVOURS[kind]
    return photos.flatMap((f) => {
      const n = selection[kind]?.[f.id] ?? 0
      const copies = kind === 'gel' ? (n > 0 ? 1 : 0) : n
      return Array.from({ length: copies }, () => ({ src: f.image!, ratio: f.ratio, h: HEIGHT[kind] }))
    })
  })
}

/** Prizor paketa: proizvodi u stvarnim okusima, poredani slijeva nadesno, manji ispred većih. */
export function BundleScene({ option, selection, priority }: { option: BundleOption; selection: Selection; priority?: boolean }) {
  const items = pieces(option, selection)
  const width = (p: Piece) => (p.h * p.ratio * 250) / 380
  const total = items.reduce((s, p) => s + width(p), 0)
  const room = 90
  const overlap = items.length > 1 ? Math.max(0.6, (total - room) / (items.length - 1)) : 0
  let x = (100 - (total - overlap * (items.length - 1))) / 2
  return (
    <div className="scene" aria-hidden="true">
      {items.map((p, i) => {
        const left = x
        x += width(p) - overlap
        return (
          <Image
            key={`${p.src}-${i}`}
            src={p.src}
            alt=""
            width={Math.round(600 * p.ratio)}
            height={600}
            sizes="160px"
            quality={90}
            priority={priority}
            style={{ left: `${left.toFixed(2)}%`, height: `${p.h}%`, aspectRatio: String(p.ratio), zIndex: items.length - i }}
          />
        )
      })}
    </div>
  )
}

/** „2 × 2 kg”: oznaka za pakete s posudama od 2 kg. */
export function twoKiloBadge(option: BundleOption): string | null {
  const slot = option.slots.find((s) => s.kind === 'whey2')
  return slot ? `${slot.count} × 2\u00a0kg` : null
}
