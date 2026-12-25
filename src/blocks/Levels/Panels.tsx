import { CMSLink } from '@/components/CMSLink'
import { Media } from '@/components/Media'
import { Title } from '@/components/Title'
import type { LevelsBlock } from '@/types/content'

/** Panel foto selebar layar; yang ditunjuk melebar. */
export function Panels({ heading, items, anchor }: LevelsBlock) {
  return (
    <section id={anchor} aria-label={heading} className="on-dark flex scroll-mt-(--header) flex-col bg-green-deep text-white lg:flex-row">
      {items.map((item) => (
        <article
          key={item.title}
          className="group flex min-w-0 flex-1 basis-0 flex-col transition-[flex-grow] duration-700 ease-out lg:focus-within:grow-[1.35] lg:hover:grow-[1.35] lg:not-first:border-l lg:not-first:border-[#2c5b47]"
        >
          <div className="relative">
            <Media media={item.media} sizes="(min-width: 1024px) 60vw, 100vw" className="aspect-[5/4] sm:aspect-[16/9] lg:aspect-auto lg:h-[min(480px,54vh)]" imgClassName="zoom" />
            <div className="absolute inset-0 bg-[linear-gradient(to_top,#0b3b2a_0%,rgba(11,59,42,.72)_26%,rgba(11,59,42,0)_62%)] lg:hidden" />
          </div>
          <div className="relative w-full max-w-[600px] px-5 pb-9 max-lg:-mt-20 md:px-8 lg:px-12 lg:pt-10 lg:pb-12">
            <Title as="h2" className="h2">{item.title}</Title>
            <p className="mt-1 text-lg">{item.subtitle}</p>
            <dl className="line mt-5 border-t">
              {item.facts.map((fact) => (
                <div key={fact.label} className="grid grid-cols-[5.5rem_1fr] gap-3 lg:grid-cols-[7rem_1fr] lg:gap-4 line border-b py-2.5">
                  <dt className="muted">{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
            <CMSLink link={item.link} variant="text" className="mt-4" />
          </div>
        </article>
      ))}
    </section>
  )
}
