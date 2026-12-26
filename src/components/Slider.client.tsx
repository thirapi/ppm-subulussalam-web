'use client'

import { ArrowLeft, ArrowRight } from 'lucide-react'
import { type ReactNode, useRef, useState } from 'react'
import { CMSLink } from '@/components/CMSLink'
import { Title } from '@/components/Title'
import type { LinkField } from '@/types/content'

const button =
  'grid size-12 cursor-pointer place-items-center rounded-full border border-current transition-colors hover:bg-ink hover:text-white disabled:cursor-default disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-inherit'

type Props = {
  heading: string
  intro?: string
  link?: LinkField
  /** Sekali klik panah: satu kartu, atau semua kartu yang sedang terlihat. */
  by?: 'card' | 'page'
  children: ReactNode
}

/** Deret kartu (<li>) yang digeser ke samping. */
export function Slider({ heading, intro, link, by = 'card', children }: Props) {
  const track = useRef<HTMLUListElement>(null)
  const [edge, setEdge] = useState({ start: true, end: false })

  const update = () => {
    const el = track.current
    if (el) setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 })
  }
  const move = (direction: number) => {
    const el = track.current
    const card = el?.firstElementChild as HTMLElement | null
    if (!el || !card) return
    const step = card.offsetWidth + parseFloat(getComputedStyle(el).columnGap)
    const count = by === 'page' ? Math.max(1, Math.floor(el.parentElement!.clientWidth / step)) : 1
    el.scrollBy({ left: direction * step * count, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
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
          <button type="button" className={button} onClick={() => move(-1)} disabled={edge.start} aria-label="Sebelumnya">
            <ArrowLeft aria-hidden size={20} />
          </button>
          <button type="button" className={button} onClick={() => move(1)} disabled={edge.end} aria-label="Berikutnya">
            <ArrowRight aria-hidden size={20} />
          </button>
        </div>
      </div>
      <ul
        ref={track}
        onScroll={update}
        tabIndex={0}
        aria-label={heading}
        className="bleed no-scrollbar flex snap-x snap-mandatory gap-4 md:gap-6 overflow-x-auto"
      >
        {children}
      </ul>
    </>
  )
}
