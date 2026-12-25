import { Section, SectionHead } from '@/components/Section'
import type { ScheduleDayBlock } from '@/types/content'
import { DayPicker } from './DayPicker.client'

export function ScheduleDay({ heading, intro, link, items, tone, anchor }: ScheduleDayBlock) {
  return (
    <Section tone={tone} anchor={anchor}>
      <SectionHead heading={heading} intro={intro} link={link} />
      <DayPicker items={items} />
    </Section>
  )
}
