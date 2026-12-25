import { Section } from '@/components/Section'
import type { CarouselBlock } from '@/types/content'
import { Track } from './Track.client'

export function Carousel({ tone, anchor, ...props }: CarouselBlock) {
  return (
    <Section tone={tone} anchor={anchor} className="overflow-hidden">
      <Track {...props} />
    </Section>
  )
}
