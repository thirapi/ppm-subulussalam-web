'use client'

import { ArrowRight, ChevronDown, Menu, UserRound, X } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { CMSLink } from '@/components/CMSLink'
import { Media } from '@/components/Media'
import { SocialIcon } from '@/components/SocialLinks'
import { cn } from '@/lib/cn'
import type { LinkField, NavItem } from '@/types/content'

/** Alamat halaman tanpa garis miring di akhir (situs statis memakainya). */
const useCurrentPath = () => usePathname().replace(/(.)\/$/, '$1')

const isActive = (item: NavItem, path: string) =>
  item.url ? path.startsWith(item.url) : item.children?.some((child) => child.url === path)

/** Menu desktop: panel selebar layar yang turun dari header. */
export function DesktopNav({ items }: { items: NavItem[] }) {
  const path = useCurrentPath()
  const [open, setOpen] = useState<string | null>(null)
  /** Berpindah antar menu yang sudah terbuka: isi berganti tanpa animasi turun lagi. */
  const [switching, setSwitching] = useState(false)
  const ref = useRef<HTMLElement>(null)
  const timer = useRef<number>(undefined)

  const show = (label: string | null) => {
    window.clearTimeout(timer.current)
    setSwitching(open !== null && label !== null)
    setOpen(label)
  }
  /** Jeda singkat, supaya kursor yang hanya melintas tidak membuka atau menutup menu. */
  const showSoon = (label: string | null, delay: number) => {
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => show(label), delay)
  }

  useEffect(() => {
    window.clearTimeout(timer.current)
    setOpen(null)
  }, [path])
  useEffect(() => {
    if (!open) return
    const key = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      ref.current?.querySelector<HTMLElement>('[aria-expanded="true"]')?.focus()
      setOpen(null)
    }
    // Tertutup saat kursor keluar dari seluruh header, bukan dari tombolnya saja,
    // supaya kursor bisa bergerak menyerong ke tautan mana pun.
    const header = ref.current?.closest('header')
    const leave = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setOpen(null), 200)
    }
    const outside = (event: Event) => !ref.current?.contains(event.target as Node) && setOpen(null)
    document.addEventListener('keydown', key)
    document.addEventListener('click', outside)
    document.addEventListener('focusin', outside)
    header?.addEventListener('pointerleave', leave)
    return () => {
      document.removeEventListener('keydown', key)
      document.removeEventListener('click', outside)
      document.removeEventListener('focusin', outside)
      header?.removeEventListener('pointerleave', leave)
    }
  }, [open])
  useEffect(() => () => window.clearTimeout(timer.current), [])

  return (
    <nav ref={ref} aria-label="Menu utama" className="hidden h-full items-stretch lg:flex">
      {items.map((item) => {
        const expanded = open === item.label
        const base = cn(
          'flex h-full items-center gap-1 border-b-[3px] border-transparent px-2.5 pt-[3px] font-medium whitespace-nowrap lg:max-xl:text-[15px] transition-colors hover:text-(--accent) xl:px-4',
          (expanded || (!open && isActive(item, path))) && 'border-(--accent) text-(--accent)',
        )
        if (item.url)
          return (
            <div key={item.label} onPointerEnter={(event) => event.pointerType === 'mouse' && showSoon(null, 140)}>
              <CMSLink link={{ label: item.label, url: item.url }} className={base} />
            </div>
          )
        return (
          <div
            key={item.label}
            onPointerEnter={(event) => event.pointerType === 'mouse' && showSoon(item.label, open ? 140 : 70)}
            onPointerLeave={(event) => event.pointerType === 'mouse' && window.clearTimeout(timer.current)}
          >
            <button
              type="button"
              className={cn(base, 'cursor-pointer')}
              aria-expanded={expanded}
              onClick={(event) => show(expanded && (event.nativeEvent as PointerEvent).pointerType !== 'mouse' ? null : item.label)}
            >
              {item.label}
              <ChevronDown size={16} aria-hidden className={cn('transition-transform duration-300', expanded && 'rotate-180')} />
            </button>
            {expanded && <NavPanel item={item} path={path} animate={!switching} onNavigate={() => setOpen(null)} />}
          </div>
        )
      })}
    </nav>
  )
}

