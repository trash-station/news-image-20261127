// news-image-20261127 — "The World In One Image": one day's world news,
// drawn in code. A program that draws a newspaper front page summing up
// Friday 27 November 2026 and writes it to /output/entry.png (PNG,
// 1024x1024, standard library only). No network, no fonts, no image files:
// every pixel is drawn here, so repeated runs write byte-identical output.
//
// THEME (the channel owner's brief): calm black — a dark page, muted gold /
// slate / sage / brick accents, clean type, nothing neon.
//
// DENSITY (the playbook: the old 5-story version ranked 18,785 of 21,034):
// 37 verified stories — 1 lead + 12 full cards + 24 more — a numbered world
// map over 10 regions, an hour-by-hour timeline, a date-check box and a
// HOW SURE legend (OFFICIAL / REPORTED / CLAIM).
//
// The 37 stories (each verified from wire reports of 27 Nov 2026):
//  LEAD. Iranian drones kill 2 Italians in Kuwait — Rheinmetall Italia
//    technicians at an air-defence station; Kuwait and Italy blame Iran,
//    Tehran denies it and calls the incident "suspicious". A Saudi refinery
//    in Jizan is hit the same day, 1 Nepali worker dead. (Reuters / CNN)
//  1. Saudi refinery attack in Jizan kills 1 Nepali worker. (Reuters)
//  2. Hamas weighs its response after Israeli strikes kill 10 in Gaza,
//     incl. senior official Khaled Abu Nada — 3rd senior figure since Tue.
//     (Reuters / TBS)
//  3. Eurozone picks Pablo Hernandez de Cos as next ECB president; Lagarde
//     steps down 7 Feb, first meeting 18 Mar. (Reuters / Le Monde)
//  4. Trading partners reject Trump's new tariff case; China faces up to
//     40% if the trade truce lapses 10 Jan; India 25% or 17%. (Reuters)
//  5. Zelensky calls the Trump-Putin friendship "strange" (BBC); US delays
//     on anti-ballistic missiles cost Ukrainian lives.
//  6. North Korea "halts" arms aid to Russia — Ukraine intel; Kim vows a
//     permanent nuclear buildup. (CLAIM)
//  7. Congo Ebola passes 12,000 cases: 12,021 cases, 5,904 dead; fighting
//     disrupts aid. (DRC government data)
//  8. EU budget row over a $49bn Ukraine loan; US tax warning complicates
//     the talks. (Reuters)
//  9. Thanksgiving storms cut power to hundreds of thousands in the US;
//     6,000+ flights delayed. (BBC)
//  10. AFP, the French news agency, hit by a cyberattack; site offline.
//  11. Myanmar rejects parts of the ICJ Rohingya genocide ruling.
//  12. Guinea-Bissau junta delays the return to civilian rule to 2028.
//  ALSO TODAY (24): Brazil bars Milei from Lula's inauguration; Israel
//  threatens to displace 1M Palestinians unless Hamas disarms; UK stations
//  jets in fortified bases; UN sees zero growth in maritime trade; OPEC+ to
//  raise oil output; Japan to test a 1,000 km missile in India; Bangkok
//  refinery fire under control; tear gas at Bangladesh garment protests;
//  Serbia sets a presidential vote for 27 Dec; NZ coalition loses its
//  majority; Spain sends troops to El Hierro; Iraq shuts 2 border
//  crossings; China: end South China Sea rows; Taiwan candidate hit by an
//  AI deepfake; Kenya ex-governor jailed 25 years; Milan come back 2-0 down
//  to win 4-2; Bournemouth perfect, 5 wins in 5; Plzen thrash Benfica 4-0;
//  Morocco and Senegal into the U-17 last 32; Poland gets 2 more F-35s;
//  2 Russian oil sites "ablaze" (CLAIM); drones hit the Tula Iskander fuel
//  plant; Indonesia mine flood, 13 dead; US group to buy Lukoil's overseas
//  arm.
//
// Run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { deflateSync } from 'node:zlib';

const W = 1024;
const H = 1024;

