import type { CSSProperties } from 'react'
import { cn } from '@/lib/cn'

type Props = {
  as: 'h1' | 'h2' | 'h3' | 'span'
  children: string
  className?: string
  /** Ukuran terbesar dan terkecil di ponsel (px). */
  max?: number
  min?: number
  /** Lebar layar yang tidak terpakai judul: tepi halaman dan bantalan kartu (px). */
  inset?: number
  reveal?: boolean
}

/** Lebar rata-rata satu huruf Montserrat tebal terhadap ukurannya. */
const LETTER = 0.6

/**
 * Judul yang di ponsel mengecil seperlunya supaya tidak pecah baris, sampai layar 360px.
 * Judul yang terlalu panjang untuk itu dibuat muat dua baris.
 * Baris baru (\n) di teks menentukan tempat memotong di ponsel; di layar lebar dibaca sebagai spasi.
 */
export function Title({ as: Tag, children, className, max = 28, min = 18, inset = 40, reveal }: Props) {
  const longest = Math.max(...children.split('\n').map((line) => line.length))
  const room = 360 - inset
  const oneLine = longest * LETTER
  const twoLines = oneLine * 0.6
  const em = oneLine * min <= room ? oneLine : twoLines
  const fits = em * min <= room
  const style = { '--fit-max': `${max}px`, '--fit-inset': `${inset}px`, '--fit-em': em } as CSSProperties
  return (
    <Tag className={cn(className, fits && 'fit')} style={fits ? style : undefined} data-reveal={reveal ? '' : undefined}>
      {children}
    </Tag>
  )
}
