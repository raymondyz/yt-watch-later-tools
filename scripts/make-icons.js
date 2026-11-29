// Draws the extension's icon and saves it as icons/16.png, icons/48.png and
// icons/128.png. The icon is the Watch later mark from src/indicator.js: a
// purple circle with Material's white "schedule" clock. It needs nothing but
// Node. Run it again after changing the look:
//
//   node scripts/make-icons.js
const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');

const PURPLE = Object.freeze([0x5b, 0x3d, 0xf5]);
const WHITE = Object.freeze([0xff, 0xff, 0xff]);

// Per size: the empty space around the circle, how much of the circle's
// width the clock fills, and how thick its ring and hands are (in the clock's
// 24-unit box, see below). The Chrome Web Store asks for 16 px of padding on
// the 128 px icon, which matches the mark on thumbnails: a clock 60% wide
// with Material's line weights. The smaller icons draw the clock bigger and
// bolder so its lines stay visible.
const SIZES = Object.freeze([
  { size: 16, padding: 0, clock: 0.86, ring: 2.8, hands: 2.8 },
  { size: 48, padding: 2, clock: 0.68, ring: 2.4, hands: 2.2 },
  { size: 128, padding: 16, clock: 0.6, ring: 2, hands: 1.6 }
]);

// The clock, after Material's "schedule" icon, in a 24-unit box: a ring
// around the middle, and two hands drawn as lines with round ends.
const CENTER = 12;
const RING_RADIUS = 9;
const HANDS = Object.freeze([
  [[12, 7], [12, 12.5]],
  [[12, 12.5], [16, 15]]
]);

// Points sampled per pixel in each direction, so edges come out smooth.
const SAMPLES = 8;

function distanceToSegment(x, y, [[x1, y1], [x2, y2]]) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const t = Math.max(0, Math.min(1, ((x - x1) * dx + (y - y1) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(x - (x1 + t * dx), y - (y1 + t * dy));
}

// The color at one point of the icon, or null where it is transparent.
function colorAt(x, y, { size, padding, clock, ring, hands }) {
  const center = size / 2;
  const radius = center - padding;
  const dx = x - center;
  const dy = y - center;
  if (dx * dx + dy * dy > radius * radius) return null;

  const unit = (2 * radius * clock) / 24;
  const cx = CENTER + dx / unit;
  const cy = CENTER + dy / unit;
  if (Math.abs(Math.hypot(cx - CENTER, cy - CENTER) - RING_RADIUS) <= ring / 2) return WHITE;
  if (HANDS.some((hand) => distanceToSegment(cx, cy, hand) <= hands / 2)) return WHITE;
  return PURPLE;
}

// RGBA pixels, row by row.
function render(spec) {
  const { size } = spec;
  const pixels = Buffer.alloc(size * size * 4);
  for (let py = 0; py < size; py++) {
    for (let px = 0; px < size; px++) {
      const sum = [0, 0, 0];
      let covered = 0;
      for (let sy = 0; sy < SAMPLES; sy++) {
        for (let sx = 0; sx < SAMPLES; sx++) {
          const color = colorAt(px + (sx + 0.5) / SAMPLES, py + (sy + 0.5) / SAMPLES, spec);
          if (!color) continue;
          for (let c = 0; c < 3; c++) sum[c] += color[c];
          covered++;
        }
      }
      if (!covered) continue;
      const i = (py * size + px) * 4;
      for (let c = 0; c < 3; c++) pixels[i + c] = Math.round(sum[c] / covered);
      pixels[i + 3] = Math.round((covered / (SAMPLES * SAMPLES)) * 255);
    }
  }
  return pixels;
}

function chunk(type, data) {
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(zlib.crc32(body));
  return Buffer.concat([length, body, crc]);
}

function encodePng(size, pixels) {
  const header = Buffer.alloc(13);
  header.writeUInt32BE(size, 0);
  header.writeUInt32BE(size, 4);
  header[8] = 8; // bits per channel
  header[9] = 6; // RGBA; compression, filter and interlace stay 0

  // Each row starts with a 0 byte: no filter.
  const rowLength = size * 4;
  const rows = Buffer.alloc(size * (rowLength + 1));
  for (let y = 0; y < size; y++) {
    pixels.copy(rows, y * (rowLength + 1) + 1, y * rowLength, (y + 1) * rowLength);
  }

  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', header),
    chunk('IDAT', zlib.deflateSync(rows, { level: 9 })),
    chunk('IEND', Buffer.alloc(0))
  ]);
}

if (require.main === module) {
  const dir = path.join(__dirname, '..', 'icons');
  fs.mkdirSync(dir, { recursive: true });
  for (const spec of SIZES) {
    const file = path.join(dir, `${spec.size}.png`);
    fs.writeFileSync(file, encodePng(spec.size, render(spec)));
    console.log(`Wrote ${path.relative(process.cwd(), file)}`);
  }
}

module.exports = { SIZES, render, encodePng };
