'use client'

import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useRef, useState } from 'react'
import { CMSLink } from '@/components/CMSLink'
import { Media } from '@/components/Media'
import { Title } from '@/components/Title'
import type { CarouselBlock } from '@/types/content'

const button =
  'grid size-12 cursor-pointer place-items-center rounded-full border border-current transition-colors hover:bg-ink hover:text-white disabled:cursor-default disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-inherit'

export function Track({ heading, intro, link, items }: Omit<CarouselBlock, 'tone' | 'anchor'>) {
  const track = useRef<HTMLUListElement>(null)
  const [edge, setEdge] = useState({ start: true, end: false })

  const update = () => {
    const el = track.current
    if (el) setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 })
  }
  const move = (direction: number) => {
    const el = track.current
    const card = el?.firstElementChild as HTMLElement | null
    if (el && card) el.scrollBy({ left: direction * (card.offsetWidth + 24), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }

  return (
    <>
      <div className="mb-9 flex flex-wrap items-end justify-between gap-6">
        <div>
          <Title as="h2" className="h2 max-w-[18ch]">{heading}</Title>
          {intro && <p className="muted mt-3 max-w-[52ch] text-lg">{intro}</p>}
          {link && <CMSLink link={link} variant="text" className="mt-2" />}
        </div>
        <div className="hidden gap-3 md:flex">
          <button type="button" className={button} onClick={() => move(-1)} disabled={edge.start} aria-label="Program sebelumnya">
            <ArrowLeft aria-hidden size={20} />
          </button>
          <button type="button" className={button} onClick={() => move(1)} disabled={edge.end} aria-label="Program berikutnya">
            <ArrowRight aria-hidden size={20} />
          </button>
        </div>
      </div>
      <ul
        ref={track}
        onScroll={update}
        tabIndex={0}
        aria-label={heading}
        className="bleed no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto"
      >
        {items.map((item) => (
          <li key={item.title} className="group w-[78vw] max-w-[440px] shrink-0 snap-start">
            <Media media={item.media} sizes="(min-width: 640px) 440px, 78vw" className="aspect-[4/5] rounded-2xl" imgClassName="zoom" />
            <Title as="h3" max={25} min={20} inset={79} className="h3 mt-5">{item.title}</Title>
            <p className="muted mt-2 max-w-[42ch]">{item.description}</p>
          </li>
        ))}
      </ul>
    </>
  )
}