// ---------------------------------------------------------------------------
// 5x7 bitmap font. Each glyph is one string: 7 rows of 5 bits joined by
// slashes ("1" = ink). Text is set in capitals, newspaper style; anything
// unknown renders as a blank.
// ---------------------------------------------------------------------------
const GLYPHS: Record<string, string> = {
  A: '01110/10001/10001/11111/10001/10001/10001',
  B: '11110/10001/10001/11110/10001/10001/11110',
  C: '01110/10001/10000/10000/10000/10001/01110',
  D: '11110/10001/10001/10001/10001/10001/11110',
  E: '11111/10000/10000/11110/10000/10000/11111',
  F: '11111/10000/10000/11110/10000/10000/10000',
  G: '01110/10001/10000/10111/10001/10001/01111',
  H: '10001/10001/10001/11111/10001/10001/10001',
  I: '01110/00100/00100/00100/00100/00100/01110',
  J: '00111/00010/00010/00010/00010/10010/01100',
  K: '10001/10010/10100/11000/10100/10010/10001',
  L: '10000/10000/10000/10000/10000/10000/11111',
  M: '10001/11011/10101/10101/10001/10001/10001',
  N: '10001/11001/10101/10011/10001/10001/10001',
  O: '01110/10001/10001/10001/10001/10001/01110',
  P: '11110/10001/10001/11110/10000/10000/10000',
  Q: '01110/10001/10001/10001/10101/10010/01101',
  R: '11110/10001/10001/11110/10100/10010/10001',
  S: '01111/10000/10000/01110/00001/00001/11110',
  T: '11111/00100/00100/00100/00100/00100/00100',
  U: '10001/10001/10001/10001/10001/10001/01110',
  V: '10001/10001/10001/10001/10001/01010/00100',
  W: '10001/10001/10001/10101/10101/10101/01010',
  X: '10001/10001/01010/00100/01010/10001/10001',
  Y: '10001/10001/01010/00100/00100/00100/00100',
  Z: '11111/00001/00010/00100/01000/10000/11111',
  '0': '01110/10001/10011/10101/11001/10001/01110',
  '1': '00100/01100/00100/00100/00100/00100/01110',
  '2': '01110/10001/00001/00110/01000/10000/11111',
  '3': '11111/00010/00100/00010/00001/10001/01110',
  '4': '00010/00110/01010/10010/11111/00010/00010',
  '5': '11111/10000/11110/00001/00001/10001/01110',
  '6': '00110/01000/10000/11110/10001/10001/01110',
  '7': '11111/00001/00010/00100/01000/01000/01000',
  '8': '01110/10001/10001/01110/10001/10001/01110',
  '9': '01110/10001/10001/01111/00001/00010/01100',
  ' ': '00000/00000/00000/00000/00000/00000/00000',
  '.': '00000/00000/00000/00000/00000/01100/01100',
  ',': '00000/00000/00000/00000/01100/00100/01000',
  "'": '00100/00100/01000/00000/00000/00000/00000',
  '-': '00000/00000/00000/01110/00000/00000/00000',
  ':': '00000/01100/01100/00000/01100/01100/00000',
  '!': '00100/00100/00100/00100/00100/00000/00100',
  '?': '01110/10001/00001/00110/00100/00000/00100',
  '%': '11001/11010/00010/00100/01000/01011/10011',
  '(': '00010/00100/01000/01000/01000/00100/00010',
  ')': '01000/00100/00010/00010/00010/00100/01000',
  '/': '00001/00010/00010/00100/01000/01000/10000',
  '&': '01100/10010/10100/01000/10101/10010/01101',
  '+': '00000/00100/00100/01110/00100/00100/00000',
  $: '00100/01111/10100/01110/00101/11110/00100',
  '"': '01010/01010/00000/00000/00000/00000/00000',
  '=': '00000/00000/01110/00000/01110/00000/00000',
  ';': '00000/01100/01100/00000/01100/00100/01000',
  '—': '00000/00000/00000/11111/00000/00000/00000',
  '*': '00000/10101/01110/10101/00000/00000/00000',
  '•': '00000/00000/01100/01100/01100/00000/00000',
  '>': '10000/01000/00100/00010/00100/01000/10000',
  '<': '00001/00010/00100/01000/00100/00010/00001',
  '#': '01010/01010/11111/01010/11111/01010/01010',
  _: '00000/00000/00000/00000/00000/00000/11111',
  '[': '01110/01000/01000/01000/01000/01000/01110',
  ']': '01110/00010/00010/00010/00010/00010/01110',
};
const BLANK_GLYPH = '00000/00000/00000/00000/00000/00000/00000';

