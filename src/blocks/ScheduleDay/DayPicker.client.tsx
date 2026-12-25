'use client'

import { Media } from '@/components/Media'
import { PhotoStage } from '@/components/PhotoStage'
import { cn } from '@/lib/cn'
import { useActiveItem } from '@/lib/useActiveItem'
import type { ScheduleDayBlock } from '@/types/content'

/** Desktop: foto menempel dan berganti sesuai jam yang sedang dilewati. Ponsel: kartu yang digeser. */
export function DayPicker({ items }: { items: ScheduleDayBlock['items'] }) {
  const { list, active } = useActiveItem<HTMLOListElement>()
  return (
    <>
      <ol className="bleed no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 lg:hidden">
        {items.map((item) => (
          <li key={item.time} className="w-[80%] max-w-[380px] shrink-0 snap-start">
            <Media media={item.media} sizes="80vw" className="aspect-[4/3] rounded-lg" />
            <p className="mt-4 font-serif text-4xl tabular-nums">{item.time}</p>
            <p className="mt-1 text-lg font-semibold">{item.title}</p>
            <p className="muted mt-1">{item.description}</p>
          </li>
        ))}
      </ol>

      <div className="hidden grid-cols-[5fr_7fr] gap-16 lg:grid">
        <ol ref={list}>
          {items.map((item, i) => (
            <li
              key={item.time}
              data-index={i}
              className={cn('flex min-h-[46vh] flex-col justify-center transition-opacity duration-500', i === active ? 'opacity-100' : 'opacity-35')}
            >
              <p className={cn('font-serif text-[clamp(4rem,7vw,6.5rem)] leading-none tracking-[-0.03em] tabular-nums transition-colors duration-500', i === active && 'text-green')}>{item.time}</p>
              <h3 className="mt-4 text-2xl font-semibold">{item.title}</h3>
              <p className="muted mt-1 max-w-[34ch] text-lg">{item.description}</p>
            </li>
          ))}
        </ol>
        <div>
          <PhotoStage photos={items.map((item) => item.media)} active={active} />
        </div>
      </div>
    </>
  )
}
