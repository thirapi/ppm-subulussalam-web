// Membuat tiap foto di public/media dalam beberapa lebar (webp) ke out/img.
// GitHub Pages tidak punya server pengolah gambar. Dijalankan sesudah `next build` mode statis.
import { mkdir, readdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const { widths } = JSON.parse(await readFile('src/lib/pages.json', 'utf8'))
const files = (await readdir('public/media', { recursive: true })).filter((file) => /\.(jpe?g|png|webp)$/i.test(file))

for (const file of files) {
  const target = path.join('out/img', file.replace(/\.\w+$/, ''))
  await mkdir(path.dirname(target), { recursive: true })
  const image = sharp(path.join('public/media', file)).rotate()
  const quality = file.endsWith('.png') ? 90 : 76
  await Promise.all(
    widths.map((width) => image.clone().resize({ width, withoutEnlargement: true }).webp({ quality }).toFile(`${target}-${width}.webp`)),
  )
}
console.log(`${files.length} foto, ${files.length * widths.length} ukuran`)
