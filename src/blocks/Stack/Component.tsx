import { Title } from '@/components/Title'
import type { CSSProperties } from 'react'
import { Media } from '@/components/Media'
import { Section, SectionHead } from '@/components/Section'
import { cn } from '@/lib/cn'
import type { StackBlock } from '@/types/content'

/** Hijau yang makin tua dari kartu pertama ke terakhir. */
const shades = ['bg-[#e3eee6]', 'bg-[#c6dfd0]', 'on-dark bg-green text-white', 'on-dark bg-[#0f5438] text-white', 'on-dark bg-green-deep text-white']

/** Kartu yang menumpuk saat digulir. Di layar kecil digeser ke samping. */
export function Stack({ heading, intro, items, tone, anchor }: StackBlock) {
  return (
    <Section tone={tone} anchor={anchor}>
      <SectionHead heading={heading} intro={intro} />
      <ol className="max-lg:bleed no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto lg:block lg:snap-none lg:space-y-8 lg:overflow-visible">
        {items.map((item, i) => (
          <li
            key={item.title}
            style={{ '--top': `${100 + i * 16}px` } as CSSProperties}
            className={cn('stack-card flex w-[84%] max-w-[420px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl lg:grid lg:w-auto lg:max-w-none lg:grid-cols-2', shades[i % shades.length])}
          >
            <div className="flex flex-col p-6 lg:justify-end lg:p-12">
              <Title as="h3" max={28} min={15} inset={140} className="font-display text-[clamp(1.68rem,2.856vw,2.772rem)] leading-[1.11] tracking-[-0.02em]">{item.title}</Title>
              <ul className="mt-5 border-t lg:mt-6 border-current/25">
                {item.points.map((point) => (
                  <li key={point} className="border-b border-current/25 py-3">
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            <Media media={item.media} sizes="(min-width: 1024px) 600px, 420px" className="order-first aspect-[3/2] shrink-0 lg:order-last lg:aspect-auto" />
          </li>
        ))}
      </ol>
    </Section>
  )
}
