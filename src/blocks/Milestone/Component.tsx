import { CMSLink } from '@/components/CMSLink'
import { Section } from '@/components/Section'
import { Title } from '@/components/Title'
import type { MilestoneBlock } from '@/types/content'

/** Satu angka besar sebagai janji utama, lalu rinciannya dalam kolom. */
export function Milestone({ value, label, text, items, tone, anchor }: MilestoneBlock) {
  return (
    <Section tone={tone} anchor={anchor}>
      <div data-reveal="" className="grid items-end gap-x-14 gap-y-5 lg:grid-cols-[7fr_5fr]">
        <h2>
          <span className="block font-serif text-[clamp(3.9rem,12.5vw,11rem)] leading-[0.9] tracking-[-0.045em] text-green">{value}</span>
          <Title as="span" max={26} min={19} className="mt-4 block font-serif text-[clamp(1.6rem,2.4vw,2.3rem)] leading-tight tracking-[-0.015em]">{label}</Title>
        </h2>
        <p className="muted max-w-[44ch] text-lg lg:pb-1.5">{text}</p>
      </div>
      <ul className="mt-9 grid gap-x-10 gap-y-7 border-t-2 border-current pt-7 sm:grid-cols-2 sm:gap-y-9 lg:pt-8 lg:mt-16 lg:grid-cols-4">
        {items.map((item) => (
          <li key={item.title} data-reveal="">
            <h3 className="text-xl font-semibold">{item.title}</h3>
            <p className="muted mt-2">{item.description}</p>
            {item.link && <CMSLink link={item.link} variant="text" className="mt-1" />}
          </li>
        ))}
      </ul>
    </Section>
  )
}
