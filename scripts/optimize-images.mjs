import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const directory = path.resolve('src/assets');
const files = await fs.readdir(directory).catch(() => []);
for (const file of files) {
  if (!/\.(jpe?g|png)$/i.test(file)) continue;
  const input = path.join(directory, file);
  const base = path.join(directory, path.parse(file).name);
  await sharp(input).avif({ quality: 78 }).toFile(`${base}.avif`);
  await sharp(input).webp({ quality: 82 }).toFile(`${base}.webp`);
}
console.log('Image conversion complete.');
