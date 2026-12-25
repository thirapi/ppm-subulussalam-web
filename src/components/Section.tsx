import { Title } from './Title'
import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import type { LinkField, Tone } from '@/types/content'
import { CMSLink } from './CMSLink'

const tones: Record<Tone, string> = {
  paper: 'bg-paper text-ink',
  tint: 'bg-tint text-ink',
  dark: 'on-dark bg-green-deep text-white',
}

export function Section({ tone = 'paper', anchor, className, children }: { tone?: Tone; anchor?: string; className?: string; children: ReactNode }) {
  return (
    <section id={anchor} data-tone={tone} className={cn('scroll-mt-(--header) py-14 md:py-24', tones[tone], className)}>
      <div className="wrap">{children}</div>
    </section>
  )
}

/** Judul bagian dengan garis tebal di bawahnya. */
export function SectionHead({ heading, intro, link }: { heading: string; intro?: string; link?: LinkField }) {
  return (
    <div data-reveal="" className="mb-7 flex flex-wrap items-end justify-between gap-x-6 gap-y-1 border-b-2 border-current pb-4 md:mb-10 md:flex-nowrap md:gap-x-12 md:pb-5">
      <div>
        <Title as="h2" className="h2 max-w-[20ch]">{heading}</Title>
        {intro && <p className="muted mt-3 max-w-[56ch] text-lg">{intro}</p>}
      </div>
      {link && <CMSLink link={link} variant="text" className="-mb-2 shrink-0 md:mb-0" />}
    </div>
  )
}
