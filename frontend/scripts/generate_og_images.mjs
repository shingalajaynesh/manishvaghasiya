// Generates 1200x630 social share images (WhatsApp / Facebook / X / LinkedIn).
// Run: node scripts/generate_og_images.mjs
import sharp from 'sharp'
import path from 'path'
import { fileURLToPath } from 'url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'public')
const W = 1200
const H = 630
const BG = '#fbf4ea'

const textSvg = (lines, x, y) => {
  const parts = lines
    .map(
      (l, i) =>
        `<text x="${x}" y="${y + (l.dy ?? i * 60)}" font-family="Arial, Helvetica, sans-serif" font-size="${l.size}" font-weight="${l.weight || 700}" fill="${l.color || '#3b2416'}">${l.text}</text>`
    )
    .join('')
  return Buffer.from(`<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">${parts}</svg>`)
}

async function cover(file, height) {
  return sharp(path.join(root, file)).resize({ height, fit: 'inside' }).png().toBuffer()
}

async function siteImage() {
  const photo = await sharp(path.join(root, 'manish/opt/hero-stage.webp')).resize(560, H, { fit: 'cover' }).toBuffer()
  const book1 = await cover('books/images/opt/jivan-jitvu-che-cover.webp', 300)
  const book2 = await cover('books/images/opt/man-haryu-to-badhu-haryu-cover.webp', 300)
  const b1 = await sharp(book1).metadata()
  await sharp({ create: { width: W, height: H, channels: 3, background: BG } })
    .composite([
      { input: photo, left: 0, top: 0 },
      {
        input: textSvg(
          [
            { text: 'Manish Vaghasiya', size: 54, dy: 0 },
            { text: 'Transformational Speaker &amp; Author', size: 28, weight: 500, color: '#ae5831', dy: 48 },
            { text: 'Gujarati books for students,', size: 26, weight: 500, dy: 110 },
            { text: 'parents &amp; families', size: 26, weight: 500, dy: 146 },
          ],
          600,
          90
        ),
        left: 0,
        top: 0,
      },
      { input: book1, left: 610, top: 290 },
      { input: book2, left: 610 + (b1.width || 200) + 30, top: 290 },
    ])
    .jpeg({ quality: 82 })
    .toFile(path.join(root, 'og-image.jpg'))
}

async function bookImage(coverFile, out, title, price) {
  const c = await cover(coverFile, 540)
  await sharp({ create: { width: W, height: H, channels: 3, background: BG } })
    .composite([
      { input: c, left: 70, top: 45 },
      {
        input: textSvg(
          [
            { text: title, size: 40, dy: 0 },
            { text: 'by Manish Vaghasiya', size: 28, weight: 500, color: '#ae5831', dy: 52 },
            { text: 'Gujarati e-book • Instant PDF', size: 26, weight: 500, dy: 130 },
            { text: `Only ₹${price}`, size: 52, color: '#92400e', dy: 220 },
            { text: 'Free 15-page preview', size: 24, weight: 500, dy: 270 },
          ],
          520,
          190
        ),
        left: 0,
        top: 0,
      },
    ])
    .jpeg({ quality: 82 })
    .toFile(path.join(root, 'og', out))
}

await siteImage()
await bookImage('books/images/opt/jivan-jitvu-che-cover.webp', 'jivan-jitvu-che.jpg', 'Jivan Jitvu Che To Parivar Thi…', 199)
await bookImage('books/images/opt/man-haryu-to-badhu-haryu-cover.webp', 'man-haryu-to-badhu-haryu.jpg', 'Man Haryu To Badhu Haryu', 199)
await bookImage('books/images/opt/jivan-jitvu-che-cover.webp', 'combo-bundle.jpg', 'Both Books Combo Bundle', 349)
console.log('OG images written')
