// One-off: generate a placeholder avatar for the home banner / social cards.
import sharp from 'sharp';

const size = 288;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1e1e2e"/>
      <stop offset="100%" stop-color="#89b4fa"/>
    </linearGradient>
  </defs>
  <rect width="${size}" height="${size}" fill="url(#g)"/>
  <text x="50%" y="50%" dy="0.36em" text-anchor="middle"
        font-family="monospace" font-size="150" font-weight="700" fill="#cdd6f4">S</text>
</svg>`;

const info = await sharp(Buffer.from(svg)).jpeg({ quality: 92 }).toFile('src/content/avatar.jpg');
console.log('avatar written', info.width, info.height, info.size);
