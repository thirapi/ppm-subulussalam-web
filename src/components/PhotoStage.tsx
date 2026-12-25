import { cn } from '@/lib/cn'
import type { Media as MediaType } from '@/types/content'
import { Media } from './Media'

/** Bingkai yang menempel di layar; foto berganti halus sesuai butir yang aktif. */
export function PhotoStage({ photos, active, className }: { photos: MediaType[]; active: number; className?: string }) {
  return (
    <div className={cn('sticky top-[100px] h-[calc(100vh-124px)] max-h-[760px] overflow-hidden rounded-2xl', className)}>
      {photos.map((photo, i) => (
        <Media
          key={photo.url}
          media={photo}
          sizes="(min-width: 1024px) 680px, 100vw"
          className={cn('absolute inset-0 transition-opacity duration-700', i === active ? 'opacity-100' : 'opacity-0')}
          imgClassName={cn('transition-transform duration-[1400ms] ease-out', i === active ? 'scale-100' : 'scale-[1.06]')}
        />
      ))}
    </div>
  )
}