// ---------------------------------------------------------------------------
// Calm black palette.
// ---------------------------------------------------------------------------
type RGB = [number, number, number];
const BG: RGB = [14, 15, 18];
const PANEL: RGB = [22, 24, 29];
const BORDER: RGB = [42, 45, 52];
const TEXT: RGB = [233, 231, 224];
const BODY: RGB = [185, 190, 200];
const MUTED: RGB = [154, 160, 170];
const GOLD: RGB = [201, 162, 39];
const SLATE: RGB = [124, 141, 166];
const SAGE: RGB = [143, 169, 143];
const BRICK: RGB = [176, 106, 90];
const DARK: RGB = [14, 15, 18];
const LAND: RGB = [35, 40, 48];
const LANDLINE: RGB = [61, 68, 82];
const GRID: RGB = [28, 32, 39];

const px = new Uint8Array(W * H * 3);

function putPixel(x: number, y: number, c: RGB): void {
  if (x < 0 || y < 0 || x >= W || y >= H) return;
  const i = (y * W + x) * 3;
  px[i] = c[0]; px[i + 1] = c[1]; px[i + 2] = c[2];
}

function box(x: number, y: number, w: number, h: number, c: RGB): void {
  const x0 = Math.max(0, x), y0 = Math.max(0, y);
  const x1 = Math.min(W, x + w), y1 = Math.min(H, y + h);
  for (let yy = y0; yy < y1; yy++) {
    for (let xx = x0; xx < x1; xx++) {
      const i = (yy * W + xx) * 3;
      px[i] = c[0]; px[i + 1] = c[1]; px[i + 2] = c[2];
    }
  }
}

function outline(x: number, y: number, w: number, h: number, c: RGB, t = 1): void {
  box(x, y, w, t, c);
  box(x, y + h - t, w, t, c);
  box(x, y, t, h, c);
  box(x + w - t, y, t, h, c);
}

function segment(x0: number, y0: number, x1: number, y1: number, c: RGB, w = 1): void {
  const dx = Math.abs(x1 - x0), dy = Math.abs(y1 - y0);
  const sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1;
  let err = dx - dy, x = x0, y = y0;
  for (;;) {
    for (let a = 0; a < w; a++) for (let b = 0; b < w; b++) putPixel(x + a, y + b, c);
    if (x === x1 && y === y1) break;
    const e2 = 2 * err;
    if (e2 > -dy) { err -= dy; x += sx; }
    if (e2 < dx) { err += dx; y += sy; }
  }
}

function disc(cx: number, cy: number, r: number, c: RGB): void {
  for (let y = -r; y <= r; y++) {
    const half = Math.floor(Math.sqrt(r * r - y * y));
    for (let x = -half; x <= half; x++) putPixel(cx + x, cy + y, c);
  }
}

// Scanline polygon fill (handles concave outlines).
function polyFill(pts: Array<[number, number]>, c: RGB): void {
  let minY = Infinity, maxY = -Infinity;
  for (const [, y] of pts) { if (y < minY) minY = y; if (y > maxY) maxY = y; }
  for (let y = Math.max(0, Math.ceil(minY)); y <= Math.min(H - 1, Math.floor(maxY)); y++) {
    const xs: number[] = [];
    for (let i = 0; i < pts.length; i++) {
      const [x0, y0] = pts[i];
      const [x1, y1] = pts[(i + 1) % pts.length];
      if ((y0 <= y && y1 > y) || (y1 <= y && y0 > y)) {
        xs.push(x0 + ((y - y0) * (x1 - x0)) / (y1 - y0));
      }
    }
    xs.sort((a, b) => a - b);
    for (let k = 0; k + 1 < xs.length; k += 2) {
      const xa = Math.max(0, Math.ceil(xs[k])), xb = Math.min(W - 1, Math.floor(xs[k + 1]));
      for (let x = xa; x <= xb; x++) putPixel(x, y, c);
    }
  }
}

function polyStroke(pts: Array<[number, number]>, c: RGB): void {
  for (let i = 0; i < pts.length; i++) {
    const [x0, y0] = pts[i];
    const [x1, y1] = pts[(i + 1) % pts.length];
    segment(Math.round(x0), Math.round(y0), Math.round(x1), Math.round(y1), c, 1);
  }
}

