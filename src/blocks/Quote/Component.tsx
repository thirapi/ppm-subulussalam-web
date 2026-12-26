import { Media } from '@/components/Media'
import { Section } from '@/components/Section'
import { cn } from '@/lib/cn'
import type { QuoteBlock } from '@/types/content'

export function Quote({ text, note, name, role, media, tone, anchor }: QuoteBlock) {
  return (
    <Section tone={tone} anchor={anchor}>
      <figure className={cn('grid items-center gap-x-14 gap-y-8', media && 'lg:grid-cols-[7fr_5fr]')}>
        <div data-reveal="">
          <blockquote className="max-w-[30ch] font-display text-[clamp(1.47rem,2.688vw,2.436rem)] leading-[1.25] tracking-[-0.015em]">{text}</blockquote>
          {note && <p className="muted mt-6 max-w-[52ch] text-lg">{note}</p>}
          {name && (
            <figcaption className="mt-7">
              <span className="block font-semibold">{name}</span>
              <span className="muted">{role}</span>
            </figcaption>
          )}
        </div>
        {media && <Media media={media} sizes="(min-width: 1024px) 480px, 100vw" className="aspect-square rounded-t-full lg:aspect-[4/5] rounded-b-2xl" imgClassName="drift" />}
      </figure>
    </Section>
  )
}
