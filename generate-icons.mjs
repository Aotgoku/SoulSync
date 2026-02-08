import sharp from 'sharp';
import { readFileSync, mkdirSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const publicDir = join(__dirname, 'public');

const svgBuffer = readFileSync(join(publicDir, 'icon.svg'));

const sizes = [
  { name: 'pwa-64x64.png', size: 64 },
  { name: 'pwa-192x192.png', size: 192 },
  { name: 'pwa-512x512.png', size: 512 },
  { name: 'apple-touch-icon-180x180.png', size: 180 },
  { name: 'maskable-icon-512x512.png', size: 512 },
  { name: 'favicon.ico', size: 32 },
];

console.log('Generating PWA icons...');

for (const { name, size } of sizes) {
  const outputPath = join(publicDir, name);
  
  if (name.endsWith('.ico')) {
    await sharp(svgBuffer)
      .resize(size, size)
      .png()
      .toFile(outputPath.replace('.ico', '.png'));
    console.log(`  ✓ ${name} (as png) - ${size}x${size}`);
  } else {
    await sharp(svgBuffer)
      .resize(size, size)
      .png()
      .toFile(outputPath);
    console.log(`  ✓ ${name} - ${size}x${size}`);
  }
}

// Create the maskable icon with extra padding (safe area)
const maskableSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#059669"/>
      <stop offset="100%" style="stop-color:#10b981"/>
    </linearGradient>
  </defs>
  <rect width="512" height="512" fill="url(#bg)"/>
  <path d="M256 370c-6.4 0-12.4-2.4-17-6.7L155.6 284C131.6 261.6 120 241.6 120 218c0-35.4 28.6-64 64-64 22 0 42.8 11.2 55 29.1L256 204.8l17-20.7C285.2 165.2 306 154 328 154c35.4 0 64 28.6 64 64 0 23.6-11.6 43.6-35.6 66L273 363.3c-4.6 4.3-10.6 6.7-17 6.7z" fill="white" opacity="0.95"/>
</svg>`;

await sharp(Buffer.from(maskableSvg))
  .resize(512, 512)
  .png()
  .toFile(join(publicDir, 'maskable-icon-512x512.png'));
console.log('  ✓ maskable-icon-512x512.png (with safe area)');

console.log('\n✅ All PWA icons generated!');
