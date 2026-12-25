import { CMSLink } from '@/components/CMSLink'
import { Media } from '@/components/Media'
import { Section } from '@/components/Section'
import { cn } from '@/lib/cn'
import { Title } from '@/components/Title'
import type { FeatureBlock } from '@/types/content'

/** Satu foto besar dan cerita singkat; foto kedua menindih sudutnya. */
export function Feature({ heading, text, media, inset, mediaSide = 'left', link, tone, anchor }: FeatureBlock) {
  const right = mediaSide === 'right'
  return (
    <Section tone={tone} anchor={anchor}>
      <div className={cn('grid items-center gap-x-16 gap-y-8', right ? 'lg:grid-cols-[5fr_7fr]' : 'lg:grid-cols-[7fr_5fr]')}>
        <div data-reveal="" className={cn('relative', inset && 'pb-14 md:pb-20', right && 'lg:order-2')}>
          <Media media={media} sizes="(min-width: 1024px) 680px, 100vw" className="aspect-[3/2] rounded-2xl" />
          {inset && (
            <Media
              media={inset}
              sizes="(min-width: 1024px) 300px, 45vw"
              className={cn('absolute bottom-0 aspect-[4/3] w-[44%] rounded-xl border-[6px]', right ? 'left-4 md:left-8' : 'right-4 md:right-8', tone === 'tint' ? 'border-tint' : 'border-paper')}
            />
          )}
        </div>
        <div data-reveal="">
          <Title as="h2" className="h2">{heading}</Title>
          <p className="muted mt-4 max-w-[48ch] text-lg">{text}</p>
          {link && <CMSLink link={link} variant="text" className="mt-5" />}
        </div>
      </div>
    </Section>
  )
}
