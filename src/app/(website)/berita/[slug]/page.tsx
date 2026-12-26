import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { PostCard } from '@/blocks/Archive/Component'
import { CMSLink } from '@/components/CMSLink'
import { Photos } from '@/components/Photos.client'
import { RichText } from '@/components/RichText'
import { Section, SectionHead } from '@/components/Section'
import { cn } from '@/lib/cn'
import { formatDate, getPost, getPosts } from '@/lib/content'
import { plainText } from '@/lib/phrases'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return (await getPosts()).map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug)
  if (!post) return {}
  return { title: plainText(post.title), description: plainText(post.excerpt), openGraph: { images: post.cover ? [post.cover.url] : [] } }
}

export default async function PostPage({ params }: Props) {
  const post = await getPost((await params).slug)
  if (!post) notFound()
  const album = post.category === 'galeri'
  const others = (await getPosts({ category: post.category })).filter(({ id }) => id !== post.id).slice(0, 3)
  const back = album ? { label: 'Semua galeri', url: '/galeri' } : { label: 'Semua berita', url: '/berita' }
  const hasText = Boolean(post.content.root.children?.length)
  const { cover } = post
  const landscape = Boolean(cover && cover.width > cover.height * 1.2 && cover.width >= 1000)
  const portrait = Boolean(cover && !landscape)

  return (
    <>
      <article className="wrap pt-5 pb-14 md:pt-12 md:pb-24">
        <CMSLink link={back} variant="text" />
        <h1 className="rise mt-4 max-w-[24ch] font-display text-[clamp(1.722rem,4.032vw,3.612rem)] leading-[1.11] tracking-[-0.024em]">{post.title}</h1>
        <p className="muted rise rise-2 mt-5">{formatDate(post.publishedAt)}</p>
        {cover && !album && landscape && (
          <Image
            src={cover.url}
            alt={cover.alt}
            width={cover.width}
            height={cover.height}
            sizes="(min-width: 1240px) 1176px, 100vw"
            preload
            className="rise rise-3 mt-10 h-auto max-h-[76vh] w-full rounded-2xl object-cover"
            style={{ objectPosition: `50% ${cover.focalY ?? 50}%` }}
          />
        )}
        {(hasText || (portrait && !album)) && (
          <div className={cn('mt-10 md:mt-14', portrait && !album && 'grid items-start gap-x-16 gap-y-8 lg:grid-cols-[5fr_7fr]')}>
            {cover && portrait && !album && (
              <Image
                src={cover.url}
                alt={cover.alt}
                width={cover.width}
                height={cover.height}
                sizes="(min-width: 1024px) 480px, 100vw"
                preload
                className="h-auto w-full rounded-xl lg:sticky lg:top-28"
              />
            )}
            {hasText && <RichText data={post.content} className={cn('text-lg md:text-[19px]', !portrait && !album && 'mx-auto')} />}
          </div>
        )}
        {post.gallery.length > 0 && (
          <div className="mt-12">
            <Photos images={post.gallery} />
          </div>
        )}
      </article>
      <Section tone="tint">
        <SectionHead heading={album ? 'Galeri lainnya' : 'Berita lainnya'} link={back} />
        <ul className="grid gap-x-8 max-sm:-mt-7 sm:grid-cols-2 sm:gap-y-10 lg:grid-cols-3">
          {others.map((other) => (
            <li key={other.id} data-reveal="" className="line max-sm:border-b max-sm:last:border-b-0">
              <PostCard post={other} />
            </li>
          ))}
        </ul>
      </Section>
    </>
  )
}
