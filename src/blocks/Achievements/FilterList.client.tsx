'use client'

import { useState } from 'react'
import { cn } from '@/lib/cn'
import type { AchievementsBlock } from '@/types/content'

const levels = ['Semua', 'Nasional', 'Regional', 'Provinsi', 'Kabupaten']

export function FilterList({ groups }: Pick<AchievementsBlock, 'groups'>) {
  const [level, setLevel] = useState('Semua')
  const match = (item: { level: string }, name: string) => name === 'Semua' || item.level === name
  const all = groups.flatMap((group) => group.items)
  const shown = groups.map((group) => ({ ...group, items: group.items.filter((item) => match(item, level)) })).filter((group) => group.items.length)

  return (
    <>
      <div role="group" aria-label="Saring menurut tingkat lomba" className="bleed no-scrollbar mt-7 flex gap-2.5 overflow-x-auto py-1">
        {levels.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={name === level}
            onClick={() => setLevel(name)}
            className={cn(
              'min-h-11 shrink-0 cursor-pointer rounded-full border px-5 font-semibold transition-colors',
              name === level ? 'border-green bg-green text-white' : 'border-line hover:border-ink',
            )}
          >
            {name} <span className="ml-1 font-normal tabular-nums opacity-80">{all.filter((item) => match(item, name)).length}</span>
          </button>
        ))}
      </div>
      <div className="mt-9 space-y-12 lg:mt-12 lg:space-y-16" aria-live="polite">
        {shown.map((group) => (
          <div key={group.year} className="grid items-start gap-x-14 lg:grid-cols-[1fr_4fr]">
            <h3 className="font-serif text-[clamp(2.4rem,4vw,3.6rem)] leading-none tracking-[-0.025em] tabular-nums max-lg:sticky max-lg:top-(--header) max-lg:z-10 max-lg:border-b-2 max-lg:bg-(--bg) max-lg:pt-4 max-lg:pb-3 lg:sticky lg:top-28">{group.year}</h3>
            <ul key={level} className="fade-in border-ink lg:border-t-2">
              {group.items.map((item) => (
                <li key={item.result + item.event} className="line grid grid-cols-[6rem_1fr] gap-x-4 border-b py-3.5 md:gap-x-8 md:py-4 md:grid-cols-[11rem_1fr_8rem]">
                  <span className="font-semibold text-green max-md:row-span-2">{item.result}</span>
                  <span className="leading-snug md:text-[17px] md:leading-normal">{item.event}</span>
                  <span className="muted text-[15px] max-md:col-start-2 md:text-right md:text-base">{item.level}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  )
}
