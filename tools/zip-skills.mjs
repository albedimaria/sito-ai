// Crea gli zip delle skill da scaricare: skills/<nome>/ → public/scarica/<nome>.zip.
// claude.ai vuole la cartella della skill al primo livello dello zip, con SKILL.md dentro
// (Help Center, "Use skills in Claude"). Le cartelle modello, che non sono skill, stanno in
// modelli/<nome>/ e diventano public/scarica/<nome>.zip nello stesso modo. Nessuna dipendenza: zlib di Node (crc32 da Node 22.2).
import { existsSync, readdirSync, readFileSync, statSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { deflateRawSync, crc32 } from 'node:zlib';

const ROOT = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const SRC = join(ROOT, 'skills');
const MODELLI = join(ROOT, 'modelli');
const OUT = join(ROOT, 'public', 'scarica');

function files(dir) {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? files(p) : [p];
  });
}

/** Zip minimale (deflate, nessuna cifratura), data fissa così lo zip non cambia a ogni build. */
export function zip(entries) {
  const locals = [];
  const centrals = [];
  let offset = 0;
  const DOS_TIME = 0;
  const DOS_DATE = (2026 - 1980) << 9 | 1 << 5 | 1;
  for (const { name, data } of entries) {
    const nameBuf = Buffer.from(name, 'utf8');
    const comp = deflateRawSync(data);
    const crc = crc32(data);
    const head = Buffer.alloc(30);
    head.writeUInt32LE(0x04034b50, 0);
    head.writeUInt16LE(20, 4);
    head.writeUInt16LE(0x0800, 6); // nomi in UTF-8
    head.writeUInt16LE(8, 8);
    head.writeUInt16LE(DOS_TIME, 10);
    head.writeUInt16LE(DOS_DATE, 12);
    head.writeUInt32LE(crc, 14);
    head.writeUInt32LE(comp.length, 18);
    head.writeUInt32LE(data.length, 22);
    head.writeUInt16LE(nameBuf.length, 26);
    head.writeUInt16LE(0, 28);
    locals.push(head, nameBuf, comp);

    const cen = Buffer.alloc(46);
    cen.writeUInt32LE(0x02014b50, 0);
    cen.writeUInt16LE(20, 4);
    cen.writeUInt16LE(20, 6);
    cen.writeUInt16LE(0x0800, 8);
    cen.writeUInt16LE(8, 10);
    cen.writeUInt16LE(DOS_TIME, 12);
    cen.writeUInt16LE(DOS_DATE, 14);
    cen.writeUInt32LE(crc, 16);
    cen.writeUInt32LE(comp.length, 20);
    cen.writeUInt32LE(data.length, 24);
    cen.writeUInt16LE(nameBuf.length, 28);
    cen.writeUInt32LE(offset, 42);
    centrals.push(cen, nameBuf);
    offset += head.length + nameBuf.length + comp.length;
  }
  const cdSize = centrals.reduce((s, b) => s + b.length, 0);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(entries.length, 8);
  end.writeUInt16LE(entries.length, 10);
  end.writeUInt32LE(cdSize, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...locals, ...centrals, end]);
}

/** Scrive public/scarica/<nome>.zip con la cartella al primo livello. */
function scriviZip(dir, nome, lista) {
  const entries = lista.map((f) => ({
    name: `${nome}/${relative(dir, f).split(sep).join('/')}`,
    data: readFileSync(f),
  }));
  writeFileSync(join(OUT, `${nome}.zip`), zip(entries));
  return entries.length;
}

mkdirSync(OUT, { recursive: true });
for (const nome of readdirSync(SRC)) {
  const dir = join(SRC, nome);
  if (!statSync(dir).isDirectory()) continue;
  const lista = files(dir).sort();
  if (!lista.some((f) => relative(dir, f) === 'SKILL.md')) {
    console.error(`skills/${nome}: manca SKILL.md`);
    process.exit(1);
  }
  const quanti = scriviZip(dir, nome, lista);
  // Per Claude Code basta il file: le lezioni del gradino costruire danno il link a
  // /scarica/<nome>/SKILL.md e Claude Code lo installa da solo in ~/.claude/skills/.
  mkdirSync(join(OUT, nome), { recursive: true });
  writeFileSync(join(OUT, nome, 'SKILL.md'), readFileSync(join(dir, 'SKILL.md')));
  console.log(`public/scarica/${nome}.zip (${quanti} file) + ${nome}/SKILL.md`);
}

for (const nome of readdirSync(MODELLI)) {
  const dir = join(MODELLI, nome);
  if (!statSync(dir).isDirectory()) continue;
  const lista = files(dir).sort();
  if (lista.length === 0 || existsSync(join(SRC, nome))) {
    console.error(`modelli/${nome}: cartella vuota o nome già usato da una skill`);
    process.exit(1);
  }
  console.log(`public/scarica/${nome}.zip (${scriviZip(dir, nome, lista)} file)`);
}
