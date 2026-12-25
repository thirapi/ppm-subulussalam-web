import { Section } from '@/components/Section'
import { Title } from '@/components/Title'
import type { AchievementsBlock } from '@/types/content'
import { FilterList } from './FilterList.client'

export function Achievements({ heading, groups, tone, anchor }: AchievementsBlock) {
  return (
    <Section tone={tone} anchor={anchor}>
      <Title as="h2" className="h2">{heading}</Title>
      <FilterList groups={groups} />
    </Section>
  )
}
