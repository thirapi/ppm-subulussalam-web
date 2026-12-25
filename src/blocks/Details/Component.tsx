import { CMSLink } from '@/components/CMSLink'
import { Section } from '@/components/Section'
import { cn } from '@/lib/cn'
import { Title } from '@/components/Title'
import type { DetailsBlock } from '@/types/content'

export function Details({ heading, intro, rows, tone, anchor }: DetailsBlock) {
  const long = rows.some((row) => row.value.length > 60)
  return (
    <Section tone={tone} anchor={anchor}>
      <div className="grid gap-x-14 gap-y-8 lg:grid-cols-[5fr_7fr]">
        <div>
          <Title as="h2" className="h2 max-w-[16ch]">{heading}</Title>
          {intro && <p className="muted mt-4 max-w-[42ch] text-lg">{intro}</p>}
        </div>
        <dl data-reveal="" className="border-t-2 border-current">
          {rows.map((row) => (
            <div key={row.label} className={cn('line grid gap-x-4 gap-y-1 border-b py-4 sm:grid-cols-[13rem_1fr] sm:gap-x-8', !long && 'max-sm:grid-cols-[8.5rem_1fr] max-sm:gap-x-3')}>
              <dt className="font-semibold">{row.label}</dt>
              <dd>
                <span className="muted block">{row.value}</span>
                {row.link && <CMSLink link={row.link} variant="text" />}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}
