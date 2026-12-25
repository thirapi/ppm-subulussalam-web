import { WidePhoto } from '@/components/WidePhoto'
import type { WideBlock } from '@/types/content'

export function Wide({ media, caption, anchor }: WideBlock) {
  return (
    <figure id={anchor} className="bg-paper">
      <WidePhoto media={media} />
      {caption && <figcaption className="wrap muted py-4 text-[15px]">{caption}</figcaption>}
    </figure>
  )
}
