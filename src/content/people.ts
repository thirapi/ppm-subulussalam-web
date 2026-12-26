import type { Person } from '@/types/content'

/**
 * Pimpinan dan pendidik. Untuk memasang foto: simpan berkasnya di public/media/pendidik/
 * (tegak, 3:4, minimal 900x1200), lalu isi `photo`. Selama kosong, tampil siluet.
 *
 *   photo: { url: '/media/pendidik/nama.jpg', width: 900, height: 1200, alt: 'Nama lengkap' }
 *
 * Foto ketua dan direktur juga dipakai di halaman sambutan masing-masing.
 */
export const ketua: Person = {
  name: 'Elidawati Ali Oemar',
  role: 'Ketua Yayasan',
  bio: 'Melanjutkan perjuangan ayahnya, almarhum Ali Oemar, guru agama yang mendirikan pondok bersama para sahabatnya.',
  link: { label: 'Baca sambutannya', url: '/sambutan-ketua-yayasan' },
}

export const direktur: Person = {
  name: 'Ifan Mulfiana',
  role: 'Direktur Perguruan',
  bio: 'Memimpin pondok dengan keyakinan bahwa generasi unggul lahir dari sinergi antara pesantren, keluarga, dan masyarakat.',
  link: { label: 'Baca sambutannya', url: '/sambutan-direktur-pondok' },
}

/** CONTOH: ganti setelah daftar nama dari pondok diterima. */
const nama = 'Nama lengkap, gelar'

export const pimpinan: Person[] = [
  { name: nama, role: 'Penasihat pondok' },
  { name: nama, role: 'Kepala Madrasah Tsanawiyah' },
  { name: nama, role: 'Kepala Madrasah Aliyah' },
]

export const asatidz: Person[] = Array.from({ length: 10 }, () => ({ name: nama, role: 'Mata pelajaran' }))
