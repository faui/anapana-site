// Bake a compact heightmap of the Rajgad–Torna–Sinhagad–Panshet–Mulshi hills from AWS open terrain tiles
// (Terrarium encoding: h = R*256 + G + B/256 - 32768). Output: public/terrain/sahyadri.png (R = high byte, G = low byte of metres*4)
// and public/terrain/sahyadri.json (bounds, size, min/max). Run at build-prep time only; the site never fetches tiles.
import { PNG } from 'pngjs';
import fs from 'node:fs';
import path from 'node:path';

const B = { west: 73.38, east: 73.92, south: 18.16, north: 18.56 };
const Z = 12, OUT_W = 384;
const outDir = path.resolve('public/terrain');
const cacheDir = path.resolve('.terrain-cache');
fs.mkdirSync(outDir, { recursive: true }); fs.mkdirSync(cacheDir, { recursive: true });

const n = 2 ** Z;
const lon2x = lon => (lon + 180) / 360 * n;
const lat2y = lat => { const r = lat * Math.PI / 180; return (1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2 * n; };
const x0 = lon2x(B.west), x1 = lon2x(B.east), y0 = lat2y(B.north), y1 = lat2y(B.south);
const tx0 = Math.floor(x0), tx1 = Math.floor(x1), ty0 = Math.floor(y0), ty1 = Math.floor(y1);

async function tile(x, y) {
  const f = path.join(cacheDir, `${Z}-${x}-${y}.png`);
  if (!fs.existsSync(f)) {
    const url = `https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${Z}/${x}/${y}.png`;
    const r = await fetch(url); if (!r.ok) throw new Error(url + ' ' + r.status);
    fs.writeFileSync(f, Buffer.from(await r.arrayBuffer()));
  }
  return PNG.sync.read(fs.readFileSync(f));
}
const tiles = {};
for (let x = tx0; x <= tx1; x++) for (let y = ty0; y <= ty1; y++) tiles[`${x},${y}`] = await tile(x, y);
function sample(gx, gy) { // global pixel coords at zoom Z*256
  const tx = Math.floor(gx / 256), ty = Math.floor(gy / 256), t = tiles[`${tx},${ty}`];
  const px = Math.min(255, Math.max(0, Math.floor(gx - tx * 256))), py = Math.min(255, Math.max(0, Math.floor(gy - ty * 256)));
  const i = (py * 256 + px) * 4; return t.data[i] * 256 + t.data[i + 1] + t.data[i + 2] / 256 - 32768;
}
function bilinear(gx, gy) {
  const ax = Math.floor(gx), ay = Math.floor(gy), fx = gx - ax, fy = gy - ay;
  return sample(ax, ay) * (1 - fx) * (1 - fy) + sample(ax + 1, ay) * fx * (1 - fy) + sample(ax, ay + 1) * (1 - fx) * fy + sample(ax + 1, ay + 1) * fx * fy;
}
// keep aspect in metres
const midLat = (B.north + B.south) / 2, wKm = (B.east - B.west) * 111.32 * Math.cos(midLat * Math.PI / 180), hKm = (B.north - B.south) * 110.57;
const OUT_H = Math.round(OUT_W * hKm / wKm);
const png = new PNG({ width: OUT_W, height: OUT_H });
let mn = 1e9, mx = -1e9;
const hs = new Float32Array(OUT_W * OUT_H);
for (let j = 0; j < OUT_H; j++) for (let i = 0; i < OUT_W; i++) {
  const lon = B.west + (B.east - B.west) * i / (OUT_W - 1), lat = B.north - (B.north - B.south) * j / (OUT_H - 1);
  const h = Math.max(0, bilinear(lon2x(lon) * 256, lat2y(lat) * 256)); hs[j * OUT_W + i] = h; mn = Math.min(mn, h); mx = Math.max(mx, h);
}
for (let k = 0; k < hs.length; k++) { const v = Math.round(hs[k] * 4); png.data[k * 4] = v >> 8; png.data[k * 4 + 1] = v & 255; png.data[k * 4 + 2] = 0; png.data[k * 4 + 3] = 255; }
fs.writeFileSync(path.join(outDir, 'sahyadri.png'), PNG.sync.write(png, { colorType: 2 }));
const meta = { bounds: B, width: OUT_W, height: OUT_H, widthKm: +wKm.toFixed(2), heightKm: +hKm.toFixed(2), min: Math.round(mn), max: Math.round(mx), scale: 0.25, source: 'Mapzen/AWS Terrain Tiles (Terrarium), SRTM and other open data' };
fs.writeFileSync(path.join(outDir, 'sahyadri.json'), JSON.stringify(meta));
console.log(meta, fs.statSync(path.join(outDir, 'sahyadri.png')).size, 'bytes');
