import { CMSLink } from '@/components/CMSLink'
import { Title } from '@/components/Title'
import { SocialIcon } from '@/components/SocialLinks'
import type { ContactBlock } from '@/types/content'

/** Kontak dengan nomor besar yang mudah diketuk, bersisian dengan peta. */
export function Contact({ heading, rows, mapUrl, mapTitle, anchor }: ContactBlock) {
  return (
    <section id={anchor} className="grid lg:grid-cols-2">
      <div className="px-5 py-14 md:px-8 md:py-24 lg:pr-16 lg:pl-[max(2rem,calc((100vw-1240px)/2+2rem))]">
        <Title as="h2" className="h2">{heading}</Title>
        <dl className="mt-8 border-t-2 border-current">
          {rows.map((row) => (
            <div key={row.link.label} data-reveal="" className="line border-b py-4 lg:py-5">
              <dt className="muted">{row.label}</dt>
              <dd>
                <CMSLink link={row.link} className="inline-flex items-center gap-3 py-1 font-display text-[clamp(1.26rem,1.848vw,1.764rem)] leading-tight tracking-[-0.015em] underline decoration-1 underline-offset-[6px] hover:text-green hover:decoration-2">
                  <SocialIcon url={row.link.url} size={24} />
                  <Title as="span" max={21} min={14} className={row.link.label.includes('\n') ? 'whitespace-pre-line text-[1.1rem] leading-[1.6]' : undefined}>
                    {row.link.label}
                  </Title>
                </CMSLink>
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <iframe src={mapUrl} title={mapTitle} loading="lazy" className="h-[340px] w-full bg-tint lg:h-full lg:min-h-[640px]" />
    </section>
  )
}
