import { CMSLink } from '@/components/CMSLink'
import { Media } from '@/components/Media'
import { Section, SectionHead } from '@/components/Section'
import type { LevelsBlock } from '@/types/content'
import { Panels } from './Panels'

export function Levels(props: LevelsBlock) {
  if (props.variant === 'panels') return <Panels {...props} />
  const { heading, intro, items, tone, anchor } = props
  return (
    <Section tone={tone} anchor={anchor}>
      <SectionHead heading={heading} intro={intro} />
      <div className="grid gap-x-10 gap-y-14 md:grid-cols-2">
        {items.map((item) => (
          <article key={item.title} data-reveal="">
            <Media media={item.media} sizes="(min-width: 768px) 50vw, 100vw" className="aspect-[3/2] rounded-2xl" />
            <h3 className="mt-6 font-display text-[1.764rem] leading-tight tracking-[-0.015em]">{item.title}</h3>
            <p className="muted text-lg">{item.subtitle}</p>
            <dl className="line mt-5 border-t">
              {item.facts.map((fact) => (
                <div key={fact.label} className="line grid grid-cols-[8.5rem_1fr] gap-4 border-b py-3">
                  <dt className="muted">{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
            <CMSLink link={item.link} variant="text" className="mt-4" />
          </article>
        ))}
      </div>
    </Section>
  )
}
