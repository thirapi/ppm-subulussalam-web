import Link from 'next/link'
import { Media } from '@/components/Media'
import { Section, SectionHead } from '@/components/Section'
import { cn } from '@/lib/cn'
import { formatDate, getPosts } from '@/lib/content'
import type { ArchiveBlock, Post } from '@/types/content'

export async function Archive({ heading, link, category, limit, layout = 'lead', tone, anchor }: ArchiveBlock) {
  const posts = await getPosts({ category, limit })
  if (!posts.length) return null
  return (
    <Section tone={tone} anchor={anchor}>
      {heading && <SectionHead heading={heading} link={link} />}
      {layout === 'split' && <SplitNews posts={posts} />}
      {layout === 'lead' && <NewsByYear posts={posts} />}
      {layout === 'mosaic' && <Mosaic posts={posts} />}
    </Section>
  )
}

const isPoster = ({ cover }: Post) => Boolean(cover && cover.height > cover.width)

export function PostCard({ post }: { post: Post }) {
  return (
    <Link href={`/berita/${post.slug}`} className="group grid grid-cols-[minmax(0,1fr)_5.75rem] items-start gap-5 py-5 sm:block sm:py-0">
      {post.cover && <Media media={{ ...post.cover, alt: '' }} sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 104px" className="order-last aspect-square rounded-md sm:rounded-xl" imgClassName="zoom" />}
      <div>
        <h3 className="line-clamp-4 font-display text-[1.05rem] leading-[1.27] underline-offset-4 group-hover:underline sm:mt-4 sm:text-[1.176rem]">{post.title}</h3>
        <p className="muted mt-2 text-[15px]">{formatDate(post.publishedAt)}</p>
      </div>
    </Link>
  )
}

/** Berita terbaru tampil besar, sisanya dikelompokkan per tahun. */
function NewsByYear({ posts: [first, ...rest] }: { posts: Post[] }) {
  const years = [...new Set(rest.map((post) => post.publishedAt.slice(0, 4)))]
  return (
    <>
      <Link href={`/berita/${first.slug}`} className="group grid items-center gap-x-14 gap-y-6 lg:grid-cols-2">
        {first.cover && (
          <Media
            media={{ ...first.cover, alt: '' }}
            sizes="(min-width: 1024px) 580px, 100vw"
            preload
            className={cn('rounded-2xl', isPoster(first) ? 'aspect-square lg:aspect-[4/5]' : 'aspect-[4/3]')}
            imgClassName="zoom"
          />
        )}
        <div>
          <h2 className="font-display text-[clamp(1.47rem,2.688vw,2.604rem)] leading-[1.15] tracking-[-0.02em] underline-offset-4 group-hover:underline">{first.title}</h2>
          <p className="muted mt-4 text-lg max-lg:line-clamp-3 lg:mt-5">{first.excerpt}</p>
          <p className="muted mt-4 text-[15px]">{formatDate(first.publishedAt)}</p>
        </div>
      </Link>
      {years.map((year) => (
        <div key={year} className="mt-14 md:mt-24">
          <h2 data-reveal="" className="sm:mb-8 border-b-2 border-current pb-4 font-display text-[clamp(2.016rem,3.36vw,3.024rem)] leading-[1.06] tracking-[-0.025em]">{year}</h2>
          <ul className="grid gap-x-8 sm:grid-cols-2 sm:gap-y-12 lg:grid-cols-3">
            {rest
              .filter((post) => post.publishedAt.startsWith(year))
              .map((post) => (
                <li key={post.id} data-reveal="" className="line max-sm:border-b">
                  <PostCard post={post} />
                </li>
              ))}
          </ul>
        </div>
      ))}
    </>
  )
}

/** Album dengan ukuran berselang-seling, berulang tiap tujuh album. */
const tiles = ['lg:col-span-4 lg:row-span-2', 'lg:col-span-2', 'lg:col-span-2', 'lg:col-span-3', 'lg:col-span-3', 'lg:col-span-2', 'lg:col-span-4']

function Mosaic({ posts }: { posts: Post[] }) {
  const lead = posts.find((post) => !isPoster(post)) ?? posts[0]
  const ordered = [lead, ...posts.filter((post) => post !== lead)]
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:auto-rows-[320px] lg:grid-cols-6 lg:gap-5">
      {ordered.map((post, i) => (
        <li key={post.id} data-reveal="" className={cn(tiles[i % tiles.length], i === 0 || (i === ordered.length - 1 && i % 2) ? 'max-lg:col-span-2 max-lg:aspect-[4/3]' : 'max-lg:aspect-[4/5] max-lg:sm:aspect-[4/3]')}>
          <Link href={`/berita/${post.slug}`} className="group relative flex h-full items-end overflow-hidden rounded-2xl bg-green-deep text-white">
            {post.cover && <Media media={{ ...post.cover, alt: '' }} sizes={i === 0 ? '(min-width: 1024px) 800px, 100vw' : '(min-width: 1024px) 600px, 50vw'} className="absolute inset-0" imgClassName="zoom" />}
            <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(6,30,21,.92)_0%,rgba(6,30,21,.66)_34%,rgba(6,30,21,0)_72%)]" />
            <div className="relative p-3 sm:p-5 lg:p-6">
              <h2 className={cn('line-clamp-3 font-display tracking-[-0.012em]', i === 0 ? 'text-[clamp(1.4rem,2.35vw,2.25rem)]' : 'text-[0.8rem] sm:text-[1.25rem]', 'leading-[1.22]')}>{post.title.replace(/^Galeri (?=\S)/, '')}</h2>
              <p className="mt-1.5 text-[15px]">{post.gallery.length > 1 ? `${post.gallery.length} foto` : formatDate(post.publishedAt)}</p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  )
}

/** Satu berita utama di kiri, sisanya daftar ringkas di kanan. */
function SplitNews({ posts: [first, ...rest] }: { posts: Post[] }) {
  return (
    <div className="grid gap-x-14 gap-y-10 lg:grid-cols-2">
      <Link href={`/berita/${first.slug}`} className="group block" data-reveal="">
        {first.cover && <Media media={{ ...first.cover, alt: '' }} sizes="(min-width: 1024px) 580px, 100vw" className={cn('rounded-2xl', isPoster(first) ? 'aspect-square' : 'aspect-[4/3]')} imgClassName="zoom" />}
        <h3 className="mt-5 max-w-[28ch] font-display text-[clamp(1.344rem,1.932vw,1.848rem)] leading-[1.19] tracking-[-0.015em] underline-offset-4 group-hover:underline">{first.title}</h3>
        <p className="muted mt-3 text-[15px]">{formatDate(first.publishedAt)}</p>
      </Link>
      <ul>
        {rest.map((post) => (
          <li key={post.id} className="line border-b first:-mt-5 last:border-b-0" data-reveal="">
            <Link href={`/berita/${post.slug}`} className="group grid grid-cols-[minmax(0,1fr)_5.75rem] items-start gap-5 py-5 sm:grid-cols-[1fr_8.5rem]">
              <div>
                <h3 className="line-clamp-3 font-display text-[1.05rem] leading-[1.27] underline-offset-4 group-hover:underline">{post.title}</h3>
                <p className="muted mt-2 text-[15px]">{formatDate(post.publishedAt)}</p>
              </div>
              {post.cover && <Media media={{ ...post.cover, alt: '' }} sizes="136px" className="aspect-square rounded-md" imgClassName="zoom" />}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
