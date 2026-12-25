'use client'

import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import Image from 'next/image'
import { useRef, useState } from 'react'
import { cn } from '@/lib/cn'
import type { Media } from '@/types/content'

const control = 'grid size-12 cursor-pointer place-items-center rounded-full bg-white/10 text-white hover:bg-white/25'

/** Kumpulan foto; tiap foto bisa dibuka penuh layar. */
export function Photos({ images }: { images: Media[] }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState(0)
  const many = images.length > 1
  const move = (step: number) => setIndex((i) => (i + step + images.length) % images.length)
  const image = images[index]

  return (
    <>
      <ul className={cn('gap-3 sm:gap-5', many ? 'columns-2' : 'max-w-[520px] columns-1', images.length > 2 && 'lg:columns-3')}>
        {images.map((item, i) => (
          <li key={item.url} data-reveal="" className="mb-3 break-inside-avoid sm:mb-5">
            <button
              type="button"
              aria-label={`Perbesar: ${item.alt}`}
              className="group block w-full cursor-zoom-in overflow-hidden rounded-lg bg-tint"
              onClick={() => {
                setIndex(i)
                dialog.current?.showModal()
              }}
            >
              <Image
                src={item.url}
                alt={item.alt}
                width={item.width}
                height={item.height}
                sizes={images.length > 2 ? '(min-width: 1024px) 400px, (min-width: 640px) 50vw, 50vw' : '(min-width: 640px) 600px, 100vw'}
                className="zoom h-auto w-full"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label="Foto penuh layar"
        className="lightbox m-0 h-dvh max-h-none w-screen max-w-none bg-[#061e15]/95 text-white"
        onClick={(event) => event.target === event.currentTarget && dialog.current?.close()}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft') move(-1)
          if (event.key === 'ArrowRight') move(1)
        }}
      >
        <div className="flex h-full flex-col gap-3 p-3 md:p-6">
          <div className="flex items-center justify-between gap-4">
            <p className="tabular-nums">{many && `${index + 1} dari ${images.length}`}</p>
            <button type="button" className={control} onClick={() => dialog.current?.close()} aria-label="Tutup">
              <X aria-hidden size={22} />
            </button>
          </div>
          <div className="relative min-h-0 flex-1">
            <Image key={image.url} src={image.url} alt={image.alt} fill sizes="100vw" className="object-contain" />
          </div>
          <div className="flex min-h-12 items-center justify-between gap-4">
            <p className="max-w-[70ch] text-[15px]">{image.alt}</p>
            {many && (
              <div className="flex shrink-0 gap-2">
                <button type="button" className={control} onClick={() => move(-1)} aria-label="Foto sebelumnya">
                  <ArrowLeft aria-hidden size={20} />
                </button>
                <button type="button" className={control} onClick={() => move(1)} aria-label="Foto berikutnya">
                  <ArrowRight aria-hidden size={20} />
                </button>
              </div>
            )}
          </div>
        </div>
      </dialog>
    </>
  )
}
