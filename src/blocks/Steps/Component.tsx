import { CMSLink } from '@/components/CMSLink'
import { Section, SectionHead } from '@/components/Section'
import type { StepsBlock } from '@/types/content'

export function Steps({ heading, steps, tone, anchor }: StepsBlock) {
  return (
    <Section tone={tone} anchor={anchor}>
      <SectionHead heading={heading} />
      <ol className="grid md:grid-cols-2 md:gap-x-10 md:gap-y-12 lg:grid-cols-4">
        {steps.map((step, i) => (
          <li key={step.title} data-reveal="" style={{ transitionDelay: `${i * 110}ms` }} className="line grid grid-cols-[3.5rem_1fr] border-b py-6 first:pt-0 last:border-b-0 md:block md:border-0 md:p-0">
            <span className="font-display text-[3.15rem] leading-[1.06] text-green md:text-[4.62rem]" aria-hidden>
              {i + 1}
            </span>
            <div className="md:mt-5">
              <h3 className="text-xl font-semibold">{step.title}</h3>
              <p className="muted mt-1.5">{step.description}</p>
              {step.link && <CMSLink link={step.link} variant="text" className="mt-1" />}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
