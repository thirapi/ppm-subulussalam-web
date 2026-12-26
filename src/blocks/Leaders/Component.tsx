import { CMSLink } from '@/components/CMSLink'
import { Portrait } from '@/components/Portrait'
import { Section, SectionHead } from '@/components/Section'
import type { LeadersBlock } from '@/types/content'

/** Pimpinan: kartu lebar dengan profil singkat, lalu kisi foto untuk yang lain. */
export function Leaders({ heading, intro, leads, others, tone, anchor }: LeadersBlock) {
  return (
    <Section tone={tone} anchor={anchor}>
      <SectionHead heading={heading} intro={intro} />
      <ul className="grid gap-6 md:gap-8">
        {leads.map((person, i) => (
          <li key={i} data-reveal="" className="grid overflow-hidden rounded-2xl bg-tint sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:grid-cols-[360px_minmax(0,1fr)]">
            <Portrait person={person} sizes="(min-width: 1024px) 360px, (min-width: 640px) 40vw, 100vw" className="rounded-none max-sm:aspect-[4/5]" />
            <div className="flex flex-col justify-center px-5 pt-6 pb-5 sm:px-8 lg:px-14">
              <h3 className="font-serif text-[clamp(1.65rem,2.6vw,2.5rem)] leading-[1.1] tracking-[-0.018em]">{person.name}</h3>
              <p className="mt-2 font-semibold text-green">{person.role}</p>
              {person.bio && <p className="muted mt-4 max-w-[50ch] md:text-lg">{person.bio}</p>}
              {person.link && (
                <div className="mt-3 lg:mt-5">
                  <CMSLink link={person.link} variant="text" />
                </div>
              )}
            </div>
          </li>
        ))}
      </ul>
      {others && others.length > 0 && (
        <ul className="mt-8 grid gap-y-5 md:mt-14 md:grid-cols-3 md:gap-x-8 md:gap-y-12">
          {others.map((person, i) => (
            <li key={i} data-reveal="" className="grid grid-cols-[7rem_minmax(0,1fr)] items-center gap-x-5 md:block">
              <Portrait person={person} sizes="(min-width: 768px) 380px, 120px" className="max-md:rounded-xl" />
              <div>
                <h3 className="font-serif text-[1.35rem] leading-[1.2] font-medium md:mt-4 md:text-[1.55rem]">{person.name}</h3>
                <p className="mt-1 leading-snug text-green">{person.role}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Section>
  )
}