function NavPanel({ item, path, animate, onNavigate }: { item: NavItem; path: string; animate: boolean; onNavigate: () => void }) {
  return (
    <>
      <div aria-hidden className={cn('pointer-events-none fixed inset-x-0 top-(--header) bottom-0 bg-[#061e15]/45', animate && 'fade-in')} />
      <div className={cn('absolute inset-x-0 top-full overflow-hidden border-t border-line bg-paper text-ink', animate && 'panel-in')}>
        <div className="wrap grid grid-cols-[1fr_300px] gap-x-14 py-10 xl:grid-cols-[1fr_360px]">
          <ul className="fade-in grid grid-cols-2 content-start gap-x-10">
            {item.children?.map((child) => (
              <li key={child.url} className="border-b border-line">
                <CMSLink
                  link={child}
                  onClick={onNavigate}
                  className={cn('group flex items-center justify-between gap-4 py-4 font-serif text-[1.45rem] leading-tight tracking-[-0.01em] hover:text-green', child.url === path && 'text-green')}
                >
                  {child.label}
                  <ArrowRight
                    size={19}
                    aria-hidden
                    className="shrink-0 -translate-x-2 opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
                  />
                </CMSLink>
              </li>
            ))}
          </ul>
          {item.media && <Media media={{ ...item.media, alt: '' }} sizes="360px" className="fade-in aspect-[3/2] rounded-xl" />}
        </div>
      </div>
    </>
  )
}

type MobileProps = { items: NavItem[]; cta: LinkField; login: LinkField; whatsapp: LinkField; instagram: LinkField }

export function MobileNav({ items, cta, login, whatsapp, instagram }: MobileProps) {
  const path = useCurrentPath()
  const [open, setOpen] = useState(false)

  useEffect(() => setOpen(false), [path])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const key = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', key)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', key)
    }
  }, [open])

  return (
    <div className="flex h-full lg:hidden">
      <button
        type="button"
        className="menu-toggle grid w-14 cursor-pointer place-items-center md:w-20"
        aria-expanded={open}
        aria-label={open ? 'Tutup menu' : 'Buka menu'}
        onClick={() => setOpen(!open)}
      >
        {open ? <X aria-hidden /> : <Menu aria-hidden />}
      </button>
      {open && (
        <nav aria-label="Menu utama" className="menu-panel fixed inset-x-0 top-(--header) bottom-0 flex flex-col overflow-y-auto border-t border-line bg-paper px-5 text-ink md:px-8">
          <div className="pb-6">
          {items.map((item) =>
            item.url ? (
              <CMSLink
                key={item.label}
                link={{ label: item.label, url: item.url }}
                onClick={() => setOpen(false)}
                className="block border-b border-line py-4 font-serif text-2xl"
              />
            ) : (
              <details key={item.label} className="group border-b border-line" open={isActive(item, path)}>
                <summary className="flex cursor-pointer list-none items-center justify-between py-4 font-serif text-2xl [&::-webkit-details-marker]:hidden">
                  {item.label}
                  <ChevronDown aria-hidden className="transition-transform group-open:rotate-180" />
                </summary>
                <ul className="pb-4">
                  {item.children?.map((child) => (
                    <li key={child.url}>
                      <CMSLink
                        link={child}
                        onClick={() => setOpen(false)}
                        className={cn('block py-2.5 text-lg', child.url === path && 'font-semibold text-green')}
                      />
                    </li>
                  ))}
                </ul>
              </details>
            ),
          )}
          </div>
          <div className="menu-foot">
            <div className="buttons">
              <CMSLink link={cta} variant="primary" onClick={() => setOpen(false)} />
              <CMSLink link={login} variant="outline" onClick={() => setOpen(false)} className="gap-2.5 border-line text-green hover:bg-tint">
                <UserRound size={19} aria-hidden />
                {login.label}
              </CMSLink>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <CMSLink link={whatsapp} className="inline-flex min-h-12 items-center gap-3 font-semibold">
                <SocialIcon url={whatsapp.url} size={24} />
                Tanya panitia
              </CMSLink>
              <CMSLink link={instagram} className="-mr-3 grid size-12 place-items-center">
                <SocialIcon url={instagram.url} size={24} />
                <span className="sr-only">{instagram.label}</span>
              </CMSLink>
            </div>
          </div>
        </nav>
      )}
    </div>
  )
}
