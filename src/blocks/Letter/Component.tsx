import { Portrait } from '@/components/Portrait'
import { RichText } from '@/components/RichText'
import { Section } from '@/components/Section'
import type { LetterBlock } from '@/types/content'

/** Naskah panjang. Dengan kutipan, kalimat pentingnya menemani di kiri. */
export function Letter({ content, pull, person, tone, anchor }: LetterBlock) {
  const body = (
    <div>
      <RichText data={content} className="text-lg md:text-[19px]" />
      {person && (
        <p className="mt-10 border-t-2 border-ink pt-5">
          <span className="block font-display text-[1.26rem]">{person.name}</span>
          <span className="muted">{person.role}, Pondok Pesantren Modern Subulussalam</span>
        </p>
      )}
    </div>
  )
  return (
    <Section tone={tone} anchor={anchor}>
      {pull ? (
        <div className="grid items-start gap-x-16 gap-y-10 lg:grid-cols-[5fr_7fr]">
          <div data-reveal="" className="lg:sticky lg:top-28">
            {person && <Portrait person={person} sizes="300px" className="mb-7 w-[62vw] max-w-[300px]" />}
            <p className="max-w-[22ch] font-display text-[clamp(1.428rem,2.184vw,2.184rem)] leading-[1.23] tracking-[-0.018em] text-green">{pull}</p>
          </div>
          {body}
        </div>
      ) : (
        <div className="mx-auto max-w-[66ch]">{body}</div>
      )}
    </Section>
  )
}
