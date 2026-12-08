// Gera public/og-image.png (1200x630), public/logo.png (512) e apple-touch-icon.png (180)
// a partir de SVG. Rode com: npm run og
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';

const favicon = await readFile(new URL('../public/favicon.svg', import.meta.url));

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0b1f3a"/><stop offset="1" stop-color="#081628"/></linearGradient>
    <radialGradient id="r" cx="0.9" cy="0" r="0.8"><stop offset="0" stop-color="#2b7cf0" stop-opacity=".45"/><stop offset="1" stop-color="#2b7cf0" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#g)"/><rect width="1200" height="630" fill="url(#r)"/>
  <g transform="translate(80 90) scale(2)">${favicon.toString().replace(/<\/?svg[^>]*>/g, '')}</g>
  <text x="80" y="330" font-family="Segoe UI, Arial, sans-serif" font-size="84" font-weight="800" fill="#fff">Ursat Telecom</text>
  <text x="80" y="400" font-family="Segoe UI, Arial, sans-serif" font-size="36" fill="#b8c6db">Automação · Controle de acesso · Segurança eletrônica</text>
  <rect x="80" y="460" width="120" height="6" rx="3" fill="#f5a524"/>
  <text x="80" y="530" font-family="Segoe UI, Arial, sans-serif" font-size="30" fill="#7fb2ff">www.ursat.com.br</text>
</svg>`;

await sharp(Buffer.from(og)).png().toFile('public/og-image.png');
await sharp(favicon, { density: 600 }).resize(512, 512).png().toFile('public/logo.png');
await sharp(favicon, { density: 300 }).resize(180, 180).png().toFile('public/apple-touch-icon.png');
console.log('Imagens geradas em public/');
