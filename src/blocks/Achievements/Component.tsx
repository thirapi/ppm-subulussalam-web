import { Section } from '@/components/Section'
import type { AchievementsBlock } from '@/types/content'
import { FilterList } from './FilterList.client'

export function Achievements({ heading, groups, tone, anchor }: AchievementsBlock) {
  return (
    <Section tone={tone} anchor={anchor}>
      <h2 className="h2">{heading}</h2>
      <FilterList groups={groups} />
    </Section>
  )
}
