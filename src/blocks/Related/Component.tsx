import Link from 'next/link'
import { Media } from '@/components/Media'
import { Section, SectionHead } from '@/components/Section'
import { Title } from '@/components/Title'
import type { RelatedBlock } from '@/types/content'

export function Related({ heading, items, tone, anchor }: RelatedBlock) {
  return (
    <Section tone={tone} anchor={anchor}>
      <SectionHead heading={heading} />
      <ul className="grid gap-x-8 max-md:-mt-7 md:grid-cols-3">
        {items.map((item) => (
          <li key={item.link.url} data-reveal="" className="line max-md:border-b max-md:last:border-b-0">
            <Link href={item.link.url} className="group grid grid-cols-[5.5rem_minmax(0,1fr)] items-center gap-x-4 py-4 md:block md:py-0">
              <Media media={{ ...item.media, alt: '' }} sizes="(min-width: 768px) 390px, 120px" className="aspect-square rounded-lg md:aspect-[4/3] md:rounded-2xl" imgClassName="zoom" />
              <div>
                <Title as="h3" max={19} min={16} inset={144} className="h3 underline-offset-4 group-hover:underline max-md:text-[1.05rem] md:mt-5">{item.link.label}</Title>
                <p className="muted mt-1 leading-snug md:mt-1.5 md:leading-normal">{item.description}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  )
}
