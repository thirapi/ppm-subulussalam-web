import type { Media as MediaType } from '@/types/content'
import { Media } from './Media'

/** Foto lebar yang membuka dari bingkai ke tepi layar saat digulir. */
export function WidePhoto({ media, preload }: { media: MediaType; preload?: boolean }) {
  return <Media media={media} sizes="100vw" preload={preload} className="widen aspect-[4/3] max-h-[82vh] w-full sm:aspect-[16/9] lg:aspect-[21/9]" />
}
