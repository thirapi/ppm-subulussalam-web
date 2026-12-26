import { Fold } from '@/components/Fold'
import { Section, SectionHead } from '@/components/Section'
import { cn } from '@/lib/cn'
import { Title } from '@/components/Title'
import type { RowListBlock } from '@/types/content'

/**
 * Butir berjudul dalam tiga susunan:
 * grid (kolom), side (judul bagian menempel di kiri), large (judul butir besar).
 * Di ponsel, grid yang panjang menjadi butir yang dibuka dengan ketukan.
 */
export function RowList({ variant = 'grid', heading, intro, link, rows, tone, anchor }: RowListBlock) {
  if (variant === 'side')
    return (
      <Section tone={tone} anchor={anchor}>
        <div className="grid items-start gap-x-14 gap-y-8 lg:grid-cols-[4fr_8fr]">
          <div className="lg:sticky lg:top-28">
            <h2 className="font-display text-[clamp(2.184rem,4.2vw,3.864rem)] leading-[1.06] tracking-[-0.025em]">{heading}</h2>
            {intro && <p className="muted mt-4 max-w-[36ch] text-lg">{intro}</p>}
          </div>
          <ul className="border-t-2 border-current">
            {rows.map((row) => (
              <li key={row.title} data-reveal="" className="line border-b py-6 md:py-8">
                <Title as="h3" max={22} min={17} className="font-display text-[clamp(1.344rem,1.932vw,1.848rem)] leading-tight tracking-[-0.015em]">{row.title}</Title>
                <p className="muted mt-2 max-w-[62ch] text-lg">{row.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>
    )
  if (variant === 'large')
    return (
      <Section tone={tone} anchor={anchor}>
        <SectionHead heading={heading} intro={intro} link={link} />
        <ul className="-mt-7 md:-mt-10">
          {rows.map((row) => (
            <li key={row.title} data-reveal="" className="line grid items-baseline gap-x-14 gap-y-3 border-b py-6 last:border-b-0 md:py-10 lg:grid-cols-[7fr_5fr]">
              <Title as="h3" max={26} className="max-w-[20ch] font-display text-[clamp(1.596rem,3.024vw,2.856rem)] leading-[1.13] tracking-[-0.022em]">{row.title}</Title>
              <p className="muted max-w-[48ch] text-lg">{row.description}</p>
            </li>
          ))}
        </ul>
      </Section>
    )
  const fold = rows.length > 3
  return (
    <Section tone={tone} anchor={anchor}>
      <SectionHead heading={heading} intro={intro} link={link} />
      {fold && (
        <div className="-mt-7 md:hidden">
          {rows.map((row, i) => (
            <Fold key={row.title} title={row.title} open={i === 0} className="font-display text-[1.134rem] leading-[1.27]">
              <p className="muted">{row.description}</p>
            </Fold>
          ))}
        </div>
      )}
      <ul className={cn('grid gap-x-14 gap-y-10 md:grid-cols-2', fold && 'max-md:hidden', rows.length % 3 === 0 && 'lg:grid-cols-3')}>
        {rows.map((row) => (
          <li key={row.title} data-reveal="">
            <h3 className="h3 max-w-[24ch]">{row.title}</h3>
            <p className="muted mt-3 max-w-[56ch]">{row.description}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