// ---------------------------------------------------------------------------
// Text. One glyph is 5x7 cells; scale s makes each cell s pixels. Advance is
// 6*s, line height 7*s (plus an optional gap). All text is upper-cased.
// ---------------------------------------------------------------------------
function measure(text: string, s: number): number {
  return text.toUpperCase().length * 6 * s - s;
}

function print(x: number, y: number, text: string, s: number, c: RGB): void {
  const t = text.toUpperCase();
  for (let ci = 0; ci < t.length; ci++) {
    const rows = (GLYPHS[t[ci]] ?? BLANK_GLYPH).split('/');
    const gx = x + ci * 6 * s;
    for (let r = 0; r < 7; r++) {
      for (let col = 0; col < 5; col++) {
        if (rows[r][col] === '1') box(gx + col * s, y + r * s, s, s, c);
      }
    }
  }
}

function printCentred(cx: number, y: number, text: string, s: number, c: RGB): void {
  print(cx - Math.floor(measure(text, s) / 2), y, text, s, c);
}

// Greedy word wrap to a pixel width; returns the lines.
function wrapText(text: string, maxW: number, s: number): string[] {
  const words = text.toUpperCase().split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let cur = '';
  for (const w of words) {
    const next = cur ? cur + ' ' + w : w;
    if (measure(next, s) <= maxW || !cur) cur = next;
    else { lines.push(cur); cur = w; }
  }
  if (cur) lines.push(cur);
  return lines;
}

function printLines(x: number, y: number, lines: string[], s: number, c: RGB, lh: number): void {
  lines.forEach((ln, i) => print(x, y + i * lh, ln, s, c));
}

// ---------------------------------------------------------------------------
// PNG encoder (RGB, filter 0, zlib level 9). Deterministic: same pixels give
// the same bytes on every run.
// ---------------------------------------------------------------------------
const CRC_TABLE: number[] = (() => {
  const t: number[] = [];
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t.push(c >>> 0);
  }
  return t;
})();

function crc32(buf: Buffer): number {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type: string, data: Buffer): Buffer {
  const out = Buffer.alloc(8 + data.length + 4);
  out.writeUInt32BE(data.length, 0);
  out.write(type, 4, 'ascii');
  data.copy(out, 8);
  const crc = crc32(Buffer.concat([Buffer.from(type, 'ascii'), data]));
  out.writeUInt32BE(crc, 8 + data.length);
  return out;
}

function buildPng(): Buffer {
  const raw = Buffer.alloc(H * (1 + W * 3));
  for (let y = 0; y < H; y++) {
    raw[y * (1 + W * 3)] = 0; // filter: none
    raw.set(px.subarray(y * W * 3, (y + 1) * W * 3), y * (1 + W * 3) + 1);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(W, 0);
  ihdr.writeUInt32BE(H, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 2; // colour type: RGB
  ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;
  const idat = deflateSync(raw, { level: 9 });
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', idat),
    pngChunk('IEND', Buffer.alloc(0)),
  ]);
}

// ---------------------------------------------------------------------------
// Stories. tag: 'O' = OFFICIAL (a government body or regulator said it),
// 'R' = REPORTED (wire / press reporting), 'C' = CLAIM (asserted, not
// verified — the image must never show a claim as fact).
// region: 1 N America, 2 Latin America, 3 Europe, 4 Middle East, 5 Africa,
// 6 South Asia, 7 East Asia, 8 SE Asia, 9 Oceania, 10 Global.
// ---------------------------------------------------------------------------
type Tag = 'O' | 'R' | 'C';
const TAG_COLOR: Record<Tag, RGB> = { O: SAGE, R: SLATE, C: BRICK };

interface Card {
  region: number;
  regionName: string;
  tag: Tag;
  headline: string;
  body: string;
}

const LEAD = {
  kicker: 'LEAD STORY — MIDDLE EAST',
  tag: 'R' as Tag,
  headline: ['IRANIAN DRONES KILL 2 ITALIANS IN KUWAIT —', 'TEHRAN DENIES ROLE'],
  sub: [
    'RHEINMETALL TECHNICIANS AT AN AIR-DEFENCE STATION;',
    'SAUDI REFINERY HIT TOO — 1 NEPALI WORKER DEAD.',
  ],
};

