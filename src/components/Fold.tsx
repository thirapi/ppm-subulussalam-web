import { ChevronDown } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

/** Butir yang dibuka dengan ketukan, dipakai di layar kecil. */
export function Fold({ title, open, className, children }: { title: string; open?: boolean; className?: string; children: ReactNode }) {
  return (
    <details open={open} className="group/fold line border-b">
      <summary className={cn('flex min-h-14 cursor-pointer list-none items-center justify-between gap-5 py-3.5 [&::-webkit-details-marker]:hidden', className)}>
        <span className="text-balance">{title}</span>
        <ChevronDown size={20} aria-hidden className="shrink-0 transition-transform duration-300 group-open/fold:rotate-180" />
      </summary>
      <div className="pb-6">{children}</div>
    </details>
  )
}
