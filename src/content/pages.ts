import { ar, doc, h, p, quote, ul } from '@/lib/lexical'
import type { CtaBlock, LexicalNode, Page, RelatedBlock } from '@/types/content'
import { media } from './media'
import proseData from './prose.json'
import { site, waUrl, waWaliUrl } from './site'

/** Teks asli dari website lama, per halaman: [jenis, isi]. */
const prose = proseData as unknown as Record<string, [string, string][]>
const at = (slug: string, i: number) => prose[slug][i][1]
const range = (slug: string, from: number, to: number) => prose[slug].slice(from, to + 1).map(([, value]) => value)
const paras = (slug: string, from: number, to: number): LexicalNode[] => range(slug, from, to).map(p)
/** Pasangan judul dan penjelasan yang berselang-seling. */
const pairs = (slug: string, from: number, to: number) => {
  const items = range(slug, from, to)
  return items.flatMap((title, i) => (i % 2 ? [] : [{ title: title.replace(/^\d+\.\s*/, ''), description: items[i + 1] }]))
}

/** Butir pendek tanpa titik di akhir. */
const points = (slug: string, from: number, to: number) => range(slug, from, to).map((value) => value.trim().replace(/\.$/, ''))

const formUrl = 'https://docs.google.com/forms/d/e/1FAIpQLSd_8ouRS32pkAgQAXDZy7U68HQfhk3SoIlOgUKLbYjtK0l6Bw/viewform'

const unggul = (i: number) => pairs('keunggulan', 2, 21)[i]

const program = (i: number) => pairs('program-unggulan', 1, 12)[i]

const cta: CtaBlock = {
  blockType: 'cta',
  heading: 'Pendaftaran santri baru\n2027/2028',
  text: 'Gelombang 2 dibuka Januari sampai Juni untuk jenjang MTs dan MA. Panitia siap menjawab pertanyaan Bapak dan Ibu lewat WhatsApp.',
  links: [
    { label: 'Lihat syarat dan alur', url: '/penerimaan-santri-baru' },
    { label: 'Tanya panitia', url: waUrl, newTab: true },
  ],
  media: media.udara,
}

/** Penutup untuk halaman yang berakhir malam: tanpa foto, langit malam melebur ke footer. */
const ctaMalam: CtaBlock = { ...cta, media: undefined }

type Card = RelatedBlock['items'][number]
const cards = {
  sejarah: { link: { label: 'Sejarah pondok', url: '/sejarah' }, description: 'Wakaf empat pendiri dan arti nama Subulussalam.', media: media.udara },
  visi: { link: { label: 'Visi dan misi', url: '/visi-dan-misi' }, description: 'Tujuh misi yang menuntun kegiatan pondok.', media: media.mushala },
  makna: { link: { label: 'Makna santri', url: '/makna-santri' }, description: 'Arti kata santri dan tujuh motto yang dipegang.', media: media.mushala2 },
  ketua: { link: { label: 'Sambutan ketua yayasan', url: '/sambutan-ketua-yayasan' }, description: 'Elidawati Ali Oemar tentang amanah para pendiri.', media: media.gedung },
  direktur: { link: { label: 'Sambutan direktur', url: '/sambutan-direktur-pondok' }, description: 'Ifan Mulfiana tentang pesantren dan keluarga.', media: media.gerbang },
  kurikulum: { link: { label: 'Kurikulum', url: '/akademik' }, description: 'Lima pilar yang menyusun pelajaran dan pembinaan.', media: media.labIpa },
  program: { link: { label: 'Program unggulan', url: '/program-unggulan' }, description: 'Dua belas program di asrama dan madrasah.', media: media.berbicara },
  keseharian: { link: { label: 'Kegiatan harian', url: '/kegiatan-harian' }, description: 'Jadwal santri dari pukul 03.50 sampai 22.00.', media: media.apel },
  fasilitas: { link: { label: 'Fasilitas', url: '/fasilitas' }, description: 'Mushala, laboratorium, ruang podcast, dan lapangan.', media: media.halaman },
} satisfies Record<string, Card>

const alumni = ['Universitas Al-Azhar, Kairo', 'Universitas Andalas', 'Universitas Negeri Padang', 'Universitas Telkom', 'Politeknik Pertanian Bogor', 'Politeknik Pelayaran Sumatera Barat', 'Poltekkes Jakarta II', 'TNI dan Polri']

const eksPutri = ['Panahan', 'Drumband', 'Podcast', 'Pramuka', 'Tapak Suci', 'Badminton', 'Tata boga', 'Merajut', 'Voli', 'Klub bahasa Arab', 'Klub bahasa Inggris', 'Tilawah', 'Hadroh', 'Multimedia']
const eksPutra = ['Panahan', 'Tapak Suci', 'Podcast', 'Futsal', 'Sepak bola', 'Mini soccer', 'Subulussalam Academy', 'Voli', 'Badminton', 'Tenis meja', 'Pramuka', 'Klub bahasa Arab', 'Klub bahasa Inggris', 'Multimedia', 'Tilawah']

