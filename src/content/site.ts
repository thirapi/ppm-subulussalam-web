import type { Site } from '@/types/content'
import { media } from './media'

const wa = (text: string) => `https://wa.me/6281283849018?text=${encodeURIComponent(text)}`
export const waUrl = wa('Assalamu’alaikum, saya ingin bertanya tentang penerimaan santri baru PPM Subulussalam.')
export const waWaliUrl = wa('Assalamu’alaikum, saya wali santri PPM Subulussalam dan ingin bertanya tentang anak saya.')

export const site: Site = {
  name: 'Pondok Pesantren Modern Subulussalam',
  shortName: 'PPM Subulussalam',
  description: 'Pondok pesantren berasrama untuk jenjang MTs dan MA di Lubuk Pandan, Padang Pariaman, Sumatera Barat.',
  logo: { url: '/media/logo.png', width: 1456, height: 392, alt: 'Pondok Pesantren Modern Subulussalam' },
  logoLight: { url: '/media/logo-putih.png', width: 1014, height: 224, alt: 'Pondok Pesantren Modern Subulussalam' },
  nav: [
    {
      label: 'Tentang',
      media: media.mushala,
      children: [
        { label: 'Sejarah pondok', url: '/sejarah' },
        { label: 'Visi dan misi', url: '/visi-dan-misi' },
        { label: 'Makna santri', url: '/makna-santri' },
        { label: 'Sambutan ketua yayasan', url: '/sambutan-ketua-yayasan' },
        { label: 'Sambutan direktur', url: '/sambutan-direktur-pondok' },
        { label: 'Kontak', url: '/kontak' },
      ],
    },
    {
      label: 'Pendidikan',
      media: media.labIpa,
      children: [
        { label: 'Madrasah Tsanawiyah', url: '/madrasah-tsanawiyah' },
        { label: 'Madrasah Aliyah', url: '/madrasah-aliyah' },
        { label: 'Kurikulum', url: '/akademik' },
        { label: 'Keunggulan', url: '/keunggulan' },
        { label: 'Program unggulan', url: '/program-unggulan' },
        { label: 'Kompetensi lulusan', url: '/kompetensi-lulusan' },
      ],
    },
    {
      label: 'Kehidupan santri',
      media: media.marketDay,
      children: [
        { label: 'Kegiatan harian', url: '/kegiatan-harian' },
        { label: 'Fasilitas', url: '/fasilitas' },
        { label: 'Prestasi', url: '/prestasi' },
        { label: 'Galeri', url: '/galeri' },
      ],
    },
    { label: 'Berita', url: '/berita' },
  ],
  cta: { label: 'Daftar santri baru', url: '/penerimaan-santri-baru' },
  login: { label: 'Login wali santri', url: '/wali-santri' },
  whatsapp: { label: 'WhatsApp', url: waUrl, newTab: true },
  phones: ['0813-7365-2839', '0853-5608-2377'],
  address: ['Kp. Panyalai, Nagari Lubuk Pandan', 'Kec. 2x11 Enam Lingkung', 'Padang Pariaman, Sumatera Barat 25584'],
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Pondok+Pesantren+Modern+Subulussalam+Lubuk+Pandan+Padang+Pariaman',
  instagram: { label: 'Instagram', url: 'https://www.instagram.com/ppm_subulussalam/', newTab: true },
}
