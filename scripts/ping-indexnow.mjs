import fs from 'node:fs';
import path from 'node:path';

const HOST = 'aegisterm.app';
const KEY = '77451b76f82e4e4694f8f216e0818889';
const KEY_LOCATION = 'https://' + HOST + '/indexnow-77451b76f82e4e4694f8f216e0818889.txt';
const sitemapPath = path.resolve('dist/sitemap.xml');

if (!fs.existsSync(sitemapPath)) {
  console.error('Run pnpm build first so dist/sitemap.xml exists.');
  process.exit(1);
}

const xml = fs.readFileSync(sitemapPath, 'utf8');
const urlList = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g), (m) => m[1]);

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  }),
});

console.log('IndexNow status:', res.status, 'submitted', urlList.length, 'URLs');
if (!res.ok) {
  console.error(await res.text());
  process.exit(1);
}