export const pages: Page[] = [
  {
    slug: 'home',
    title: 'Beranda',
    hero: {
      type: 'home',
      heading: 'Tumbuh rabbani,\nmandiri, dan\nberprestasi',
      lead: 'Pondok pesantren berasrama untuk jenjang MTs dan MA di Lubuk Pandan, Padang Pariaman, Sumatera Barat.',
      media: media.halaqah,
      links: [
        { label: 'Daftar santri baru', url: '/penerimaan-santri-baru' },
        { label: 'Lihat keseharian santri', url: '#sehari' },
      ],
      notice: {
        items: [
          { label: 'Penerimaan santri baru', value: 'Tahun ajaran 2027/2028' },
          { label: 'Gelombang 2', value: 'Januari sampai Juni' },
          { label: 'Jenjang', value: 'MTs dan MA' },
        ],
        link: { label: 'Syarat dan cara mendaftar', url: '/penerimaan-santri-baru' },
      },
    },
    layout: [
      {
        blockType: 'statement',
        text: 'Mempersiapkan kader Islam berakhlak karimah dengan meluluskan santri yang bermental rabbani, mandiri, dan berprestasi',
        link: { label: 'Visi dan misi pondok', url: '/visi-dan-misi' },
      },
      {
        blockType: 'scheduleDay',
        anchor: 'sehari',
        heading: 'Satu hari di pondok',
        intro: 'Santri bangun pukul 03.50 dan beristirahat pukul 22.00. Ini sebagian yang mereka jalani di antaranya.',
        link: { label: 'Jadwal lengkap', url: '/kegiatan-harian' },
        items: [
          { time: '05.30', title: 'Tahfizh pagi', description: 'Menambah hafalan sesudah shalat Shubuh berjamaah.', media: media.mushala2 },
          { time: '07.45', title: 'Apel pagi', description: 'Doa bersama dan muhadatsah, latihan bercakap bahasa asing.', media: media.apel },
          { time: '08.00', title: 'Sekolah', description: 'Pelajaran madrasah di kelas dan laboratorium.', media: media.labIpa },
          { time: '12.30', title: 'Shalat Zhuhur', description: 'Berjamaah, seperti semua shalat wajib di pondok.', media: media.mushala },
          { time: '13.00', title: 'Makan siang', description: 'Bersama teman, sebelum kembali ke kelas.', media: media.makan },
          { time: '16.15', title: 'Ekstrakurikuler', description: 'Panahan, voli, futsal, Tapak Suci, podcast, dan lainnya.', media: media.memanah },
        ],
      },
      {
        blockType: 'levels',
        variant: 'panels',
        heading: 'Dua jenjang, satu pembinaan',
        intro: 'Santri belajar kurikulum nasional dan kurikulum pesantren, lalu melanjutkannya di asrama.',
        items: [
          {
            title: 'Madrasah Tsanawiyah',
            subtitle: 'Setingkat SMP',
            media: media.mikroskop,
            facts: [
              { label: 'Hafalan', value: 'Minimal 3 juz' },
              { label: 'Bahasa', value: 'Arab dan Inggris setiap hari' },
              { label: 'Bimbingan', value: 'Masuk MA atau SMA favorit' },
            ],
            link: { label: 'Tentang MTs', url: '/madrasah-tsanawiyah' },
          },
          {
            title: 'Madrasah Aliyah',
            subtitle: 'Setingkat SMA',
            media: media.labKomputer,
            facts: [
              { label: 'Hafalan', value: 'Minimal 4 juz' },
              { label: 'Bahasa', value: 'Arab dan Inggris setiap hari' },
              { label: 'Bimbingan', value: 'Masuk perguruan tinggi' },
            ],
            link: { label: 'Tentang MA', url: '/madrasah-aliyah' },
          },
        ],
      },
      {
        blockType: 'carousel',
        heading: 'Yang dilatih di luar kelas',
        link: { label: 'Semua program', url: '/program-unggulan' },
        items: [
          { title: 'Tahsin dan tahfizh', description: 'Hafalan dengan bimbingan tilawah yang tartil. Santri yang lebih cepat bisa ikut program Takhasus, 10 sampai 30 juz.', media: media.wisuda },
          { title: 'Public speaking dan imam muda', description: 'Latihan berbicara di depan umum, berdakwah, dan menjadi imam shalat.', media: media.berbicara },
          { title: 'Kewirausahaan', description: 'Praktik langsung, dari menyiapkan dagangan sampai melayani pembeli di Market Day.', media: media.marketDay },
          { title: 'Panahan', description: 'Latihan sore yang sudah membawa santri putri juara di tingkat provinsi.', media: media.memanah },
          { title: 'Siaran dan jurnalistik', description: 'Santri membuat program “Liputan PPMS” dan memakai ruang siaran pondok.', media: media.siaran },
        ],
      },
      {
        blockType: 'highlight',
        tone: 'dark',
        heading: 'Prestasi santri',
        link: { label: 'Semua prestasi', url: '/prestasi' },
        story: {
          title: 'Juara 1 lomba cerdas cermat\ndi Milad MTI Canduang ke-98',
          text: 'Tim santri PPM Subulussalam membawa pulang gelar juara dari Kabupaten Agam.',
          media: media.canduang,
          link: { label: 'Baca beritanya', url: '/berita/sabet-juara-1-lcc-di-milad-mti-canduang-ke-98-santri-ppm-subulussalam-ukir-prest' },
        },
        rows: [
          { title: 'Juara 2 IPA Competition', description: 'Zahra Zhafira, tingkat provinsi, 2026' },
          { title: 'Juara 1 MTQ', description: 'Toriqh Abdul Karim, Kabupaten Padang Pariaman, 2026' },
          { title: 'Juara 3 PAI Competition', description: 'Natasya Rahayu, tingkat provinsi, 2026' },
          { title: 'Juara 1 Bintang Qur’an TVRI', description: 'Najwa Alifah Rahman, tahfizh tingkat Sumatera Barat, 2026' },
        ],
      },
      { blockType: 'photoStrip', images: [media.gedung, media.marketDay2, media.halaman, media.wisuda, media.labBiologi, media.voli, media.kelasLuar, media.excellence, media.gerbang, media.belajarPutri] },
      {
        blockType: 'split',
        heading: 'Ke mana alumni melanjutkan',
        list: ['Universitas Al-Azhar, Kairo', 'Universitas Andalas', 'Universitas Negeri Padang', 'Universitas Telkom', 'Politeknik Pertanian Bogor', 'Politeknik Pelayaran Sumatera Barat', 'Poltekkes Jakarta II', 'TNI dan Polri', 'MAN IC Padang Pariaman', 'SMAN Agam Cendekia'],
        media: media.azhar,
        link: { label: 'Alumni menuju Al-Azhar', url: '/berita/alumni-menuju-al-azhar' },
      },
      { blockType: 'archive', tone: 'tint', heading: 'Kabar pesantren', link: { label: 'Semua berita', url: '/berita' }, category: 'berita', layout: 'split', limit: 5 },
      cta,
    ],
  },
  {
    slug: 'penerimaan-santri-baru',
    title: 'Penerimaan santri baru',
    hero: {
      type: 'page',
      heading: 'Penerimaan santri baru\n2027/2028',
      lead: 'Untuk jenjang MTs dan MA. Gelombang 1 sudah ditutup, gelombang 2 dibuka Januari sampai Juni.',
      media: media.belajarPutri,
      links: [
        { label: 'Isi formulir', url: '/pendaftaran' },
        { label: 'Tanya lewat WhatsApp', url: waUrl, newTab: true },
      ],
    },
    layout: [
      {
        blockType: 'steps',
        heading: 'Alur pendaftaran',
        steps: [
          { title: 'Pilih jenjang', description: 'MTs setingkat SMP, MA setingkat SMA.', link: { label: 'Bandingkan', url: '#jenjang' } },
          { title: 'Siapkan berkas', description: 'KTP orang tua, akta, KK, rapor, dan pas foto.', link: { label: 'Daftar berkas', url: '#syarat' } },
          { title: 'Isi formulir', description: 'Diisi daring oleh orang tua atau wali.', link: { label: 'Buka formulir', url: '/pendaftaran' } },
          { title: 'Tunggu kabar', description: 'Panitia menghubungi Bapak dan Ibu untuk langkah berikutnya.' },
        ],
      },
      {
        blockType: 'levels',
        anchor: 'jenjang',
        variant: 'panels',
        heading: 'Pilih jenjang',
        items: [
          {
            title: 'Madrasah Tsanawiyah',
            subtitle: 'Setingkat SMP',
            media: media.mikroskop,
            facts: [
              { label: 'Masuk', value: 'Kelas VII' },
              { label: 'Hafalan', value: 'Minimal 3 juz' },
            ],
            link: { label: 'Tentang MTs', url: '/madrasah-tsanawiyah' },
          },
          {
            title: 'Madrasah Aliyah',
            subtitle: 'Setingkat SMA',
            media: media.labKomputer,
            facts: [
              { label: 'Masuk', value: 'Kelas X' },
              { label: 'Hafalan', value: 'Minimal 4 juz' },
            ],
            link: { label: 'Tentang MA', url: '/madrasah-aliyah' },
          },
        ],
      },
      {
        blockType: 'details',
        anchor: 'syarat',
        heading: 'Berkas yang disiapkan',
        intro: 'Dua berkas terakhir hanya jika ada.',
        rows: [
          { label: 'KTP orang tua', value: 'Fotokopi 1 lembar' },
          { label: 'Akta kelahiran', value: 'Fotokopi 1 lembar' },
          { label: 'Kartu keluarga', value: 'Fotokopi 1 lembar' },
          { label: 'Rapor', value: 'Fotokopi halaman identitas diri, 1\u00a0lembar' },
          { label: 'Pas foto', value: 'Formal 3×4, 2 lembar' },
          { label: 'Piagam prestasi', value: 'Jika ada' },
          { label: 'Kartu KIP', value: 'Jika ada' },
        ],
      },
      {
        blockType: 'milestone',
        anchor: 'biaya',
        tone: 'tint',
        value: 'Rp200.000',
        label: 'uang pendaftaran',
        text: 'Untuk jenjang MTs dan MA. Rincian biaya pendidikan terbaru diberikan langsung oleh panitia.',
        items: [
          { title: 'Biaya pendidikan', description: 'Tanyakan rincian terbarunya kepada panitia.', link: { label: 'Tanya lewat WhatsApp', url: waUrl, newTab: true } },
          { title: 'Gelombang 2', description: 'Januari sampai Juni. Gelombang 1 sudah ditutup.' },
          { title: 'Sekretariat', description: site.address.join(', '), link: { label: 'Buka peta', url: site.mapUrl, newTab: true } },
          { title: 'Brosur', description: 'Dua halaman, bisa disimpan di ponsel.', link: { label: 'Lihat brosur', url: '#brosur' } },
        ],
      },
      {
        blockType: 'gallery',
        anchor: 'brosur',
        heading: 'Brosur',
        intro: 'Ketuk gambar untuk memperbesar.',
        images: [
          { url: '/media/brosur-1.jpg', width: 1536, height: 1086, alt: 'Brosur penerimaan murid baru: sebaran alumni, kegiatan, dan ekstrakurikuler' },
          { url: '/media/brosur-2.jpg', width: 1800, height: 1273, alt: 'Brosur penerimaan murid baru: prestasi, fasilitas, syarat, dan jadwal' },
        ],
      },
      { ...cta, heading: 'Siap mendaftar?', text: 'Isi formulirnya sekarang, atau tanyakan dulu kepada panitia lewat WhatsApp.', links: [{ label: 'Isi formulir', url: '/pendaftaran' }, { label: 'Tanya panitia', url: waUrl, newTab: true }] },
    ],
  },
  {
    slug: 'pendaftaran',
    title: 'Formulir pendaftaran',
    hero: {
      type: 'page',
      heading: 'Formulir pendaftaran',
      lead: 'Formulir dibuka di Google Forms dan meminta login akun Google. Setelah terkirim, panitia akan menghubungi Bapak dan Ibu.',
      links: [
        { label: 'Buka formulir', url: formUrl, newTab: true },
        { label: 'Daftar lewat WhatsApp', url: waUrl, newTab: true },
      ],
    },
    layout: [
      {
        blockType: 'details',
        heading: 'Sebelum mengisi',
        rows: [
          { label: 'Akun Google', value: 'Siapkan alamat Gmail. Jika tidak punya, hubungi panitia lewat WhatsApp.' },
          { label: 'Berkas', value: 'KTP orang tua, akta kelahiran, KK, rapor, dan pas foto 3×4.', link: { label: 'Lihat daftar berkas', url: '/penerimaan-santri-baru#syarat' } },
          { label: 'Uang pendaftaran', value: 'Rp200.000' },
        ],
      },
    ],
  },
  {
    slug: 'madrasah-tsanawiyah',
    title: 'Madrasah Tsanawiyah',
    hero: { type: 'page', heading: 'Madrasah Tsanawiyah', lead: 'Setingkat SMP, berasrama, dengan pelajaran madrasah dan pembinaan pesantren dalam satu hari yang sama.', media: media.mikroskop },
    layout: [
      {
        blockType: 'milestone',
        value: '3 juz',
        label: 'hafalan minimal selama belajar di\u00a0MTs',
        text: 'Santri yang lebih cepat bisa mengikuti program Takhasus, dengan target 10 sampai 30 juz.',
        items: [
          { title: 'Santri baru', description: at('program-unggulan', 15) },
          { title: 'Bahasa', description: at('program-unggulan', 17) },
          { title: 'Bimbingan belajar', description: at('program-unggulan', 19) },
          { title: 'Sains dan matematika', description: 'Program PRISMA, belajar terstruktur yang berpusat pada pemecahan masalah.' },
        ],
      },
      { blockType: 'wide', media: media.mikroskopGrup, caption: 'Praktikum biologi, bergantian memakai mikroskop.' },
      { blockType: 'feature', heading: 'Market Day', text: 'Santri MTs menyiapkan, memasak, dan menjual dagangannya sendiri kepada teman-teman di pondok.', media: media.marketDay2, inset: media.marketDay5, link: { label: 'Lihat fotonya', url: '/berita/market-day-ppm-subulussalam' } },
      { blockType: 'wordLists', tone: 'tint', heading: 'Ekstrakurikuler', groups: [{ title: 'Santri putri', items: eksPutri }, { title: 'Santri putra', items: eksPutra }] },
      cta,
    ],
  },
  {
    slug: 'madrasah-aliyah',
    title: 'Madrasah Aliyah',
    hero: { type: 'page', heading: 'Madrasah Aliyah', lead: 'Setingkat SMA, berasrama, dengan persiapan masuk perguruan tinggi dan pengabdian kepada masyarakat.', media: media.labKomputer },
    layout: [
      {
        blockType: 'milestone',
        value: '4 juz',
        label: 'hafalan minimal selama belajar di\u00a0MA',
        text: 'Santri yang lebih cepat bisa mengikuti program Takhasus, dengan target 10 sampai 30 juz.',
        items: [
          { title: 'Persiapan kuliah', description: at('program-unggulan', 21) },
          { title: 'Pengabdian', description: at('program-unggulan', 10) },
          { title: 'Kewirausahaan', description: at('program-unggulan', 12) },
          { title: 'Bahasa', description: at('program-unggulan', 17) },
        ],
      },
      { blockType: 'feature', tone: 'tint', mediaSide: 'right', heading: 'Liputan PPMS', text: 'Santri MA belajar siaran dan jurnalistik lewat program yang mereka bawakan sendiri.', media: media.siaran, inset: media.liputan, link: { label: 'Baca tentang programnya', url: '/berita/mengasah-bakat-di-balik-layar-program-liputan-ppms' } },
      { blockType: 'split', heading: 'Alumni melanjutkan ke', list: alumni, media: media.azhar, link: { label: 'Alumni menuju Al-Azhar', url: '/berita/alumni-menuju-al-azhar' } },
      { blockType: 'wordLists', tone: 'tint', heading: 'Ekstrakurikuler', groups: [{ title: 'Santri putri', items: eksPutri }, { title: 'Santri putra', items: eksPutra }] },
      cta,
    ],
  },
  {
    slug: 'akademik',
    title: 'Kurikulum',
    hero: { type: 'page', variant: 'wide', heading: 'Kurikulum Kader Islam\nBerakhlak Karimah', lead: 'Pelajaran madrasah, pembinaan pesantren, dan latihan kemandirian disusun sebagai satu kurikulum.', media: media.halaqah },
    layout: [
      { blockType: 'split', heading: 'Definisi dan makna', content: doc(p(at('akademik', 1)), p(at('akademik', 3)), ul([at('akademik', 4), at('akademik', 6), at('akademik', 7)])), link: { label: 'Tentang makna santri', url: '/makna-santri' } },
      {
        blockType: 'stack',
        heading: 'Lima pilar',
        items: [
          { title: 'Pendidikan ruhiyah', points: points('akademik', 12, 14), media: media.mushala2 },
          { title: 'Akhlak dan adab', points: points('akademik', 17, 19), media: media.makanBersama },
          { title: 'Ilmu pengetahuan', points: points('akademik', 21, 23), media: media.labIpa },
          { title: 'Kemandirian dan life skill', points: points('akademik', 25, 27), media: media.marketDay },
          { title: 'Kewirausahaan dan\nkepemimpinan umat', points: points('akademik', 29, 31), media: media.berbicara },
        ],
      },
      {
        blockType: 'details',
        tone: 'tint',
        heading: 'Struktur kurikulum',
        intro: 'Berbasis tauhid, menyatukan pembelajaran kelas dan asrama, serta memadukan kurikulum nasional, pesantren klasik, dan modern.',
        rows: [
          { label: 'Akademik', value: 'Kepondokan: Qur’an, Hadits, Fiqh (Safinatun Najah, Sulam Safinah), Bahasa Arab, Nahwu Sharaf, Washiyatul Banain, Tafsir Jalalain. Umum: IPA, IPS, Matematika, Bahasa Inggris.' },
          { label: 'Kepesantrenan', value: at('akademik', 43) },
          { label: 'Kemandirian dan skill', value: at('akademik', 45) },
        ],
      },
      { blockType: 'feature', mediaSide: 'right', heading: 'PRISMA', text: at('akademik', 47), media: media.labBiologi, inset: media.praktikum },
      {
        blockType: 'rowList',
        variant: 'side',
        tone: 'dark',
        heading: 'Harapan',
        intro: 'Dengan kurikulum ini, santri diharapkan:',
        rows: [
          { title: 'Menjadi kader Islam', description: 'Yang mengenal Allah dengan benar.' },
          { title: 'Berakhlak karimah', description: 'Dalam sikap, ucapan, dan perilaku.' },
          { title: 'Mampu berdikari', description: 'Dan menjadi pemimpin peradaban.' },
          { title: 'Bermanfaat bagi masyarakat luas', description: 'Dengan ilmu, amal, dan takwanya.' },
        ],
      },
      cta,
    ],
  },
  {
    slug: 'keunggulan',
    title: 'Keunggulan',
    hero: { type: 'page', variant: 'wide', heading: 'Keunggulan kurikulum', lead: at('keunggulan', 1).split('. ')[0] + '.', media: media.gedung },
    layout: [
      { blockType: 'rowList', heading: 'Yang menjadi dasar', rows: [unggul(1), unggul(0), unggul(8), unggul(9)] },
      {
        blockType: 'carousel',
        tone: 'tint',
        heading: 'Yang dilatih setiap hari',
        items: [
          { ...unggul(2), media: media.wisuda },
          { ...unggul(4), media: media.belajarPutri },
          { ...unggul(5), media: media.berbicara },
          { ...unggul(6), media: media.marketDay },
        ],
      },
      { blockType: 'rowList', variant: 'large', heading: 'Cara membina dan menilai', rows: [unggul(3), unggul(7)] },
      { blockType: 'related', tone: 'tint', heading: 'Lihat penerapannya', items: [cards.kurikulum, cards.program, cards.keseharian] },
    ],
  },
  {
    slug: 'program-unggulan',
    title: 'Program unggulan',
    hero: { type: 'page', heading: 'Program unggulan', lead: 'Dua belas program, dari pengasuhan di asrama sampai pelajaran di madrasah.', media: media.siaran },
    layout: [
      {
        blockType: 'tour',
        heading: 'Kepesantrenan dan pengasuhan',
        items: [
          { ...program(0), media: media.wisuda },
          { ...program(1), media: media.makanBersama },
          { ...program(2), media: media.berbicara },
          { ...program(3), media: media.subexTim },
          program(4),
          { ...program(5), media: media.marketDay },
        ],
      },
      { blockType: 'rowList', tone: 'tint', heading: 'Madrasah', rows: pairs('program-unggulan', 14, 25) },
      cta,
    ],
  },
  {
    slug: 'kompetensi-lulusan',
    title: 'Kompetensi lulusan',
    hero: { type: 'page', variant: 'wide', heading: 'Kompetensi lulusan', lead: 'Bekal yang dibawa santri saat menyelesaikan pendidikannya di pondok.', media: media.azhar },
    layout: [
      {
        blockType: 'rowList',
        variant: 'large',
        heading: 'Setelah lulus, santri',
        rows: [
          { title: 'Siap melanjutkan pendidikan', description: 'Lulus dengan kesiapan karakter, akademik, semangat juang yang tinggi, dan menjadi pembelajar sepanjang hayat untuk melanjutkan pendidikan ke jenjang selanjutnya.' },
          { title: 'Berkarakter rabbani', description: 'Bertauhidul Khalik dengan benar, berkarakter rabbani, dan berakhlak karimah.' },
          { title: 'Punya kecakapan hidup', description: 'Memiliki kecakapan hidup, keterampilan, dan jiwa kewirausahaan, serta berpengetahuan luas.' },
          { title: 'Hafal Al-Qur’an dan dua bahasa', description: 'Memiliki hafalan Al-Qur’an minimal 4–10 juz dan menguasai bahasa Arab dan Inggris.' },
          { title: 'Diterima di perguruan tinggi', description: 'Masuk dan diterima di perguruan tinggi negeri terbaik.' },
        ],
      },
      { blockType: 'split', tone: 'tint', heading: 'Ke mana alumni melanjutkan', list: alumni, media: media.kelas12, link: { label: 'Pendampingan masuk PTN kelas 12', url: '/berita/santri-kelas-12-subulussalam-dapat-pendampingan-ptn-dari-m-foundation' } },
      cta,
    ],
  },
  {
    slug: 'sejarah',
    title: 'Sejarah pondok',
    hero: { type: 'page', variant: 'wide', heading: 'Berawal dari wakaf\nempat pendiri', lead: 'Sejarah Pondok Pesantren Modern Subulussalam.', media: media.udara },
    layout: [
      { blockType: 'letter', content: doc(...paras('sejarah', 1, 3)), pull: 'Mereka mewakafkan aset pribadi untuk kemaslahatan generasi mendatang' },
      { blockType: 'quote', tone: 'tint', text: 'Subulussalam berarti jalan-jalan keselamatan', note: at('sejarah', 4), media: media.gerbang },
      { blockType: 'statement', text: at('sejarah', 5).replace(/\.$/, '') },
      { blockType: 'related', tone: 'tint', heading: 'Kenali pondok lebih jauh', items: [cards.visi, cards.ketua, cards.fasilitas] },
    ],
  },
  {
    slug: 'visi-dan-misi',
    title: 'Visi dan misi',
    hero: { type: 'page', variant: 'full', heading: 'Visi dan misi', media: media.mushala },
    layout: [
      { blockType: 'statement', text: 'Mempersiapkan kader Islam berakhlak karimah dengan meluluskan santri yang bermental rabbani, mandiri, dan berprestasi berdasarkan ilmu, amal, dan takwa kepada Allah' },
      {
        blockType: 'rowList',
        variant: 'side',
        tone: 'dark',
        heading: 'Misi',
        rows: [
          { title: 'Akidah dan ibadah', description: 'Menanamkan akidah yang kokoh dan ibadah yang benar berdasarkan Al-Qur’an dan Sunnah.' },
          { title: 'Akhlak', description: 'Membina akhlak mulia dalam kehidupan santri melalui keteladanan, pembiasaan, dan penguatan nilai-nilai karakter Islami.' },
          { title: 'Ilmu', description: 'Menyelenggarakan pendidikan yang terpadu antara ilmu agama dan ilmu umum secara seimbang, dengan mengedepankan semangat belajar, berpikir kritis, dan rasa ingin tahu.' },
          { title: 'Kemandirian', description: 'Mewujudkan kemandirian santri dalam berpikir, bersikap, dan bertindak melalui program kepemimpinan, life skill, dan kewirausahaan.' },
          { title: 'Prestasi', description: 'Mengembangkan potensi dan prestasi santri baik dalam bidang akademik, tahfidz, bahasa, maupun bidang non-akademik sesuai bakat dan minat.' },
          { title: 'Khidmat kepada umat', description: 'Menumbuhkan jiwa sosial dan kepedulian terhadap umat dengan membentuk karakter santri yang siap berkhidmat di tengah masyarakat.' },
          { title: 'Lingkungan', description: 'Membangun lingkungan pesantren yang nyaman, tertib, bersih, dan berbudaya Qur’ani untuk menunjang tumbuhnya pribadi yang berilmu, beramal, dan bertakwa.' },
        ],
      },
      { blockType: 'related', heading: 'Bagaimana misi ini dijalankan', items: [cards.kurikulum, cards.program, cards.keseharian] },
    ],
  },
  {
    // Portal wali santri belum ada. Bila sudah, arahkan `login.url` di site.ts ke alamat portalnya.
    slug: 'wali-santri',
    title: 'Login wali santri',
    hero: {
      type: 'page',
      heading: 'Login wali santri',
      lead: 'Portal wali santri belum dibuka. Untuk kabar dan perkembangan santri, hubungi pondok lewat WhatsApp.',
      media: media.makan,
      links: [{ label: 'Tanya lewat WhatsApp', url: waWaliUrl, newTab: true }],
    },
    layout: [{ blockType: 'related', heading: 'Kabar dari pondok', items: [cards.keseharian, cards.fasilitas, cards.program] }],
  },
  {
    slug: 'sambutan-ketua-yayasan',
    title: 'Sambutan ketua yayasan',
    hero: { type: 'page', heading: 'Menjaga api perjuangan', person: { name: 'Elidawati Ali Oemar', role: 'Ketua Yayasan' }, media: media.gedung },
    layout: [
      { blockType: 'letter', content: doc(...paras('sambutan-ketua-yayasan', 3, 11)), pull: 'Bukan sekadar menjaga bangunan fisik, tetapi menjaga api perjuangan', name: 'Elidawati Ali Oemar', role: 'Ketua Yayasan Pondok Pesantren Modern Subulussalam' },
      { blockType: 'related', tone: 'tint', heading: 'Baca juga', items: [cards.direktur, cards.sejarah, cards.visi] },
    ],
  },
  {
    slug: 'sambutan-direktur-pondok',
    title: 'Sambutan direktur',
    hero: { type: 'page', heading: 'Pesantren, keluarga,\ndan masyarakat', person: { name: 'Ifan Mulfiana', role: 'Direktur Perguruan' }, media: media.gerbang },
    layout: [
      { blockType: 'letter', content: doc(...paras('sambutan-direktur-pondok', 1, 7)), pull: 'Membentuk generasi unggul membutuhkan sinergi antara pesantren, keluarga, dan masyarakat', name: 'Ifan Mulfiana', role: 'Direktur Perguruan, Pondok Pesantren Modern Subulussalam' },
      { blockType: 'related', tone: 'tint', heading: 'Baca juga', items: [cards.ketua, cards.makna, cards.kurikulum] },
    ],
  },
  {
    slug: 'makna-santri',
    title: 'Makna santri',
    hero: { type: 'page', variant: 'full', heading: 'Memahami makna santri', media: media.mushala2 },
    layout: [
      {
        blockType: 'letter',
        content: doc(
          ...paras('makna-santri', 1, 2),
          ar('يَا أَيُّهَا النَّاسُ أَنْتُمُ الْفُقَرَاءُ إِلَى اللَّهِ وَاللَّهُ هُوَ الْغَنِيُّ الْحَمِيدُ'),
          quote(at('makna-santri', 4)),
          ...paras('makna-santri', 5, 7),
          ar(at('makna-santri', 8)),
          quote(at('makna-santri', 9).replace('sejaka', 'sejak').replace('”', '')),
          p(at('makna-santri', 10)),
          ar('فَاسْأَلُوا أَهْلَ الذِّكْرِ إِنْ كُنْتُمْ لَا تَعْلَمُونَ'),
          quote(at('makna-santri', 12)),
        ),
      },
      { blockType: 'rowList', variant: 'side', tone: 'dark', heading: 'Motto santri', rows: pairs('makna-santri', 14, 27) },
      { blockType: 'related', heading: 'Baca juga', items: [cards.visi, cards.kurikulum, cards.keseharian] },
    ],
  },
  {
    slug: 'kegiatan-harian',
    title: 'Kegiatan harian',
    hero: { type: 'page', variant: 'night', heading: 'Dari 03.50\nsampai 22.00', lead: 'Jadwal kegiatan harian santri, dari bangun tidur sampai istirahat malam.' },
    layout: [
      {
        blockType: 'scheduleTable',
        note: 'Rincian dan jenis kegiatan dapat berubah, menyesuaikan kebutuhan pondok.',
        groups: [
          {
            title: 'Sebelum matahari terbit',
            sky: 'subuh',
            media: media.mushala2,
            items: [
              { time: '03.50', activity: 'Bangun tidur, mandi pagi' },
              { time: '04.40', activity: 'Shalat Tahajjud, tahfizh pertama' },
              { time: '05.00', activity: 'Shalat Shubuh berjamaah' },
              { time: '05.30', activity: 'Tahfizh kedua' },
            ],
          },
          {
            title: 'Pagi',
            sky: 'pagi',
            media: media.apel,
            items: [
              { time: '07.00', activity: 'Persiapan sekolah, piket asrama pagi' },
              { time: '07.15', activity: 'Makan pagi' },
              { time: '07.45', activity: 'Apel pagi dan muhadatsah' },
              { time: '08.00', activity: 'Belajar di sekolah' },
            ],
          },
          {
            title: 'Siang',
            sky: 'siang',
            media: media.makan,
            items: [
              { time: '12.30', activity: 'Shalat Zhuhur berjamaah' },
              { time: '13.00', activity: 'Makan siang' },
              { time: '13.30', activity: 'Belajar di sekolah' },
              { time: '15.00', activity: 'Istirahat, persiapan shalat Ashar' },
            ],
          },
          {
            title: 'Sore',
            sky: 'sore',
            media: media.voli,
            items: [
              { time: '15.30', activity: 'Shalat Ashar berjamaah, zikir petang' },
              { time: '16.15', activity: 'Ekstrakurikuler' },
              { time: '17.15', activity: 'Piket asrama, mandi, makan malam, persiapan shalat Maghrib' },
            ],
          },
          {
            title: 'Malam',
            sky: 'malam',
            items: [
              { time: '18.15', activity: 'Shalat Maghrib berjamaah' },
              { time: '18.55', activity: 'Tahfizh ketiga' },
              { time: '19.40', activity: 'Shalat Isya berjamaah' },
              { time: '20.30', activity: 'Pelajaran kepondokan' },
              { time: '21.30', activity: 'Konseling bersama pembina santri' },
              { time: '22.00', activity: 'Istirahat' },
            ],
          },
        ],
      },
      ctaMalam,
    ],
  },
  {
    slug: 'fasilitas',
    title: 'Fasilitas',
    hero: { type: 'page', variant: 'wide', heading: 'Fasilitas pondok', lead: 'Lingkungan hijau yang sejuk dan tertata rapi di Lubuk Pandan, Padang Pariaman.', media: media.halaman },
    layout: [
      {
        blockType: 'tour',
        heading: 'Berkeliling pondok',
        items: [
          { title: 'Masjid dan mushala', description: 'Tempat santri shalat berjamaah dan beribadah bersama.', media: media.mushala },
          { title: 'Laboratorium', description: 'Untuk praktik sains, komputer, dan bahasa.', list: ['Laboratorium IPA', 'Laboratorium komputer dan multimedia', 'Laboratorium bahasa (BLKK)'], media: media.labKomputer },
          { title: 'Ruang podcast', description: 'Ruang siaran untuk klub podcast dan program Liputan PPMS.', media: media.siaran },
          { title: 'Lapangan olahraga', description: 'Dipakai setiap sore untuk ekstrakurikuler.', list: ['Mini soccer', 'Futsal', 'Voli', 'Takraw', 'Area memanah', 'Tenis meja'], media: media.excellence },
          { title: 'Kelas luar dan pendopo', description: 'Meja dan bangku di bawah atap terbuka, untuk belajar di luar kelas.', media: media.kelasLuar },
        ],
      },
      { blockType: 'split', tone: 'tint', heading: 'Juga tersedia', list: ['Asrama', 'Ruang kelas digital', 'Perpustakaan digital', 'Ruang kesehatan', 'Aula yayasan', 'Mini market dan kantin', 'Bus santri'] },
      cta,
    ],
  },
  {
    slug: 'prestasi',
    title: 'Prestasi',
    hero: { type: 'page', heading: 'Prestasi santri', lead: 'Hasil lomba santri MTs dan MA dari tahun ke tahun.', media: media.wisuda },
    layout: [
      {
        blockType: 'related',
        heading: 'Cerita dari lomba',
        items: [
          { link: { label: 'Juara 1 cerdas cermat di Milad MTI Canduang', url: '/berita/sabet-juara-1-lcc-di-milad-mti-canduang-ke-98-santri-ppm-subulussalam-ukir-prest' }, description: 'Tim santri menang di Kabupaten Agam.', media: media.canduang },
          { link: { label: 'Dua gelar di Galaksi Fourpa Cup', url: '/berita/borong-gelar-di-galaksi-fourpa-cup-santri-ppm-subulussalam-tunjukkan-eksistensi' }, description: 'Lomba tingkat Cabang Dinas Wilayah II di SMAN 4 Pariaman.', media: media.fourpa },
          { link: { label: 'Subulussalam Excellence 2025', url: '/berita/subulussalam-excellence-2025' }, description: 'Foto kompetisi yang digelar di pondok sendiri.', media: media.subexTim },
        ],
      },
      {
        blockType: 'achievements',
        tone: 'tint',
        heading: 'Daftar prestasi',
        groups: [
          {
            year: '2026',
            items: [
              { result: 'Juara 2', event: 'IPA Competition', level: 'Provinsi' },
              { result: 'Juara 3', event: 'PAI Competition', level: 'Provinsi' },
              { result: 'Juara 1', event: 'MTQ', level: 'Kabupaten' },
              { result: 'Juara 1', event: 'Bintang Qur’an TVRI, tahfizh 3 juz MA putri', level: 'Provinsi' },
              { result: 'Juara 1', event: 'Lomba cerdas cermat Milad MTI Canduang ke-98', level: 'Regional' },
              { result: 'Juara 1', event: 'Lomba tahfizh IAI Pariaman', level: 'Provinsi' },
              { result: 'Juara 2', event: 'Cerdas Qur’an', level: 'Provinsi' },
              { result: 'Juara 2', event: 'Festival Archery Merdeka, panahan putri SMA', level: 'Provinsi' },
              { result: 'Juara 3', event: 'Saicom Olympic MAN 2 Padang', level: 'Provinsi' },
              { result: 'Juara 1', event: 'OSN IPS', level: 'Kabupaten' },
              { result: 'Juara 2', event: 'OSN Matematika', level: 'Kabupaten' },
              { result: 'Juara 1', event: 'OMI IPA', level: 'Kabupaten' },
              { result: 'Juara 1', event: 'OMI IPS', level: 'Kabupaten' },
              { result: 'Juara 3', event: 'Olimpiade Bahasa Arab ke-9', level: 'Kabupaten' },
              { result: 'Finalis', event: 'Olimpiade Bahasa Inggris dan IPA, RLA Fest IV', level: 'Nasional' },
              { result: 'Peserta', event: 'Jambore Nasional', level: 'Nasional' },
            ],
          },
          {
            year: '2025',
            items: [
              { result: 'Juara 1', event: 'Lomba tahfizh 5 juz putri, UIN Bukittinggi', level: 'Provinsi' },
              { result: 'Juara 1', event: 'Lomba tahfizh putri, SMAN 1 Pariaman', level: 'Provinsi' },
              { result: 'Juara 1', event: 'English Speech Contest', level: 'Provinsi' },
              { result: 'Juara 2', event: 'MTQ tingkat SMA, MA, dan pondok, UIN Imam Bonjol Padang', level: 'Provinsi' },
              { result: 'Juara 2', event: 'MHQ putra, UPI Ducation', level: 'Provinsi' },
              { result: 'Juara 3', event: 'OMI Biologi Terintegrasi', level: 'Kabupaten' },
            ],
          },
          {
            year: '2024',
            items: [
              { result: 'Medali emas', event: 'ISC Matematika Terintegrasi', level: '' },
              { result: 'Medali emas', event: 'Kejuaraan Pencak Silat Sumatera Championship Series 2', level: 'Nasional' },
              { result: 'Medali perunggu', event: 'Piala Gubernur, panahan', level: 'Provinsi' },
              { result: 'Juara 1', event: 'Olimpiade Bahasa Arab ke-7', level: 'Kabupaten' },
              { result: 'Juara 3', event: 'Olimpiade IPA, RLA Fest II', level: 'Nasional' },
              { result: 'Juara 3', event: 'Cerdas Qur’an, Al Kautsar Smart Competition', level: 'Provinsi' },
              { result: 'Juara 3', event: 'KSM Biologi Terintegrasi', level: 'Kabupaten' },
              { result: 'Juara 3', event: 'OSN Biologi', level: 'Kabupaten' },
              { result: 'Juara 3', event: 'Olimpiade Bahasa Inggris Online', level: 'Kabupaten' },
              { result: 'Terpilih', event: 'Paskibraka Kabupaten Padang Pariaman', level: 'Kabupaten' },
            ],
          },
          {
            year: 'Lainnya',
            items: [
              { result: 'Juara 1', event: 'Festival Archery Merdeka, panahan antar bantalan putri SMA', level: 'Provinsi' },
              { result: 'Juara 1', event: 'Lomba Tenlisious, cabang MHQ', level: 'Provinsi' },
              { result: 'Medali', event: 'Tapak Suci: emas, perak, dan perunggu', level: 'Provinsi' },
              { result: 'Medali emas', event: 'Kejurnas Pencak Silat Riau, Sumbar, Jambi', level: 'Regional' },
            ],
          },
        ],
      },
      cta,
    ],
  },
  {
    slug: 'galeri',
    title: 'Galeri',
    hero: { type: 'page', heading: 'Galeri', lead: 'Foto kegiatan, lingkungan, dan acara di pondok.' },
    layout: [{ blockType: 'archive', category: 'galeri', layout: 'mosaic' }],
  },
  {
    slug: 'berita',
    title: 'Berita',
    hero: { type: 'page', heading: 'Kabar pesantren', lead: 'Prestasi, kegiatan, dan kunjungan di PPM Subulussalam.' },
    layout: [{ blockType: 'archive', category: 'berita', layout: 'lead' }],
  },
  {
    slug: 'kontak',
    title: 'Kontak',
    hero: { type: 'page', heading: 'Hubungi atau\nkunjungi kami', lead: 'Untuk pendaftaran, kerja sama, dan kunjungan.', media: media.gerbang },
    layout: [
      {
        blockType: 'contact',
        heading: 'Kontak dan alamat',
        rows: [
          { label: 'WhatsApp penerimaan santri baru', link: { label: 'Kirim pesan', url: waUrl, newTab: true } },
          ...site.phones.map((phone, i) => ({ label: i ? 'Telepon kedua' : 'Telepon', link: { label: phone, url: `tel:+62${phone.slice(1).replaceAll('-', '')}` } })),
          { label: 'Instagram', link: { label: '@ppm_subulussalam', url: site.instagram.url, newTab: true } },
          { label: 'Alamat, buka di Google Maps', link: { label: 'Kp. Panyalai, Nagari Lubuk Pandan,\nKec. 2x11 Enam Lingkung,\nPadang Pariaman, Sumatera Barat 25584', url: site.mapUrl, newTab: true } },
        ],
        mapUrl: 'https://www.google.com/maps?q=Pondok+Pesantren+Modern+Subulussalam+Lubuk+Pandan+Padang+Pariaman&output=embed',
        mapTitle: 'Peta lokasi pondok',
      },
    ],
  },
]
