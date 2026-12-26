import { Section } from '@/components/Section'
import { Title } from '@/components/Title'
import type { WordListsBlock } from '@/types/content'

/** Daftar pendek yang dibaca seperti kalimat besar. */
export function WordLists({ heading, groups, tone, anchor }: WordListsBlock) {
  return (
    <Section tone={tone} anchor={anchor}>
      <Title as="h2" reveal className="h2">{heading}</Title>
      <div className="mt-10 grid gap-x-16 gap-y-12 lg:grid-cols-2">
        {groups.map((group) => (
          <div key={group.title} data-reveal="" className="border-t-2 border-current pt-5">
            <h3 className="muted text-lg">{group.title}</h3>
            <p className="mt-3 font-display text-[clamp(1.26rem,1.764vw,1.68rem)] leading-[1.32] tracking-[-0.012em]">{group.items.map((item) => item.replaceAll(' ', '\u00a0')).join(', ')}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
