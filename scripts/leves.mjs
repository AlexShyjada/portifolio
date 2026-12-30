// Versões leves das imagens do site: metade da largura (-m.webp) e uma miniatura borrada, embutida na página.
// Roda antes do build e refaz só o que mudou.
import { createHash } from 'node:crypto';
import { existsSync, globSync, readFileSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';

const out = 'src/data/leves.json';
const old = existsSync(out) ? JSON.parse(readFileSync(out, 'utf8')) : {};
const files = globSync(['public/projetos/*/{capa,desktop}.webp', 'public/projetos/*/estudo/*.webp', 'public/fotos/alex-mar*.webp']).filter((f) => !f.endsWith('-m.webp')).sort();
const all = {};
await Promise.all(files.map(async (f) => {
  const src = f.replaceAll('\\', '/').slice('public'.length);
  const half = f.replace(/\.webp$/, '-m.webp');
  const bytes = readFileSync(f);
  const v = createHash('sha1').update(bytes).digest('hex').slice(0, 10);
  if (!process.argv.includes("--tudo") && old[src]?.v === v && existsSync(half)) { all[src] = old[src]; return; }
  const { width, hasAlpha } = await sharp(bytes).metadata();
  const w = Math.round(width / 2);
  await sharp(bytes).resize(w).webp({ quality: 82, effort: 6, smartSubsample: true }).toFile(half);
  // Com transparência, a miniatura apareceria por trás da imagem.
  const mini = hasAlpha ? '' : (await sharp(bytes).resize(80).blur(0.8).webp({ quality: 60, effort: 6 }).toBuffer()).toString('base64');
  all[src] = { v, w, mini };
}));
writeFileSync(out, `${JSON.stringify(Object.fromEntries(Object.entries(all).sort(([a], [b]) => (a < b ? -1 : 1))), null, 1)}\n`);
console.log(`${files.length} imagens com versão leve`);
