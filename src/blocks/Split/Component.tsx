import { CMSLink } from '@/components/CMSLink'
import { Media } from '@/components/Media'
import { RichText } from '@/components/RichText'
import { Section } from '@/components/Section'
import { Title } from '@/components/Title'
import type { SplitBlock } from '@/types/content'

export function Split({ heading, link, content, list, media, tone, anchor }: SplitBlock) {
  return (
    <Section tone={tone} anchor={anchor}>
      <div className="grid gap-x-14 gap-y-8 lg:grid-cols-[5fr_7fr]">
        <div>
          <Title as="h2" className="h2 max-w-[16ch] lg:sticky lg:top-28">{heading}</Title>
        </div>
        <div data-reveal="">
          {content && <RichText data={content} className="text-lg" />}
          {list && (
            <ul className="line mt-8 grid border-t first:mt-0 sm:grid-cols-2 sm:gap-x-10">
              {list.map((item) => (
                <li key={item} className="line border-b py-2.5 sm:py-3">
                  {item.split(/(\S+-\S+)/).map((part, i) => (i % 2 ? <span key={i} className="whitespace-nowrap">{part}</span> : part))}
                </li>
              ))}
            </ul>
          )}
          {media && <Media media={media} sizes="(min-width: 1024px) 680px, 100vw" className="mt-9 aspect-[3/2] rounded-2xl" />}
          {link && <CMSLink link={link} variant="text" className="mt-6" />}
        </div>
      </div>
    </Section>
  )
}
