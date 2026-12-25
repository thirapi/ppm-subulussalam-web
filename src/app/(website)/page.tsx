import { notFound } from 'next/navigation'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { RenderHero } from '@/heros/RenderHero'
import { getPage } from '@/lib/content'

export default async function HomePage() {
  const page = await getPage('home')
  if (!page) notFound()
  return (
    <>
      <RenderHero hero={page.hero} />
      <RenderBlocks blocks={page.layout} />
    </>
  )
}
