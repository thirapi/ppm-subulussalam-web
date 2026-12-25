import { Section, SectionHead } from '@/components/Section'
import type { TourBlock } from '@/types/content'
import { TourList } from './TourList.client'

export function Tour({ heading, intro, link, items, tone, anchor }: TourBlock) {
  return (
    <Section tone={tone} anchor={anchor}>
      <SectionHead heading={heading} intro={intro} link={link} />
      <TourList items={items} />
    </Section>
  )
}
