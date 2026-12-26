import { Portrait } from '@/components/Portrait'
import { Section } from '@/components/Section'
import { Slider } from '@/components/Slider.client'
import type { TeachersBlock } from '@/types/content'

/** Para pendidik dalam satu deret yang digeser ke kanan. */
export function Teachers({ heading, intro, people, tone, anchor }: TeachersBlock) {
  return (
    <Section tone={tone} anchor={anchor} className="overflow-hidden">
      <Slider heading={heading} intro={intro} by="page">
        {people.map((person, i) => (
          <li key={i} className="w-[56vw] max-w-[264px] shrink-0 snap-start sm:w-[264px]">
            <Portrait person={person} sizes="264px" />
            <h3 className="mt-4 font-display text-[1.008rem] leading-[1.27] md:text-[1.134rem]">{person.name}</h3>
            <p className="muted mt-1 leading-snug max-md:text-[15px]">{person.role}</p>
          </li>
        ))}
      </Slider>
    </Section>
  )
}
