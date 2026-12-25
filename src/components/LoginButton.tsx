import { UserRound } from 'lucide-react'
import { cn } from '@/lib/cn'
import type { Site } from '@/types/content'
import { CMSLink } from './CMSLink'

/** Tombol login untuk semua. Tujuannya diisi lewat `login.url` di content/site.ts. */
export function LoginButton({ login, className }: { login: Site['login']; className?: string }) {
  const classes = cn('inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 font-semibold whitespace-nowrap', className)
  const content = (
    <>
      <UserRound size={20} aria-hidden />
      {login.label}
    </>
  )
  if (login.url)
    return (
      <CMSLink link={{ label: login.label, url: login.url }} className={classes}>
        {content}
      </CMSLink>
    )
  return (
    <button type="button" className={classes}>
      {content}
    </button>
  )
}
