#!/usr/bin/env node
/**
 * Genera public/og.png (1200×630), l'anteprima quando un link del sito viene condiviso.
 * Il logo a puntini (public/logo.svg) al centro, sul fondo «carta» della palette.
 * Si rilancia a mano solo se cambiano logo o palette: `node tools/og.mjs`.
 */
import { readFileSync } from 'node:fs';
import sharp from 'sharp';

const W = 1200, H = 630;
const CARTA = '#130b2a', LINEA = '#34286a';
const logo = readFileSync('public/logo.svg', 'utf8');
const [, , , lw, lh] = /viewBox="([-\d.]+) ([-\d.]+) ([\d.]+) ([\d.]+)"/.exec(logo).map(Number);
const largo = 860;
const alto = (largo * lh) / lw;
const interno = logo.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
const [vx, vy] = /viewBox="([-\d.]+) ([-\d.]+)/.exec(logo).slice(1).map(Number);

/* Una griglia di puntini appena visibile, la stessa grana del logo. */
let griglia = '';
for (let y = 15; y < H; y += 30) for (let x = 15; x < W; x += 30) griglia += `<circle cx="${x}" cy="${y}" r="1.6" fill="${LINEA}"/>`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<rect width="${W}" height="${H}" fill="${CARTA}"/>${griglia}
<rect x="${(W - largo) / 2 - 40}" y="${(H - alto) / 2 - 40}" width="${largo + 80}" height="${alto + 80}" fill="${CARTA}"/>
<svg x="${(W - largo) / 2}" y="${(H - alto) / 2}" width="${largo}" height="${alto}" viewBox="${vx} ${vy} ${lw} ${lh}">${interno}</svg>
</svg>`;

await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile('public/og.png');
console.log('public/og.png · 1200×630');
