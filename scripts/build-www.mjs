// Copies the game into www/, the folder Capacitor packs into the iPhone/Android app.
// The website itself is served straight from the repo root and doesn't need this.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

const OUT = 'www';
const FILES = ['index.html', 'styles.css', 'privacy.html'];
const DIRS = ['src', 'fonts'];

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT);
for (const f of FILES) cpSync(f, `${OUT}/${f}`);
for (const d of DIRS) cpSync(d, `${OUT}/${d}`, { recursive: true });
// The app makes no outside requests: use the packed copy of the font instead of Google Fonts.
for (const f of ['index.html', 'privacy.html']) {
  const html = readFileSync(`${OUT}/${f}`, 'utf8').split('\n').filter(l => !/fonts\.(googleapis|gstatic)\.com/.test(l)).join('\n')
    .replace('</title>', '</title>\n<link rel="stylesheet" href="fonts/fonts.css">');
  writeFileSync(`${OUT}/${f}`, html);
}
console.log(`Copied ${FILES.length} files and ${DIRS.join(', ')} into ${OUT}/`);
