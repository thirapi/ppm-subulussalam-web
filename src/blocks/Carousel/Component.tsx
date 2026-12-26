import { Media } from '@/components/Media'
import { Section } from '@/components/Section'
import { Slider } from '@/components/Slider.client'
import { Title } from '@/components/Title'
import type { CarouselBlock } from '@/types/content'

export function Carousel({ tone, anchor, items, ...head }: CarouselBlock) {
  return (
    <Section tone={tone} anchor={anchor} className="overflow-hidden">
      <Slider {...head}>
        {items.map((item) => (
          <li key={item.title} className="group w-[78vw] max-w-[440px] shrink-0 snap-start">
            <Media media={item.media} sizes="(min-width: 640px) 440px, 78vw" className="aspect-[4/5] rounded-2xl" imgClassName="zoom" />
            <Title as="h3" max={22} min={17} inset={79} className="h3 mt-5">{item.title}</Title>
            <p className="muted mt-2 max-w-[42ch]">{item.description}</p>
          </li>
        ))}
      </Slider>
    </Section>
  )
}
