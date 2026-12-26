import { CMSLink } from '@/components/CMSLink'
import { Media } from '@/components/Media'
import { cn } from '@/lib/cn'
import { Title } from '@/components/Title'
import type { CtaBlock } from '@/types/content'

/** Ajakan penutup. Fotonya melebur ke warna footer; tanpa foto, langit malam yang melebur. */
export function CallToAction({ heading, text, links, media }: CtaBlock) {
  return (
    <section
      className={cn(
        'on-dark relative flex items-end overflow-hidden text-white',
        media ? 'bg-green-deep lg:min-h-[720px]' : 'bg-[linear-gradient(var(--color-night),var(--color-green-deep))]',
      )}
    >
      {media && (
        <>
          <Media media={media} sizes="100vw" className="absolute inset-x-0 top-0 h-[340px] bg-green-deep lg:h-[78%]" imgClassName="drift" />
          <div className="absolute inset-x-0 top-0 h-[341px] lg:h-[calc(78%+1px)] bg-[linear-gradient(to_top,#0b3b2a_0%,rgba(11,59,42,.9)_30%,rgba(11,59,42,.45)_58%,rgba(11,59,42,0)_85%)]" />
        </>
      )}
      <div data-reveal="" className={cn('wrap relative flex flex-col gap-8 pb-10 md:pb-20 lg:flex-row lg:items-end lg:justify-between lg:pt-40', media ? 'pt-[270px]' : 'pt-28')}>
        <div>
          <Title as="h2" max={32} className="max-w-[16ch] font-display text-[clamp(1.932rem,3.696vw,3.528rem)] leading-[1.1] tracking-[-0.024em]">{heading}</Title>
          <p className="mt-5 max-w-[50ch] text-lg">{text}</p>
        </div>
        <div className="buttons shrink-0">
          {links.map((link, i) => (
            <CMSLink key={link.url} link={link} variant={i ? 'outline' : 'gold'} />
          ))}
        </div>
      </div>
    </section>
  )
}
