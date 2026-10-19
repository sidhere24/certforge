// Version every static asset URL with a hash of the file's mtime+size, so a
// browser that cached app.js can never run it against a freshly rendered page.
// The ETag/revalidate headers already cover this, but a changed URL guarantees
// it: the browser has to fetch the new file because it has never seen it.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const VIEWS = path.join(ROOT, 'src', 'views.js');
const ROUTES = path.join(ROOT, 'src', 'routes');

function version(file) {
  try {
    const st = fs.statSync(file);
    return (st.size.toString(36) + st.mtimeMs.toString(36)).slice(-10);
  } catch { return '0'; }
}

// 1. views.js: the helper and the stylesheet link
let v = fs.readFileSync(VIEWS, 'utf8');
if (!v.includes('export function assetVersion')) {
  const helper = `
// The version stamp for static assets. It changes whenever the file changes, so
// a browser that cached the old app.js is forced to fetch the new one instead
// of running yesterday's code against today's page.
let assetVersionCache = null;
export function assetVersion() {
  if (assetVersionCache) return assetVersionCache;
  const publicDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public');
  const stamp = (name) => {
    try {
      const st = fs.statSync(path.join(publicDir, name));
      return (st.size.toString(36) + st.mtimeMs.toString(36)).slice(-10);
    } catch { return '0'; }
  };
  assetVersionCache = stamp('app.js') + stamp('styles.css');
  return assetVersionCache;
}
`;
  // insert the helper before the first exported function
  const at = v.indexOf('export function');
  v = v.slice(0, at) + helper + '\n' + v.slice(at);
  // make sure path/fileURLToPath are imported
  if (!/from 'node:path'/.test(v)) {
    v = v.replace(/^(import .*?;)$/m, "$1\nimport path from 'node:path';\nimport { fileURLToPath } from 'node:url';");
  }
}
v = v.replace('<link rel="stylesheet" href="/assets/styles.css">', '<link rel="stylesheet" href="/assets/styles.css?v=${assetVersion()}">');
fs.writeFileSync(VIEWS, v);
console.log('views.js: assetVersion helper + versioned stylesheet');

// 2. every route that loads app.js
let touched = 0;
for (const f of fs.readdirSync(ROUTES).filter((x) => x.endsWith('.js'))) {
  const p = path.join(ROUTES, f);
  let s = fs.readFileSync(p, 'utf8');
  if (!s.includes('/assets/app.js')) continue;
  s = s.replace(/src="\/assets\/app\.js"/g, 'src="/assets/app.js?v=${assetVersion()}"');
  if (!/assetVersion/.test(s.split('\n').slice(0, 20).join('\n'))) {
    // add assetVersion to the existing views.js import
    s = s.replace(/import \{([^}]*)\} from '\.\.\/views\.js';/, (m, names) => {
      const list = names.split(',').map((x) => x.trim()).filter(Boolean);
      if (!list.includes('assetVersion')) list.push('assetVersion');
      return `import { ${list.join(', ')} } from '../views.js';`;
    });
  }
  fs.writeFileSync(p, s);
  touched += 1;
  console.log('  ' + f + ': versioned app.js');
}
console.log(`\n${touched} route file(s) updated`);
