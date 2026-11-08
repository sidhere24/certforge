import fs from 'node:fs';
import path from 'node:path';

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.js')) {
      const content = fs.readFileSync(full, 'utf8');
      if (content.includes('rel="nofollow') || content.includes("rel='nofollow")) {
        console.log('Found in:', full);
        const lines = content.split('\n');
        lines.forEach((l, i) => {
          if (l.includes('nofollow')) console.log(`  L${i+1}: ${l}`);
        });
      }
    }
  }
}
walk('src');