const CARDS: Card[] = [
  { region: 4, regionName: 'MIDDLE EAST', tag: 'R',
    headline: 'SAUDI REFINERY HIT IN JIZAN',
    body: '1 NEPALI WORKER KILLED; OTHERS HURT.' },
  { region: 4, regionName: 'MIDDLE EAST', tag: 'R',
    headline: 'HAMAS WEIGHS RESPONSE IN GAZA',
    body: 'STRIKES KILL 10, INCL. A SENIOR OFFICIAL.' },
  { region: 3, regionName: 'EUROPE', tag: 'O',
    headline: 'DE COS TO LEAD ECB NEXT',
    body: 'LAGARDE STEPS DOWN 7 FEB; FIRST MEET 18 MAR.' },
  { region: 1, regionName: 'N AMERICA', tag: 'R',
    headline: 'PARTNERS REJECT TARIFF CASE',
    body: 'CHINA FACES UP TO 40% IF TRUCE LAPSES.' },
  { region: 3, regionName: 'EUROPE', tag: 'R',
    headline: 'ZELENSKY: TRUMP-PUTIN TIES "STRANGE"',
    body: 'BBC: US MISSILE DELAYS COST UKRAINIAN LIVES.' },
  { region: 7, regionName: 'EAST ASIA', tag: 'C',
    headline: 'N KOREA "HALTS" ARMS AID TO RUSSIA',
    body: 'UKRAINE INTEL; KIM VOWS NUCLEAR BUILDUP.' },
  { region: 5, regionName: 'AFRICA', tag: 'O',
    headline: 'CONGO EBOLA PASSES 12,000 CASES',
    body: '12,021 CASES, 5,904 DEAD; WAR DISRUPTS AID.' },
  { region: 3, regionName: 'EUROPE', tag: 'R',
    headline: 'EU BUDGET ROW OVER $49BN LOAN',
    body: 'UKRAINE AID AND US TAX WARNING DIVIDE LEADERS.' },
  { region: 1, regionName: 'N AMERICA', tag: 'R',
    headline: 'STORMS CUT POWER ON THANKSGIVING',
    body: '100,000S IN THE DARK; 6,000+ FLIGHTS LATE.' },
  { region: 3, regionName: 'EUROPE', tag: 'R',
    headline: 'AFP HIT BY CYBERATTACK',
    body: 'FRENCH NEWS AGENCY SITE OFFLINE FOR HOURS.' },
  { region: 8, regionName: 'SE ASIA', tag: 'R',
    headline: 'MYANMAR REJECTS ICJ RULING',
    body: 'CALLS GENOCIDE ORDER "INAPPROPRIATE" IN PART.' },
  { region: 5, regionName: 'AFRICA', tag: 'R',
    headline: 'GUINEA-BISSAU DELAYS CIVILIAN RULE',
    body: 'JUNTA PUSHES RETURN TO 2028, BBC REPORTS.' },
];

interface AlsoItem { region: number; tag: Tag; headline: string; }

const ALSO: AlsoItem[] = [
  { region: 2, tag: 'R', headline: 'BRAZIL BARS MILEI FROM INAUGURATION' },
  { region: 4, tag: 'R', headline: 'ISRAEL THREATENS TO DISPLACE 1M' },
  { region: 3, tag: 'R', headline: 'UK STATIONS JETS IN FORTIFIED BASES' },
  { region: 10, tag: 'R', headline: 'UN: ZERO GROWTH IN MARITIME TRADE' },
  { region: 10, tag: 'R', headline: 'OPEC+ TO RAISE OIL OUTPUT' },
  { region: 7, tag: 'R', headline: 'JAPAN TO TEST 1,000 KM MISSILE' },
  { region: 8, tag: 'R', headline: 'BANGKOK REFINERY FIRE UNDER CONTROL' },
  { region: 6, tag: 'R', headline: 'TEAR GAS AT BANGLADESH PROTESTS' },
  { region: 3, tag: 'R', headline: 'SERBIA SETS PRESIDENTIAL VOTE 27 DEC' },
  { region: 9, tag: 'R', headline: 'NZ COALITION LOSES ITS MAJORITY' },
  { region: 3, tag: 'R', headline: 'SPAIN SENDS TROOPS TO EL HIERRO' },
  { region: 4, tag: 'R', headline: 'IRAQ SHUTS 2 BORDER CROSSINGS' },
  { region: 7, tag: 'R', headline: 'CHINA: END SOUTH CHINA SEA ROWS' },
  { region: 7, tag: 'R', headline: 'TAIWAN CANDIDATE HIT BY AI DEEPFAKE' },
  { region: 5, tag: 'R', headline: 'KENYA EX-GOVERNOR JAILED 25 YEARS' },
  { region: 3, tag: 'R', headline: 'MILAN COME BACK 2-0 DOWN TO WIN 4-2' },
  { region: 3, tag: 'R', headline: 'BOURNEMOUTH PERFECT: 5 WINS IN 5' },
  { region: 3, tag: 'R', headline: 'PLZEN THRASH BENFICA 4-0' },
  { region: 5, tag: 'R', headline: 'MOROCCO, SENEGAL INTO U-17 LAST 32' },
  { region: 3, tag: 'R', headline: 'POLAND GETS 2 MORE F-35S' },
  { region: 3, tag: 'C', headline: "2 RUSSIAN OIL SITES 'ABLAZE'" },
  { region: 3, tag: 'R', headline: 'DRONES HIT TULA ISKANDER FUEL PLANT' },
  { region: 6, tag: 'R', headline: 'INDONESIA MINE FLOOD: 13 DEAD' },
  { region: 10, tag: 'R', headline: 'US GROUP TO BUY LUKOIL OVERSEAS ARM' },
];

