import type { NextConfig } from 'next'
import posts from './src/content/posts.json'
import pages from './src/lib/pages.json'

const server: NextConfig = {
  async redirects() {
    return [
      { source: '/persyaratan', destination: '/penerimaan-santri-baru#syarat', permanent: true },
      { source: '/biaya-pendidikan', destination: '/penerimaan-santri-baru#biaya', permanent: true },
      // Alamat berita WordPress lama: /2026/12/04/judul-berita/
      ...posts
        .filter((p) => p.legacySlug !== p.slug)
        .map((p) => ({
          source: `/:y(\\d{4})/:m(\\d{2})/:d(\\d{2})/${p.legacySlug}`,
          destination: `/berita/${p.slug}`,
          permanent: true,
        })),
      { source: '/:y(\\d{4})/:m(\\d{2})/:d(\\d{2})/:slug', destination: '/berita/:slug', permanent: true },
    ]
  },
}

// GITHUB_PAGES=true: situs dibangun jadi file statis di folder out/. Tanpa server, pengalihan di atas tidak berlaku.
const githubPages: NextConfig = {
  output: 'export',
  basePath: pages.basePath,
  trailingSlash: true,
  images: {
    loader: 'custom',
    loaderFile: './src/lib/pagesImageLoader.ts',
    imageSizes: pages.widths.slice(0, 3),
    deviceSizes: pages.widths.slice(3),
  },
}

export default process.env.GITHUB_PAGES === 'true' ? githubPages : server
