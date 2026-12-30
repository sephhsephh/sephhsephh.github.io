// Checks projects.js, index.html and the media files before publishing: node tools/check.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { createHash } from 'node:crypto';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8').replace(/\r\n/g, '\n');
const errors = [], warnings = [];
const err = (m) => errors.push(m), warn = (m) => warnings.push(m);

const js = read('projects.js'), html = read('index.html');
let projects = [];
try {
  new vm.Script(js);
  const start = js.indexOf('const PROJECTS = [') + 'const PROJECTS = '.length;
  projects = vm.runInNewContext(js.slice(start, js.indexOf('\n  ];', start) + 4));
} catch (e) { err(`projects.js does not run: ${e.message}`); }

// index.html asks for style.css?v=<fingerprint>, so a browser never mixes a new page with an old saved script
let stamped = html;
for (const f of ['style.css', 'main.js', 'projects.js']) {
  const v = createHash('sha256').update(read(f)).digest('hex').slice(0, 8);
  stamped = stamped.replace(new RegExp(`"${f.replace('.', '\\.')}(?:\\?v=\\w+)?"`), `"${f}?v=${v}"`);
}
if (stamped !== html) {
  if (process.argv.includes('--stamp')) fs.writeFileSync(path.join(root, 'index.html'), stamped);
  else err('index.html: the file versions are out of date. Run: node tools/check.mjs --stamp');
}

const used = new Set();
function file(ref, where, maxMB) {
  if (typeof ref !== 'string' || !/^assets\/[\w./-]+$/.test(ref)) return err(`${where}: "${ref}" must be a path like assets/img/name.jpg (letters, numbers, - and _ only)`);
  used.add(ref);
  // compare against the real folder listing, because GitHub Pages is case-sensitive and Windows is not
  const dir = path.join(root, path.dirname(ref));
  if (!fs.existsSync(dir) || !fs.readdirSync(dir).includes(path.basename(ref))) return err(`${where}: ${ref} does not exist (check upper and lower case)`);
  const mb = fs.statSync(path.join(root, ref)).size / 1048576;
  if (mb > 50) err(`${where}: ${ref} is ${mb.toFixed(1)} MB. Use YouTube for long videos`);
  else if (mb > maxMB) warn(`${where}: ${ref} is ${mb.toFixed(1)} MB (aim for under ${maxMB} MB)`);
}
const text = (v) => typeof v === 'string' && v.trim() !== '';
const pair = (v) => Array.isArray(v) && v.length === 2;
const KEYS = ['id', 'glyph', 'title', 'meta', 'facts', 'about', 'highlights', 'lists', 'timeline', 'tags', 'links', 'media'];

const ids = new Set();
for (const p of projects) {
  const at = p.id || p.title || '(project without an id)';
  if (ids.has(p.id)) err(`${at}: id is used twice`);
  ids.add(p.id);
  for (const k of ['id', 'glyph', 'title', 'meta']) if (!text(p[k])) err(`${at}: ${k} is missing`);
  for (const k of ['facts', 'about', 'lists', 'tags', 'links', 'media']) if (!Array.isArray(p[k])) err(`${at}: ${k} must be a list (use [] if empty)`);
  for (const k of Object.keys(p)) if (!KEYS.includes(k)) err(`${at}: unknown field "${k}"`);
  if (!html.includes(`data-project="${p.id}"`)) err(`${at}: index.html has no card with data-project="${p.id}"`);
  for (const f of p.facts || []) if (!pair(f) || !f.every(text)) err(`${at}: facts need ['Label', 'Value']`);
  for (const h of p.highlights || []) if (!pair(h) || !h.every(text)) err(`${at}: highlights need ['200+', 'pets to hire'], both as text`);
  if ((p.highlights || []).length > 4) warn(`${at}: more than 4 highlights looks crowded`);
  for (const l of p.lists || []) if (!pair(l) || !text(l[0]) || !Array.isArray(l[1])) err(`${at}: lists need ['Heading', ['Point', 'Point']]`);
  for (const l of p.links || []) if (!pair(l) || !/^https:\/\//.test(l[1])) err(`${at}: links need ['Label', 'https://...']`);
  (p.media || []).forEach((m, i) => {
    const w = `${at} media ${i + 1}`;
    if (!text(m.alt)) err(`${w}: alt text is missing`);
    const kinds = ['src', 'video', 'youtube'].filter((k) => m[k]);
    if (kinds.length !== 1) return err(`${w}: needs exactly one of src, video or youtube`);
    if (m.src) file(m.src, w, 0.6);
    if (m.video) { file(m.video, w, 10); if (!m.poster) err(`${w}: a video needs a poster image`); }
    if (m.youtube && !/^[\w-]{11}$/.test(m.youtube)) err(`${w}: youtube must be the 11-character video ID, not a link`);
    if (m.poster) file(m.poster, w, 0.6);
  });
  for (const u of p.timeline || []) {
    const w = `${at} timeline "${u.title || u.date}"`;
    const m = /^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(u.date || '');
    if (!m || +m[2] < 1 || +m[2] > 12 || (m[3] && new Date(`${u.date}T00:00:00Z`).toISOString().slice(0, 10) !== u.date)) err(`${w}: date must be a real 'YYYY-MM-DD' or 'YYYY-MM'`);
    if (!text(u.title)) err(`${w}: title is missing`);
    if (u.image) { file(u.image, w, 0.6); if (!text(u.alt)) err(`${w}: alt text is missing`); }
    for (const k of Object.keys(u)) if (!['date', 'title', 'text', 'image', 'alt'].includes(k)) err(`${w}: unknown field "${k}"`);
  }
}
for (const [, id] of html.matchAll(/data-project="([^"]+)"/g)) if (projects.length && !ids.has(id)) err(`index.html: the card "${id}" has no entry in projects.js`);
for (const [, ref] of html.replace(/<!--[\s\S]*?-->/g, '').matchAll(/(?:src|data-clip|href)="(assets\/[^"]+)"/g)) file(ref, 'index.html', ref.startsWith('assets/video') ? 4 : 0.6);

for (const [name, body] of [['projects.js', js], ['index.html', html]]) {
  if (/\bOJT\b|practicum/i.test(body)) err(`${name}: mentions OJT or practicum, which stays off this site`);
  if (/(?:\+63|\b0)[\s-]?9\d{2}[\s-]?\d{3}[\s-]?\d{4}\b/.test(body)) err(`${name}: contains a phone number`);
  if (/[A-Z]:\\+Users|\/Users\/|\/c\/Users/.test(body)) err(`${name}: contains a path from someone's computer`);
}
for (const d of ['assets/img', 'assets/video']) for (const f of fs.readdirSync(path.join(root, d))) if (!used.has(`${d}/${f}`) && !(html + read('style.css')).includes(`${d}/${f}`)) warn(`${d}/${f} is not used anywhere`);

warnings.forEach((w) => console.log(`note   ${w}`));
errors.forEach((e) => console.log(`ERROR  ${e}`));
console.log(errors.length ? `\n${errors.length} problem(s) to fix before publishing.` : `\nOK: ${projects.length} projects checked.`);
process.exit(errors.length ? 1 : 0);