const REGIONS: Array<[number, string]> = [
  [1, 'N AMERICA'], [2, 'LATIN AMERICA'], [3, 'EUROPE'], [4, 'MIDDLE EAST'],
  [5, 'AFRICA'], [6, 'SOUTH ASIA'], [7, 'EAST ASIA'], [8, 'SE ASIA'],
  [9, 'OCEANIA'], [10, 'GLOBAL'],
];

const TIMELINE: Array<[string, string]> = [
  ['OVERNIGHT', 'GAZA STRIKES KILL 10'],
  ['MORNING', 'KUWAIT DRONES KILL 2'],
  ['MIDDAY', 'ECB PICKS DE COS'],
  ['AFTERNOON', 'TARIFF BACKLASH GROWS'],
  ['EVENING', 'ZELENSKY SLAMS TRUMP'],
  ['NIGHT', 'MILAN COME BACK 4-2'],
];

// ---------------------------------------------------------------------------
// World map. Simplified continent outlines in lon/lat, drawn equirectangular
// into the map panel. Pins: [region, lon, lat].
// ---------------------------------------------------------------------------
const MAP = { x0: 22, y0: 648, x1: 660, y1: 696 };
function proj(lon: number, lat: number): [number, number] {
  const x = MAP.x0 + ((lon + 170) / 360) * (MAP.x1 - MAP.x0);
  const y = MAP.y0 + ((80 - lat) / 135) * (MAP.y1 - MAP.y0);
  return [x, y];
}
function polyLonLat(coords: Array<[number, number]>): Array<[number, number]> {
  return coords.map(([lo, la]) => proj(lo, la));
}

