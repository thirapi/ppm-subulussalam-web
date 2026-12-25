import { Photos } from '@/components/Photos.client'
import { Section, SectionHead } from '@/components/Section'
import type { GalleryBlock } from '@/types/content'

export function Gallery({ heading, intro, images, tone, anchor }: GalleryBlock) {
  return (
    <Section tone={tone} anchor={anchor}>
      {heading && <SectionHead heading={heading} intro={intro} />}
      <Photos images={images} />
    </Section>
  )
}
