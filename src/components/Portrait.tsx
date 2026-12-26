import { cn } from '@/lib/cn'
import type { Person } from '@/types/content'
import { Media } from './Media'

/** Foto orang, tegak 3:4. Tanpa foto, tampil siluet polos. */
export function Portrait({ person, sizes, className, imgClassName }: { person: Person; sizes: string; className?: string; imgClassName?: string }) {
  const box = cn('aspect-[3/4] rounded-2xl', className)
  if (person.photo) return <Media media={{ focalY: 20, ...person.photo }} sizes={sizes} className={box} imgClassName={imgClassName} />
  return (
    <div aria-hidden className={cn('overflow-hidden bg-[#dbe7de]', box)}>
      <svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMax slice" className="size-full fill-[#b3cabb]">
        <circle cx="150" cy="168" r="62" />
        <path d="M22 400c0-86 54-138 128-138s128 52 128 138z" />
      </svg>
    </div>
  )
}
