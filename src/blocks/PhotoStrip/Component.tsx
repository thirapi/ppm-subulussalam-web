import Image from 'next/image'
import { cn } from '@/lib/cn'
import type { Media, PhotoStripBlock } from '@/types/content'

/** Dua baris foto yang bergeser berlawanan arah saat halaman digulir. */
export function PhotoStrip({ images, anchor }: PhotoStripBlock) {
  const half = Math.ceil(images.length / 2)
  return (
    <section id={anchor} aria-label="Foto suasana pondok" className="strip space-y-4 overflow-hidden pt-14 pb-4 md:space-y-6 md:py-24">
      <Row images={images.slice(0, half)} />
      <Row images={images.slice(half)} reverse />
    </section>
  )
}

function Row({ images, reverse }: { images: Media[]; reverse?: boolean }) {
  return (
    <ul className={cn('strip-row flex w-max gap-4 md:gap-6', reverse && 'strip-row-reverse')}>
      {images.map((image) => (
        <li key={image.url} className="shrink-0">
          <Image
            src={image.url}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="(min-width: 768px) 520px, 300px"
            className="h-[200px] w-auto rounded-lg md:h-[330px] md:rounded-2xl"
          />
        </li>
      ))}
    </ul>
  )
}