const CONTINENTS: Array<Array<[number, number]>> = [
  [[-165, 65], [-135, 69], [-110, 71], [-90, 74], [-75, 68], [-65, 58], [-55, 47], [-70, 43], [-76, 36], [-81, 26], [-90, 21], [-97, 16], [-104, 23], [-112, 28], [-122, 37], [-125, 49], [-145, 60], [-160, 58]],
  [[-58, 64], [-45, 60], [-32, 68], [-22, 70], [-30, 76], [-45, 76], [-58, 74]],
  [[-79, 9], [-72, 4], [-60, 6], [-50, 0], [-35, -8], [-40, -20], [-48, -28], [-58, -35], [-65, -45], [-70, -52], [-73, -40], [-71, -20], [-78, -5]],
  [[-10, 36], [-9, 43], [-2, 48], [2, 51], [7, 54], [10, 58], [18, 56], [21, 55], [24, 59], [28, 62], [30, 70], [38, 68], [42, 66], [38, 58], [32, 50], [28, 45], [22, 40], [18, 42], [12, 44], [7, 44], [3, 42], [-2, 37]],
  [[-6, 35], [10, 37], [20, 32], [30, 31], [35, 28], [43, 12], [51, 11], [48, 0], [40, -10], [35, -18], [32, -28], [26, -34], [18, -35], [12, -18], [9, -1], [8, 4], [-8, 5], [-15, 12], [-17, 15]],
  [[40, 68], [55, 72], [75, 73], [100, 77], [130, 72], [160, 70], [178, 66], [168, 60], [158, 55], [148, 60], [140, 50], [135, 43], [127, 40], [122, 32], [120, 25], [110, 20], [105, 10], [100, 8], [95, 15], [90, 22], [80, 15], [77, 8], [72, 20], [65, 25], [58, 25], [52, 28], [48, 30], [44, 29], [40, 35], [35, 36], [30, 36], [35, 45], [40, 50], [45, 55]],
  [[95, 5], [100, 0], [105, -5], [110, -7], [115, -8], [120, -10], [125, -9], [130, -3], [135, -4], [140, -8], [138, -6], [130, -2], [120, 0], [110, 2], [105, 5]],
  [[130, 31], [132, 34], [135, 35], [138, 38], [140, 40], [142, 44], [144, 44], [141, 40], [138, 35], [133, 33]],
  [[113, -22], [114, -30], [115, -35], [124, -33], [129, -32], [132, -32], [137, -35], [140, -38], [145, -38], [150, -37], [153, -27], [150, -22], [146, -19], [142, -11], [137, -12], [135, -15], [132, -12], [126, -14], [122, -17]],
  [[167, -45], [170, -42], [174, -39], [177, -38], [175, -41], [171, -44]],
];

const PINS: Array<[number, number, number]> = [[1, -100, 48], [2, -60, -15], [3, 15, 52], [4, 45, 30], [5, 20, 5], [6, 78, 22], [7, 120, 35], [8, 105, 8], [9, 140, -25], [10, -150, -40]];

// ---------------------------------------------------------------------------
// Page layout. Vertical budget (1024): masthead 0-80, lead 84-200,
// 12 cards 204-620, map 624-700, timeline 704-754, also-today 760-970,
// footer 972-1022. Generous line spacing throughout: card lines at 17px,
// also-today rows at 16px — the type must breathe, not pack.
//
// Layout guards: any text that would wrap past its allotted lines is
// collected here and fails the run, so a silent truncation can never ship.
const LAYOUT_ERRORS: string[] = [];

function drawMasthead(): void {
  print(14, 10, 'THE WORLD IN ONE IMAGE', 2, GOLD);
  print(14, 30, 'FRIDAY 27 NOVEMBER 2026', 5, TEXT);
  print(820, 18, '37 STORIES', 3, TEXT);
  print(820, 46, '10 REGIONS', 3, MUTED);
  box(14, 76, 996, 3, GOLD);
}

function drawTagChip(x: number, y: number, tag: Tag, s: number): void {
  const c = TAG_COLOR[tag];
  const size = 7 * s + 4;
  box(x, y, size, size, c);
  print(x + Math.floor((size - 5 * s) / 2), y + 2, tag, s, DARK);
}

function drawLead(): void {
  const x = 14, y = 84, w = 996, h = 116;
  box(x, y, w, h, PANEL);
  outline(x, y, w, h, BORDER, 1);
  box(x, y, 6, h, GOLD);
  print(x + 16, y + 10, LEAD.kicker, 2, GOLD);
  drawTagChip(x + w - 40, y + 10, LEAD.tag, 2);
  printLines(x + 16, y + 28, LEAD.headline, 3, TEXT, 27);
  printLines(x + 16, y + 86, LEAD.sub, 2, BODY, 16);
}

function drawCards(): void {
  const cw = 325, ch = 98, gap = 8;
  const x0 = 14, y0 = 204;
  CARDS.forEach((c, i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const x = x0 + col * (cw + gap), y = y0 + row * (ch + gap);
    box(x, y, cw, ch, PANEL);
    outline(x, y, cw, ch, BORDER, 1);
    // pin chip: region number on gold
    box(x + 8, y + 6, 18, 18, GOLD);
    print(x + 8 + (c.region < 10 ? 4 : 1), y + 8, String(c.region), 2, DARK);
    print(x + 32, y + 8, c.regionName, 2, GOLD);
    drawTagChip(x + cw - 26, y + 6, c.tag, 1);
    const head = wrapText(c.headline, cw - 16, 2);
    const body = wrapText(c.body, cw - 16, 2);
    if (head.length > 2 || body.length > 2) {
      LAYOUT_ERRORS.push(`Card wraps past 2 lines: ${c.headline} / ${c.body}`);
    }
    printLines(x + 8, y + 26, head, 2, TEXT, 17);
    printLines(x + 8, y + 62, body, 2, BODY, 17);
  });
}

