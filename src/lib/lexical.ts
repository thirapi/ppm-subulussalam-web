import type { LexicalNode, RichText } from '@/types/content'

/** Pembuat isi rich text dalam format Lexical, format yang juga disimpan Payload. */
const text = (value: string): LexicalNode => ({ type: 'text', text: value, format: 0, version: 1 })
const el = (type: string, children: LexicalNode[], extra: object = {}): LexicalNode => ({
  type,
  children,
  direction: 'ltr',
  format: '',
  indent: 0,
  version: 1,
  ...extra,
})

export const p = (value: string) => el('paragraph', [text(value)])
export const ar = (value: string) => el('paragraph', [text(value)], { direction: 'rtl' })
export const h = (value: string, tag: 'h2' | 'h3' = 'h2') => el('heading', [text(value)], { tag })
export const quote = (value: string) => el('quote', [text(value)])
export const ul = (items: string[]) =>
  el(
    'list',
    items.map((item, i) => el('listitem', [text(item)], { value: i + 1 })),
    { listType: 'bullet', tag: 'ul', start: 1 },
  )
export const doc = (...children: LexicalNode[]): RichText => ({ root: el('root', children) })
