import Link from 'next/link'
import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import type { LinkField } from '@/types/content'

const styles = {
  plain: '',
  primary:
    'inline-flex min-h-12 items-center justify-center rounded-md bg-green px-6 py-3 font-semibold text-white hover:bg-green-deep',
  gold: 'inline-flex min-h-12 items-center justify-center rounded-md bg-gold px-6 py-3 font-semibold text-ink hover:bg-gold-soft',
  outline:
    'inline-flex min-h-12 items-center justify-center rounded-md border border-current px-6 py-3 font-semibold hover:bg-current/10',
  text: 'inline-flex min-h-11 items-center font-semibold underline decoration-1 underline-offset-[6px] hover:decoration-2',
}

type Props = {
  link: LinkField
  variant?: keyof typeof styles
  className?: string
  children?: ReactNode
  onClick?: () => void
}

export function CMSLink({ link, variant = 'plain', className, children, onClick }: Props) {
  const classes = cn(styles[variant], className)
  const content = children ?? link.label
  if (/^(https?:|tel:|mailto:)/.test(link.url)) {
    const tab = link.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {}
    return (
      <a href={link.url} className={classes} onClick={onClick} {...tab}>
        {content}
      </a>
    )
  }
  return (
    <Link href={link.url} className={classes} onClick={onClick}>
      {content}
    </Link>
  )
}
