'use client'

import { ArrowRight, ChevronDown } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { type CSSProperties, useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { CMSLink } from '@/components/CMSLink'
import { Media } from '@/components/Media'
import { LoginButton } from '@/components/LoginButton'
import { SocialIcon } from '@/components/SocialLinks'
import { cn } from '@/lib/cn'
import type { LinkField, NavItem, Site } from '@/types/content'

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
                  className={cn('group flex items-center justify-between gap-4 py-4 font-display text-[1.05rem] xl:text-[1.2rem] leading-tight tracking-[-0.01em] hover:text-green', child.url === path && 'text-green')}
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

type MobileProps = { items: NavItem[]; cta: LinkField; login: Site['login']; whatsapp: LinkField }

/**
 * Menu ponsel: satu bidang hijau turun dari atas layar, di belakang logo dan tombol menu.
 * Panel selalu ada di halaman dan digerakkan lewat CSS (.menu-panel), jadi buka dan tutupnya
 * sama-sama halus dan bisa dibalik di tengah gerakan.
 */
export function MobileNav({ items, cta, login, whatsapp }: MobileProps) {
  const path = useCurrentPath()
  const id = useId()
  const [open, setOpen] = useState(false)
  const [section, setSection] = useState<string | null>(null)
  const root = useRef<HTMLDivElement>(null)
  const panel = useRef<HTMLDivElement>(null)

  const toggle = () => {
    if (!open) {
      // Bagian yang sedang dibaca langsung terbuka.
      setSection(items.find((item) => item.children && isActive(item, path))?.label ?? null)
      panel.current?.scrollTo(0, 0)
    }
    setOpen(!open)
  }

  useEffect(() => setOpen(false), [path])
  useLayoutEffect(() => {
    if (!open) return
    const page = document.querySelectorAll<HTMLElement>('main, footer')
    document.body.style.overflow = 'hidden'
    page.forEach((part) => (part.inert = true))

    const header = root.current?.closest('header')
    // Tautan apa pun di header, termasuk logo dan halaman yang sedang dibuka, menutup menu.
    header?.removeAttribute('data-closing')
    const follow = (event: MouseEvent) => (event.target as Element).closest('a') && setOpen(false)
    header?.addEventListener('click', follow)

    // Layar melebar ke ukuran desktop (tablet diputar): tutup, supaya halaman tidak tetap terkunci.
    const desktop = matchMedia('(width >= 64rem)')
    const widen = () => desktop.matches && setOpen(false)
    desktop.addEventListener('change', widen)

    // CloseWatcher menangkap tombol kembali Android dan Esc; peramban lain cukup Esc.
    const Watcher = (window as { CloseWatcher?: new () => { onclose: (() => void) | null; destroy(): void } }).CloseWatcher
    const watcher = Watcher && new Watcher()
    if (watcher) watcher.onclose = () => setOpen(false)
    const key = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', key)
    return () => {
      document.body.style.overflow = ''
      page.forEach((part) => (part.inert = false))
      desktop.removeEventListener('change', widen)
      document.removeEventListener('keydown', key)
      header?.removeEventListener('click', follow)
      watcher?.destroy()
      // Selama panel naik, warna header menunggu sampai tepi panel melewatinya.
      header?.setAttribute('data-closing', '')
      setTimeout(() => header?.removeAttribute('data-closing'), 280)
    }
  }, [open])

  return (
    <div ref={root} className="flex h-full lg:hidden">
      <button
        type="button"
        className="menu-toggle grid w-16 cursor-pointer place-items-center md:w-[5.5rem]"
        aria-expanded={open}
        aria-controls={id}
        aria-label={open ? 'Tutup menu' : 'Buka menu'}
        onClick={toggle}
      >
        <span aria-hidden className="menu-icon" />
      </button>
      <nav id={id} aria-label="Menu utama" inert={!open} data-open={open || undefined} className="menu-panel">
        <div ref={panel} className="menu-scroll">
          <ul className="menu-list" data-focus={section ? '' : undefined}>
            {items.map((item, i) => {
              const expanded = open && section === item.label
              const row = 'menu-row flex w-full items-center justify-between gap-5 text-left font-display'
              return (
                <li key={item.label} className="menu-item" style={{ '--i': i } as CSSProperties} data-current={expanded || undefined}>
                  {item.url ? (
                    <CMSLink
                      link={{ label: item.label, url: item.url }}
                      className={cn(row, isActive(item, path) && 'text-gold-soft')}
                    />
                  ) : (
                    <>
                      <button
                        type="button"
                        className={cn(row, 'cursor-pointer')}
                        aria-expanded={expanded}
                        aria-controls={`${id}-${i}`}
                        onClick={(event) => {
                          const li = event.currentTarget.parentElement
                          setSection(expanded ? null : item.label)
                          // Sesudah terbuka, pastikan isinya tidak tertutup tombol di bawah.
                          if (!expanded) setTimeout(() => li?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 320)
                        }}
                      >
                        {item.label}
                        <ChevronDown aria-hidden className="menu-caret shrink-0" />
                      </button>
                      <div id={`${id}-${i}`} className="menu-sub" inert={!expanded}>
                        <ul>
                          {item.children?.map((child) => (
                            <li key={child.url} className="last:pb-4">
                              <CMSLink
                                link={child}
                               
                                className={cn('menu-link flex min-h-12 items-center text-[1.0625rem]', child.url === path && 'font-semibold text-gold-soft')}
                              />
                            </li>
                          ))}
                        </ul>
                      </div>
                    </>
                  )}
                </li>
              )
            })}
          </ul>
          <div className="menu-foot menu-item" style={{ '--i': items.length } as CSSProperties}>
            <CMSLink link={cta} variant="gold" className="mb-2 min-h-[3.25rem] w-full text-[1.0625rem] md:mb-0 md:w-auto" />
            <div className="menu-pair grid grid-cols-2 md:flex">
              <LoginButton login={login} className="menu-link md:px-6" />
              <CMSLink link={whatsapp} className="menu-link inline-flex min-h-12 items-center justify-center gap-2 font-semibold whitespace-nowrap md:px-6">
                <SocialIcon url={whatsapp.url} size={20} />
                Hubungi kami
              </CMSLink>
            </div>
          </div>
        </div>
      </nav>
    </div>
  )
}
