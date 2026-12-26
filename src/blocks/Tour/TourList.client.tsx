'use client'

import { PhotoStage } from '@/components/PhotoStage'
import { useActiveItem } from '@/lib/useActiveItem'
import { Title } from '@/components/Title'
import type { Media as MediaType, TourBlock } from '@/types/content'

/** Foto menempel (di kiri, atau di atas pada ponsel) dan berganti mengikuti teks. Butir tanpa foto memakai foto sebelumnya. */
export function TourList({ items }: { items: TourBlock['items'] }) {
  const { list, active } = useActiveItem<HTMLUListElement>()
  const photos: MediaType[] = []
  const photoOf = items.map((item) => (item.media ? photos.push(item.media) : photos.length) - 1)

  return (
    <div className="tour">
      <div className="tour-photo">
        <PhotoStage photos={photos} active={photoOf[active]} className="tour-stage" />
      </div>
      <ul ref={list}>
        {items.map((item) => (
          <li key={item.title} className="tour-item">
            <Title as="h3" max={25} className="font-display text-[clamp(1.512rem,2.016vw,2.1rem)] leading-[1.17] tracking-[-0.018em]">{item.title}</Title>
            <p className="muted mt-3 max-w-[46ch] text-lg">{item.description}</p>
            {item.list && (
              <ul className="line mt-5 border-t">
                {item.list.map((entry) => (
                  <li key={entry} className="line border-b py-2.5">
                    {entry}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
