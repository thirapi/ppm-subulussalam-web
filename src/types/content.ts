/**
 * Bentuk data website. Nama dan susunannya mengikuti Payload (blockType, layout,
 * upload, richText Lexical), jadi nanti bisa diganti tipe dari payload-types.ts.
 */
export type Media = {
  url: string
  alt: string
  width: number
  height: number
  focalX?: number
  focalY?: number
}

export type LinkField = { label: string; url: string; newTab?: boolean }

export type LexicalNode = {
  type: string
  children?: LexicalNode[]
  text?: string
  format?: number | string
  tag?: string
  direction?: string | null
  [key: string]: unknown
}
export type RichText = { root: LexicalNode }

export type Tone = 'paper' | 'tint' | 'dark'

type Base = { id?: string; anchor?: string; tone?: Tone }

export type ScheduleDayBlock = Base & {
  blockType: 'scheduleDay'
  heading: string
  intro?: string
  link?: LinkField
  items: { time: string; title: string; description: string; media: Media }[]
}
export type ScheduleTableBlock = Base & {
  blockType: 'scheduleTable'
  note?: string
  groups: { title: string; sky: 'subuh' | 'pagi' | 'siang' | 'sore' | 'malam'; media?: Media; items: { time: string; activity: string }[] }[]
}
export type LevelsBlock = Base & {
  blockType: 'levels'
  variant?: 'cards' | 'panels'
  heading: string
  intro?: string
  items: {
    title: string
    subtitle: string
    media: Media
    facts: { label: string; value: string }[]
    link: LinkField
  }[]
}
export type RowListBlock = Base & {
  blockType: 'rowList'
  variant?: 'grid' | 'side' | 'large'
  heading: string
  intro?: string
  link?: LinkField
  rows: { title: string; description: string }[]
}
export type SplitBlock = Base & {
  blockType: 'split'
  heading: string
  link?: LinkField
  content?: RichText
  list?: string[]
  media?: Media
}
export type FeatureBlock = Base & {
  blockType: 'feature'
  heading: string
  text: string
  media: Media
  inset?: Media
  mediaSide?: 'left' | 'right'
  link?: LinkField
}
export type HighlightBlock = Base & {
  blockType: 'highlight'
  heading: string
  link?: LinkField
  story: { title: string; text: string; media: Media; link: LinkField }
  rows: { title: string; description: string }[]
}
export type AchievementsBlock = Base & {
  blockType: 'achievements'
  heading: string
  groups: { year: string; items: { result: string; event: string; level: string }[] }[]
}
export type ArchiveBlock = Base & {
  blockType: 'archive'
  heading?: string
  link?: LinkField
  category: 'berita' | 'galeri'
  limit?: number
  layout?: 'mosaic' | 'lead' | 'split'
}
export type QuoteBlock = Base & {
  blockType: 'quote'
  text: string
  note?: string
  name?: string
  role?: string
  media?: Media
}
export type StepsBlock = Base & {
  blockType: 'steps'
  heading: string
  steps: { title: string; description: string; link?: LinkField }[]
}
export type DetailsBlock = Base & {
  blockType: 'details'
  heading: string
  intro?: string
  rows: { label: string; value: string; link?: LinkField }[]
}
export type Person = { name: string; role: string; photo?: Media; bio?: string; link?: LinkField }
export type LeadersBlock = Base & { blockType: 'leaders'; heading: string; intro?: string; leads: Person[]; others?: Person[] }
export type TeachersBlock = Base & { blockType: 'teachers'; heading: string; intro?: string; people: Person[] }
export type LetterBlock = Base & {
  blockType: 'letter'
  content: RichText
  pull?: string
  /** Penulis naskah: fotonya di samping kutipan, namanya di akhir. */
  person?: Person
}
export type GalleryBlock = Base & { blockType: 'gallery'; heading?: string; intro?: string; images: Media[] }
export type CtaBlock = Base & {
  blockType: 'cta'
  heading: string
  text: string
  links: LinkField[]
  media?: Media
}

export type StatementBlock = Base & { blockType: 'statement'; text: string; link?: LinkField }
export type PhotoStripBlock = Base & { blockType: 'photoStrip'; images: Media[] }
export type CarouselBlock = Base & {
  blockType: 'carousel'
  heading: string
  intro?: string
  link?: LinkField
  items: { title: string; description: string; media: Media }[]
}

export type TourBlock = Base & {
  blockType: 'tour'
  heading: string
  intro?: string
  link?: LinkField
  items: { title: string; description: string; list?: string[]; media?: Media }[]
}
export type StackBlock = Base & {
  blockType: 'stack'
  heading: string
  intro?: string
  items: { title: string; points: string[]; media: Media }[]
}
export type WideBlock = Base & { blockType: 'wide'; media: Media; caption?: string }
export type MilestoneBlock = Base & {
  blockType: 'milestone'
  value: string
  label: string
  text: string
  items: { title: string; description: string; link?: LinkField }[]
}
export type WordListsBlock = Base & { blockType: 'wordLists'; heading: string; groups: { title: string; items: string[] }[] }
export type RelatedBlock = Base & {
  blockType: 'related'
  heading: string
  items: { link: LinkField; description: string; media: Media }[]
}
export type ContactBlock = Base & {
  blockType: 'contact'
  heading: string
  rows: { label: string; link: LinkField }[]
  mapUrl: string
  mapTitle: string
}

export type Block =
  | TourBlock
  | StackBlock
  | WideBlock
  | MilestoneBlock
  | WordListsBlock
  | RelatedBlock
  | ContactBlock
  | StatementBlock
  | PhotoStripBlock
  | CarouselBlock
  | ScheduleDayBlock
  | ScheduleTableBlock
  | LevelsBlock
  | RowListBlock
  | SplitBlock
  | FeatureBlock
  | HighlightBlock
  | AchievementsBlock
  | ArchiveBlock
  | QuoteBlock
  | StepsBlock
  | DetailsBlock
  | LetterBlock
  | LeadersBlock
  | TeachersBlock
  | GalleryBlock
  | CtaBlock

export type Hero =
  | {
      type: 'home'
      heading: string
      lead: string
      media: Media
      links: LinkField[]
      notice?: { items: { label: string; value: string }[]; link: LinkField }
    }
  | { type: 'page'; variant?: 'split' | 'wide' | 'full' | 'text' | 'night'; heading: string; lead?: string; person?: { name: string; role: string }; media?: Media; links?: LinkField[] }

export type Page = {
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta?: { title?: string; description?: string }
}

export type Post = {
  id: string
  slug: string
  title: string
  publishedAt: string
  category: 'berita' | 'galeri'
  cover: Media | null
  excerpt: string
  content: RichText
  gallery: Media[]
}

export type NavItem = { label: string; url?: string; children?: LinkField[]; media?: Media }
export type Site = {
  name: string
  shortName: string
  description: string
  logo: Media
  logoLight: Media
  nav: NavItem[]
  cta: LinkField
  whatsapp: LinkField
  phones: string[]
  address: string[]
  mapUrl: string
  instagram: LinkField
  /** Tanpa url, tombolnya tampil tetapi belum membuka apa pun. */
  login: { label: string; url?: string }
}
