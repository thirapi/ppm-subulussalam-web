import { CMSLink } from '@/components/CMSLink'

export default function NotFound() {
  return (
    <div className="wrap py-28">
      <h1 className="h1">Halaman tidak ditemukan</h1>
      <p className="muted mt-5 max-w-[48ch] text-lg">Alamatnya mungkin sudah berubah. Coba mulai dari beranda atau lihat berita terbaru.</p>
      <div className="mt-8 flex flex-wrap gap-6">
        <CMSLink link={{ label: 'Ke beranda', url: '/' }} variant="primary" />
        <CMSLink link={{ label: 'Lihat berita', url: '/berita' }} variant="text" />
      </div>
    </div>
  )
}
