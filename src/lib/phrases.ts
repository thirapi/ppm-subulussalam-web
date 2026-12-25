/**
 * Menjaga satu istilah tetap sebaris: "Padang Pariaman", "Juara 1", "Al-Qur’an".
 * Spasi di dalamnya diganti spasi tak terputus. Tambahkan istilah baru ke daftar di bawah;
 * usahakan paling panjang sekitar 20 huruf supaya tetap muat di kolom sempit.
 */
const phrases = `
Padang Pariaman|Nagari Lubuk Pandan|Lubuk Pandan|2x11 Enam Lingkung|Sumatera Barat|Enam Lingkung|Kota Pariaman|IAI Pariaman|UIN Imam Bonjol|UIN Bukittinggi|Agam Cendekia
Pondok Pesantren|Pesantren Modern|Modern Subulussalam|PPM Subulussalam|MTsS Subulussalam|MA Plus Subulussalam|MTs Plus Subulussalam|MTsS|Subulussalam Academy
Ketua Yayasan|Direktur Perguruan|Direktur Pondok|Orang Tua|Wali Santri|Santri Baru|Santri Putra|Santri Putri|Bapak dan Ibu|Guru Agama|Pimpinan Pondok
Elidawati Ali Oemar|Ali Oemar|Ifan Mulfiana|Natasya Rahayu|Zahra Zhafira|Toriqh Abdul Karim|Najwa Alifah Rahman|Naufal Aulia Deslim|Aulia Deslim|Miss Glem|Mahyeldi Ansharullah|Lathifur Rasyid|Habibie Rasyid|Sandy Salma
Madrasah Tsanawiyah|Madrasah Aliyah|Madrasah Indonesia|MTs dan MA|MA atau SMA|SMA favorit|Perguruan Tinggi|TNI dan Polri|Tarbiyah Islamiyah
Bahasa Arab|Bahasa Inggris|Bahasa Internasional|Arab dan Inggris|Bahasa Asing
Kader Islam|Akhlak Karimah|Berakhlak Karimah|Berakhlak Mulia|Mental Rabbani|Bermental Rabbani|Amal Jariyah|Jati Diri|Tauhidul Khalik|Taukhidul Khalik|Tarbiyah Imaniyah|Puasa Sunnah|Generasi Qur’ani|Generasi Qurani|Generasi Muda
Nabi Muhammad|Allah Subhanahu|Allah SWT|Wa Ta’ala|‘alaihi wasallam|Rasul Utusan-Nya|Surat Fatir|Khusnul Khotimah|Warahmatullahi Wabarakatuh|Maha Terpuji|Maha Kaya
Shalat Tahajjud|Shalat Shubuh|Shalat Zhuhur|Shalat Ashar|Shalat Maghrib|Shalat Isya|Shalat Wajib|Shalat Berjamaah
Life Skill|Life Skills|Soft Skill|Soft Skills|Public Speaking|Deep Learning|Problem Solving|Boarding School|Digital Literacy|Mini Market|Mini Soccer|Market Day|Tapak Suci|Sepak Bola|Tenis Meja|Tata Boga|Ruang Podcast|Ruang Siaran|Ruang Kelas|Bus Santri
Cerdas Cermat|Cerdas Qur’an|Bintang Qur’an|Pencak Silat|Bedah Buku|Tim Soshum|Kakak Asuh|Duta Dakwah|Buku Bulanan|Apel Pagi|Tanggung Jawab|Bertanggung Jawab|Kerja Keras|Kerja Sama|Terima Kasih|Daya Saing|Masa Depan|Sejak Dini|Rasa Syukur|Rasa Bangga|Doa Bersama|Civitas Akademika|Sarana Prasarana|Sumber Daya|Salah Satu|Tidak Hanya|Sepanjang Hayat|Ilmu Pengetahuan|Ilmu Diniyah|Ilmu Umum
Milad MTI Canduang|MTI Canduang|Galaksi Fourpa CUP|Galaksi Fourpa|Universitas Al-Azhar|Bidang Studi|Bedah Buku Bulanan|PIJAR SUBEX|Cabang Dinas|Kemenag Sumbar|Al Kautsar|Bintang Quran|M Foundation|V-Cot SMA|IPA Competition|PAI Competition|Olimpiade Sains|Archery Merdeka|Piala Gubernur|Tingkat Provinsi|Tingkat Kabupaten|Tingkat Nasional|Tingkat Wilayah
Kompetensi Lulusan|Program Unggulan|Visi dan Misi|Makna Santri|Kegiatan Harian|Uang Pendaftaran|Pas Foto|Liputan PPMS|Google Maps|Siap UTBK|Kurikulum Nasional
`
  .trim()
  .split(/[|\n]/)
  .sort((a, b) => b.length - a.length)

const month = 'Januari|Februari|Maret|April|Mei|Juni|Juli|Agustus|September|Oktober|November|Desember'
const patterns = [
  phrases.join('|'),
  `\\d{1,2} (?:${month})(?: \\d{4})?`,
  `(?:${month}) (?:\\d{4}|sampai (?:${month}))`,
  '(?:minimal )?\\d+(?:(?:–|-| sampai | dan )\\d+)? (?:juz|lembar|foto|tahun|jam|murid|medali)',
  '(?:Juara|Peringkat|Kelas|Gelombang|Series|Tahun|Bidang|SUBEX|EXPO) (?:\\d+|[IVX]+|Umum)',
  '(?:pukul|Dari|sampai) \\d{2}\\.\\d{2}',
  '(?:SMPN|SMAN|MAN|MTsN) \\d+(?: (?:Kota )?[A-Z][a-z]+)?|MAN IC',
  '(?:Kp|Kec|H|Hj|Ust|HR|QS|No)\\. [\\dA-Z][\\w’-]+',
  'RLA Fest(?: [IVX]+)?',
].map((source) => new RegExp(`(?<![\\p{L}\\d])(?:${source})(?![\\p{L}\\d])`, 'giu'))

const NBSP = '\u00a0'
/** Tak terlihat; melarang baris dipotong sesudah tanda hubung atau garis miring. */
const JOIN = '\u2060'

export function keepPhrases(text: string): string {
  let out = text
  for (const pattern of patterns) out = out.replace(pattern, (match) => match.replaceAll(' ', NBSP))
  return out.replace(/(?<=[\p{L}\d])([-/])(?=[\p{L}\d])/gu, `$1${JOIN}`).replace(/(?<=\d)–(?=\d)/g, `–${JOIN}`)
}

/** Kebalikannya, untuk judul tab dan pratinjau tautan. */
export const plainText = (text: string) => text.replaceAll(NBSP, ' ').replaceAll(JOIN, '').replaceAll('\n', ' ')

const skip = new Set(['url', 'mapUrl', 'slug', 'legacySlug', 'id', 'blockType', 'type', 'variant', 'category', 'publishedAt', 'level', 'sky', 'alt'])

/** Menerapkan keepPhrases ke semua teks di dalam isi. */
export function keepAll<T>(value: T): T {
  if (typeof value === 'string') return keepPhrases(value) as T
  if (Array.isArray(value)) return value.map(keepAll) as T
  if (value && typeof value === 'object')
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, skip.has(key) ? item : keepAll(item)])) as T
  return value
}
