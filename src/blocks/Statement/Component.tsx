import type { CSSProperties } from 'react'
import { CMSLink } from '@/components/CMSLink'
import { Section } from '@/components/Section'
import type { StatementBlock } from '@/types/content'

/** Kalimat besar yang kata-katanya menyala mengikuti gulir. Murni CSS. */
export function Statement({ text, link, tone, anchor }: StatementBlock) {
  const words = text.split(' ')
  return (
    <Section tone={tone} anchor={anchor} className="py-20 md:py-40">
      <p className="statement max-w-[24ch] font-serif text-[clamp(2rem,4.6vw,4.1rem)] leading-[1.12] tracking-[-0.022em]" style={{ '--n': words.length } as CSSProperties}>
        {words.map((word, i) => (
          <span key={i} style={{ '--i': i } as CSSProperties}>
            {word}{' '}
          </span>
        ))}
      </p>
      {link && <CMSLink link={link} variant="text" className="mt-8" />}
    </Section>
  )
}
