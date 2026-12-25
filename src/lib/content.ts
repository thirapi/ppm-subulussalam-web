import 'server-only'
import { pages as pagesData } from '@/content/pages'
import postsData from '@/content/posts.json'
import { site as siteData } from '@/content/site'
import { keepAll, keepPhrases } from './phrases'
import type { Page, Post, Site } from '@/types/content'

/**
 * Satu-satunya pintu data website. Saat pindah ke Payload, ganti isi fungsi di
 * file ini dengan payload.find(); komponen tidak perlu disentuh.
 */
const site = keepAll(siteData)
const pages = keepAll(pagesData)
const posts = keepAll(postsData as unknown as Post[])

export async function getSite(): Promise<Site> {
  return site
}

export async function getPages(): Promise<Page[]> {
  return pages
}

export async function getPage(slug: string): Promise<Page | undefined> {
  return pages.find((page) => page.slug === slug)
}

export async function getPosts(options: { category?: Post['category']; limit?: number } = {}): Promise<Post[]> {
  const found = posts.filter((post) => !options.category || post.category === options.category)
  return found.slice(0, options.limit)
}

export async function getPost(slug: string): Promise<Post | undefined> {
  return posts.find((post) => post.slug === slug)
}

export const formatDate = (iso: string) =>
  keepPhrases(new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(iso)))
