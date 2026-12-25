import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { RenderHero } from '@/heros/RenderHero'
import { getPage, getPages } from '@/lib/content'
import { plainText } from '@/lib/phrases'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return (await getPages()).filter((page) => page.slug !== 'home').map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = await getPage((await params).slug)
  if (!page) return {}
  const lead = page.hero.lead
  const description = page.meta?.description ?? lead
  return { title: plainText(page.meta?.title ?? page.title), description: description && plainText(description) }
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  const page = slug === 'home' ? undefined : await getPage(slug)
  if (!page) notFound()
  return (
    <>
      <RenderHero hero={page.hero} />
      <RenderBlocks blocks={page.layout} />
    </>
  )
}
