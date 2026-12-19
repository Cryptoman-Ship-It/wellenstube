import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const outDir = path.join(root, 'public', 'icons')

function budgieSvg({ size, maskable }) {
  const pad = maskable ? Math.round(size * 0.12) : 0
  const inner = size - pad * 2
  const radius = maskable ? 0 : Math.round(size * 0.22)
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" rx="${radius}" fill="#2F5A48"/>
  <g transform="translate(${pad} ${pad})">
    <circle cx="${inner * 0.5}" cy="${inner * 0.52}" r="${inner * 0.30}" fill="#FAF8F4"/>
    <ellipse cx="${inner * 0.5}" cy="${inner * 0.60}" rx="${inner * 0.20}" ry="${inner * 0.17}" fill="#7EB6D9"/>
    <circle cx="${inner * 0.5}" cy="${inner * 0.46}" r="${inner * 0.20}" fill="#F4D56A"/>
    <path d="M${inner * 0.38} ${inner * 0.34}c${inner * 0.03}-${inner * 0.08} ${inner * 0.09}-${inner * 0.11} ${inner * 0.12}-${inner * 0.11}s${inner * 0.09} ${inner * 0.03} ${inner * 0.12} ${inner * 0.11}" fill="none" stroke="#1F2421" stroke-width="${Math.max(2, inner * 0.012)}"/>
    <circle cx="${inner * 0.43}" cy="${inner * 0.45}" r="${inner * 0.028}" fill="#1F2421"/>
    <circle cx="${inner * 0.57}" cy="${inner * 0.45}" r="${inner * 0.028}" fill="#1F2421"/>
    <circle cx="${inner * 0.38}" cy="${inner * 0.52}" r="${inner * 0.032}" fill="#3D6FA8"/>
    <circle cx="${inner * 0.62}" cy="${inner * 0.52}" r="${inner * 0.032}" fill="#3D6FA8"/>
    <path d="M${inner * 0.47} ${inner * 0.52}c${inner * 0.02} ${inner * 0.03} ${inner * 0.04} ${inner * 0.03} ${inner * 0.06} 0" fill="#E8A15A"/>
    <path d="M${inner * 0.50} ${inner * 0.74}c${inner * 0.08} ${inner * 0.08} ${inner * 0.16} ${inner * 0.10} ${inner * 0.22} ${inner * 0.04}" fill="none" stroke="#5B8FB8" stroke-width="${Math.max(3, inner * 0.02)}" stroke-linecap="round"/>
  </g>
</svg>`
}

async function writePng(name, size, maskable = false) {
  const svg = Buffer.from(budgieSvg({ size, maskable }))
  await sharp(svg).png().toFile(path.join(outDir, name))
}

await mkdir(outDir, { recursive: true })
await writeFile(path.join(root, 'public', 'icon-source.svg'), budgieSvg({ size: 512, maskable: false }))
await writePng('icon-192.png', 192)
await writePng('icon-512.png', 512)
await writePng('icon-512-maskable.png', 512, true)
await writePng('apple-touch-icon.png', 180)
console.log('Icons written to public/icons')
