import { RichText } from '@/components/RichText'
import { Section } from '@/components/Section'
import type { LetterBlock } from '@/types/content'

/** Naskah panjang. Dengan kutipan, kalimat pentingnya menemani di kiri. */
export function Letter({ content, pull, name, role, tone, anchor }: LetterBlock) {
  const body = (
    <div>
      <RichText data={content} className="text-lg md:text-[19px]" />
      {name && (
        <p className="mt-10 border-t-2 border-ink pt-5">
          <span className="block font-serif text-2xl">{name}</span>
          <span className="muted">{role}</span>
        </p>
      )}
    </div>
  )
  return (
    <Section tone={tone} anchor={anchor}>
      {pull ? (
        <div className="grid items-start gap-x-16 gap-y-10 lg:grid-cols-[5fr_7fr]">
          <p data-reveal="" className="max-w-[22ch] font-serif text-[clamp(1.7rem,2.6vw,2.6rem)] leading-[1.16] tracking-[-0.018em] text-green lg:sticky lg:top-32">
            {pull}
          </p>
          {body}
        </div>
      ) : (
        <div className="mx-auto max-w-[66ch]">{body}</div>
      )}
    </Section>
  )
}
