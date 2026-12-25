import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import type { LexicalNode, RichText as RichTextType } from '@/types/content'

function render(node: LexicalNode, key: number): ReactNode {
  if (node.type === 'text') {
    const format = Number(node.format ?? 0)
    if (format & 1) return <strong key={key}>{node.text}</strong>
    if (format & 2) return <em key={key}>{node.text}</em>
    return node.text
  }
  const children = node.children?.map(render)
  if (node.type === 'heading') return node.tag === 'h3' ? <h3 key={key}>{children}</h3> : <h2 key={key}>{children}</h2>
  if (node.type === 'list') return node.tag === 'ol' ? <ol key={key}>{children}</ol> : <ul key={key}>{children}</ul>
  if (node.type === 'listitem') return <li key={key}>{children}</li>
  if (node.type === 'quote') return <blockquote key={key}>{children}</blockquote>
  if (node.direction === 'rtl')
    return (
      <p key={key} dir="rtl" lang="ar">
        {children}
      </p>
    )
  return <p key={key}>{children}</p>
}

/** Nanti bisa diganti komponen RichText dari @payloadcms/richtext-lexical/react. */
export function RichText({ data, className }: { data: RichTextType; className?: string }) {
  return <div className={cn('prose-ppm', className)}>{data.root.children?.map(render)}</div>
}