function drawMap(): void {
  const x = 14, y = 624, w = 996, h = 76;
  box(x, y, w, h, PANEL);
  outline(x, y, w, h, BORDER, 1);
  print(x + 8, y + 8, 'WHERE IT HAPPENED', 2, GOLD);
  // graticule
  for (let lo = -120; lo <= 180; lo += 60) {
    const [gx] = proj(lo, 0);
    segment(Math.round(gx), MAP.y0, Math.round(gx), MAP.y1, GRID, 1);
  }
  for (let la = 60; la >= -40; la -= 40) {
    const [, gy] = proj(0, la);
    segment(MAP.x0, Math.round(gy), MAP.x1, Math.round(gy), GRID, 1);
  }
  for (const cont of CONTINENTS) {
    const pts = polyLonLat(cont);
    polyFill(pts, LAND);
    polyStroke(pts, LANDLINE);
  }
  for (const [region, lon, lat] of PINS) {
    const [px2, py2] = proj(lon, lat);
    disc(Math.round(px2), Math.round(py2), 9, GOLD);
    const label = String(region);
    print(
      Math.round(px2) - Math.floor(measure(label, 1) / 2),
      Math.round(py2) - 3, label, 1, DARK,
    );
  }
  // legend, two columns of five
  REGIONS.forEach(([n, name], i) => {
    const lx = 680 + (i >= 5 ? 172 : 0);
    const ly = 640 + (i % 5) * 12;
    print(lx, ly, String(n), 1, GOLD);
    print(lx + measure(String(n), 1) + 3, ly, name, 1, TEXT);
  });
}

function drawTimeline(): void {
  print(14, 704, 'THE DAY, HOUR BY HOUR', 2, GOLD);
  segment(20, 736, 1004, 736, BORDER, 2);
  TIMELINE.forEach(([part, ev], i) => {
    const cx = 60 + i * 160;
    printCentred(cx, 720, part, 1, GOLD);
    disc(cx, 736, 5, GOLD);
    printCentred(cx, 740, ev, 1, BODY);
  });
}

function drawAlso(): void {
  print(14, 760, 'ALSO TODAY — 24 MORE STORIES', 2, GOLD);
  const colX = [14, 520];
  const colW = 490;
  ALSO.forEach((item, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = colX[col];
    const y = 780 + row * 16;
    box(x, y + 3, 6, 6, TAG_COLOR[item.tag]);
    const label = `[${item.region}] ${item.headline}`;
    if (measure(label, 2) > colW - 10) {
      LAYOUT_ERRORS.push(`ALSO item too long for one line: ${label}`);
    }
    print(x + 10, y, label, 2, TEXT);
  });
}

function drawFooter(): void {
  print(14, 972, "DATE CHECK: EVERY STORY IS FRIDAY'S NEWS — REPORTED 27 NOV 2026", 2, TEXT);
  // HOW SURE legend
  let lx = 14;
  print(lx, 990, 'HOW SURE:', 2, GOLD);
  lx += measure('HOW SURE: ', 2);
  const legend: Array<[Tag, string]> = [['O', 'OFFICIAL'], ['R', 'REPORTED'], ['C', 'CLAIM — UNVERIFIED']];
  for (const [tag, name] of legend) {
    box(lx, 992, 10, 10, TAG_COLOR[tag]);
    lx += 16;
    print(lx, 990, name, 2, BODY);
    lx += measure(name + '  ', 2);
  }
  print(14, 1008, 'SOURCES: REUTERS, CNN, WSJ, BBC, LE MONDE, TBS, THE STAR, TERRIKON', 2, MUTED);
}

// ---------------------------------------------------------------------------
function main(): void {
  box(0, 0, W, H, BG);
  drawMasthead();
  drawLead();
  drawCards();
  drawMap();
  drawTimeline();
  drawAlso();
  drawFooter();
  if (LAYOUT_ERRORS.length) throw new Error(LAYOUT_ERRORS.join('\n'));
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'entry.png'), buildPng());
}

main();
