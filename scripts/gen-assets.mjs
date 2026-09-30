import sharp from 'sharp';
import fs from 'node:fs';

const ROOT = process.cwd();
const PUB = `${ROOT}/public`;
const APP = `${ROOT}/src/app`;

// ---------- 1. icon.png / apple-icon.png ----------
await sharp(`${PUB}/logo.jpeg`)
  .resize(512, 512, { fit: 'cover' })
  .png()
  .toFile(`${APP}/icon.png`);

await sharp(`${PUB}/logo.jpeg`)
  .resize(180, 180, { fit: 'cover' })
  .flatten({ background: '#ff8fab' })
  .png()
  .toFile(`${APP}/apple-icon.png`);

// ---------- 2. favicon.ico (PNG-in-ICO, 48+32+16) ----------
const icoSizes = [48, 32, 16];
const icoPngs = await Promise.all(
  icoSizes.map((s) =>
    sharp(`${PUB}/logo.jpeg`).resize(s, s, { fit: 'cover' }).png().toBuffer(),
  ),
);

function buildIco(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(images.length, 4);
  const entries = [];
  let offset = 6 + images.length * 16;
  for (let i = 0; i < images.length; i++) {
    const buf = images[i];
    const size = icoSizes[i];
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size >= 256 ? 0 : size, 0);
    entry.writeUInt8(size >= 256 ? 0 : size, 1);
    entry.writeUInt8(0, 2); // palette
    entry.writeUInt8(0, 3); // reserved
    entry.writeUInt16LE(1, 4); // planes
    entry.writeUInt16LE(32, 6); // bpp
    entry.writeUInt32LE(buf.length, 8);
    entry.writeUInt32LE(offset, 12);
    entries.push(entry);
    offset += buf.length;
  }
  return Buffer.concat([header, ...entries, ...images]);
}

fs.writeFileSync(`${APP}/favicon.ico`, buildIco(icoPngs));

// ---------- 3. OG share image 1200x630 ----------
const logoRounded = await sharp(`${PUB}/logo.jpeg`)
  .resize(440, 440, { fit: 'cover' })
  .composite([
    {
      input: Buffer.from(
        `<svg width="440" height="440"><rect x="0" y="0" width="440" height="440" rx="96" ry="96"/></svg>`,
      ),
      blend: 'dest-in',
    },
  ])
  .png()
  .toBuffer();

const svg = `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fff3f6"/>
      <stop offset="100%" stop-color="#ffe4ec"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <circle cx="1120" cy="70" r="150" fill="#ffd1de" opacity="0.75"/>
  <circle cx="90" cy="560" r="110" fill="#ffd9e4" opacity="0.7"/>
  <circle cx="1020" cy="520" r="42" fill="#ff9ebb" opacity="0.55"/>
  <!-- text -->
  <text x="560" y="250" font-family="WenQuanYi Micro Hei" font-size="120" font-weight="700" fill="#d6336c">漫画屋</text>
  <text x="564" y="338" font-family="WenQuanYi Micro Hei" font-size="44" font-weight="500" fill="#5c3a46">免费漫画阅读 · 海量韩漫日漫随心看</text>
  <g transform="translate(564,378)">
    <rect x="0" y="0" rx="26" ry="26" width="300" height="62" fill="#ff5c8a"/>
    <text x="150" y="43" text-anchor="middle" font-family="WenQuanYi Micro Hei" font-size="34" font-weight="700" fill="#ffffff">免费获取下载地址</text>
  </g>
  <text x="564" y="500" font-family="WenQuanYi Micro Hei" font-size="30" fill="#9a6b7c">每日更新 · 高清画质 · 离线缓存</text>
</svg>`;

await sharp(Buffer.from(svg))
  .composite([{ input: logoRounded, left: 70, top: 95 }])
  .png()
  .toFile(`${PUB}/og-image.png`);

console.log('assets generated:');
for (const f of ['icon.png', 'apple-icon.png', 'favicon.ico']) {
  const stat = fs.statSync(`${APP}/${f}`);
  console.log(`  src/app/${f} ${stat.size}b`);
}
console.log(`  public/og-image.png ${fs.statSync(`${PUB}/og-image.png`).size}b`);
