# Website PPM Subulussalam

Desain baru untuk ppmsubulussalam.ponpes.id. Next.js 16, React 19, Tailwind 4, TypeScript.
Belum memakai CMS: isi masih di file, tetapi bentuknya sudah mengikuti Payload 3.

```bash
pnpm install
pnpm dev        # http://localhost:3100
pnpm build && pnpm start
```

`NEXT_PUBLIC_SITE_URL` diisi alamat publik saat rilis (untuk gambar pratinjau tautan).

## Pratinjau di GitHub Pages

https://thirapi.github.io/ppm-subulussalam-web/ terbit otomatis tiap ada push ke `main` (`.github/workflows/pages.yml`).
`pnpm build:pages` membangun versi statisnya ke `out/`, termasuk foto dalam beberapa ukuran. Versi ini tidak diindeks
mesin pencari, dan pengalihan alamat WordPress lama di `next.config.ts` hanya jalan di server biasa.

## Susunan

| Folder | Isi |
|---|---|
| `src/app/(website)` | Rute. `[slug]` untuk semua halaman, `berita/[slug]` untuk berita dan album |
| `src/blocks` | Satu folder per blok. `RenderBlocks.tsx` memetakan `blockType` ke komponen |
| `src/heros` | Hero `home` dan `page` |
| `src/Header`, `src/Footer` | Menu dan footer |
| `src/content` | Isi sementara: `site.ts`, `pages.ts`, `people.ts` (pimpinan dan pendidik), `media.ts`, `posts.json`, `prose.json` |
| `src/lib/content.ts` | Satu-satunya pintu data |
| `src/types/content.ts` | Bentuk data tiap blok |

## Gerak

Tanpa library. Aturannya ada di bagian akhir `globals.css`, dan semua mati jika `prefers-reduced-motion`.

- `data-reveal=""` pada elemen: muncul sekali saat masuk layar (`RevealObserver.client.tsx`).
- `rise`, `hero-zoom`: gerak hero saat halaman dibuka.
- `statement`, `strip`, `drift`: mengikuti gulir lewat CSS `animation-timeline`. Browser lama menampilkan versi diam.

- `widen`, `stack-card`: foto yang melebar dan kartu yang menumpuk, juga lewat CSS.

## Header

Hero gelap diberi `data-overlay`; header lalu tembus pandang di atasnya dan memutih saat digulir (`.site-header` di
`globals.css`). Halaman dengan hero terang otomatis memakai header putih. Tinggi header ada di `--header`.

## Tata letak ponsel

Blok disusun ulang di layar sempit, tidak sekadar ditumpuk: `tour` menempelkan foto di bawah header, `stack` digeser ke samping,
`rowList` grid dengan lebih dari tiga butir dan footer memakai `Fold`, berita dan `related` menjadi baris bergambar kecil, galeri dua kolom.

Judul memakai `components/Title.tsx`: di ponsel mengecil seperlunya supaya tidak pecah baris sampai 360px; `\n` di isi menentukan
tempat memotong. Tombol Login belum punya tujuan; isi `login.url` di `content/site.ts` bila sistemnya sudah ada.

## Susunan halaman

Tiap halaman punya satu blok khas, supaya tidak seragam: jadwal harian (langit subuh sampai malam), kurikulum
(`stack`), fasilitas dan program (`tour`), MTs, MA, dan biaya (`milestone`), prestasi (saringan tingkat lomba), galeri (`mosaic`).
Naskah panjang sengaja tanpa animasi. Halaman berakhir dengan `cta` atau `related`, jangan dibiarkan buntu.

## Asal pola tiap blok

Loomis Chaffee (jadwal harian, kartu lanjutan), Avenues (kalimat visi, kartu geser), Blundell's (panel jenjang,
deretan foto), Melbourne (berita), Harvard dan RLA (gerak masuk), Unhas (dasar tipografi dan garis judul).

## Memindahkan ke Payload

1. Salin `src` (kecuali `content`) dan `public/media` ke aplikasi Payload, di grup rute `(website)`.
   Tambahkan `tailwindcss`, `@tailwindcss/postcss`, `clsx`, `tailwind-merge`, `lucide-react`, dan `postcss.config.mjs`.
2. Buat koleksi `pages` (`title`, `slug`, `hero`, `layout` bertipe blocks) dan tambahkan `category`, `excerpt`,
   `gallery` pada `posts`. Buat `config.ts` di tiap folder blok; slug blok = `blockType` di `types/content.ts`.
3. Jadikan `Site` sebuah global. Di aplikasi multi-tenant, jadikan koleksi per tenant.
4. Ganti isi fungsi di `src/lib/content.ts` dengan `payload.find()`. Komponen tidak berubah.
5. Isi berita sudah berformat Lexical, jadi `posts.json` bisa langsung dimasukkan lewat skrip seed.

Yang perlu disesuaikan saat itu: Payload menyimpan daftar teks (`list`, `address`, `phones`) sebagai array objek,
bukan array string.

## Istilah yang tidak boleh terpotong

`src/lib/phrases.ts` menjaga istilah seperti "Padang Pariaman" atau "Juara 1" tetap sebaris. Diterapkan otomatis ke semua isi di
`lib/content.ts`; tambahkan istilah baru ke daftarnya.
