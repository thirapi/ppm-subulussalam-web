import Image from 'next/image'
import { cn } from '@/lib/cn'
import type { Media as MediaType } from '@/types/content'

type Props = {
  media: MediaType
  sizes: string
  className?: string
  imgClassName?: string
  preload?: boolean
}

/** Gambar yang mengisi kotaknya, dipotong menurut titik fokus dari CMS. */
export function Media({ media, sizes, className, imgClassName, preload }: Props) {
  return (
    <div className={cn('relative overflow-hidden bg-tint', className)}>
      <Image
        src={media.url}
        alt={media.alt}
        fill
        sizes={sizes}
        preload={preload}
        className={cn('object-cover', imgClassName)}
        style={{ objectPosition: `${media.focalX ?? 50}% ${media.focalY ?? 50}%` }}
      />
    </div>
  )
}
