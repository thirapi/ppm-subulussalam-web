import { CMSLink } from '@/components/CMSLink'
import { Media } from '@/components/Media'
import { Section, SectionHead } from '@/components/Section'
import { Title } from '@/components/Title'
import type { HighlightBlock } from '@/types/content'

export function Highlight({ heading, link, story, rows, tone, anchor }: HighlightBlock) {
  return (
    <Section tone={tone} anchor={anchor}>
      <SectionHead heading={heading} link={link} />
      <div className="grid gap-x-14 gap-y-10 lg:grid-cols-[7fr_5fr]">
        <article data-reveal="">
          <Media media={story.media} sizes="(min-width: 1024px) 680px, 100vw" className="aspect-[3/2] rounded-2xl" />
          <Title as="h3" className="mt-6 max-w-[26ch] font-display text-[1.68rem] leading-[1.19] tracking-[-0.015em]">{story.title}</Title>
          <p className="muted mt-3 max-w-[60ch]">{story.text}</p>
          <CMSLink link={story.link} variant="text" className="mt-2" />
        </article>
        <ul>
          {rows.map((row) => (
            <li key={row.title + row.description} data-reveal="" className="line border-b py-5 first:pt-0 last:border-b-0">
              <h3 className="text-xl font-semibold">{row.title}</h3>
              <p className="muted mt-1">{row.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
