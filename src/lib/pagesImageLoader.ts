import pages from './pages.json'

/** Alamat foto di GitHub Pages; ukurannya dibuat oleh scripts/pages-images.mjs. */
export default function pagesImageLoader({ src, width }: { src: string; width: number }) {
  return `${pages.basePath}/img${src.replace(/^\/media/, '').replace(/\.\w+$/, '')}-${width}.webp`
}
