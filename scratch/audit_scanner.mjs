import fs from 'node:fs';
import path from 'node:path';

const findings = [];

function scanFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split('\n');

  lines.forEach((line, index) => {
    const lineNum = index + 1;

    // 1. SearchParams directly interpolated in HTML without escaping
    if (/\$\{.*url\.searchParams\.get\([^)]+\).*\}/.test(line) && !line.includes('escapeHtml') && !line.includes('encodeURIComponent') && !line.includes('Number(')) {
      findings.push({ file: filePath, line: lineNum, category: 'Security: Potential XSS in query param', snippet: line.trim() });
    }

    // 2. User inputs directly interpolated without escapeHtml
    if (/\$\{.*(?:body\.[a-zA-Z0-9_]+|user\.[a-zA-Z0-9_]+).*\}/.test(line) && !line.includes('escapeHtml') && !line.includes('Number(') && !line.includes('avatarHtml') && !line.includes('normalize')) {
      // Exclude booleans or IDs
      if (!line.includes('.id') && !line.includes('.role') && !line.includes('.count') && !line.includes('.length') && !line.includes('?') && !line.includes('.theme') && !line.includes('.accent') && !line.includes('.design')) {
        findings.push({ file: filePath, line: lineNum, category: 'Security/XSS: Unescaped user object interpolation', snippet: line.trim() });
      }
    }

    // 3. Raw img tags without alt
    if (/<img\b[^>]*>/i.test(line) && !/alt=["'][^"']*["']/i.test(line)) {
      findings.push({ file: filePath, line: lineNum, category: 'Accessibility: <img> without alt', snippet: line.trim() });
    }

    // 4. Form method=POST without CSRF token or standard hidden field
    if (/<form\b[^>]*method=["']post["'][^>]*>/i.test(line) && !line.includes('csrf') && !filePath.includes('util.js')) {
      // Note: util.js prepareHtml automatically injects csrf_token into all method="post" forms!
    }

    // 5. Buttons without text content or aria-label
    if (/<button\b[^>]*>[ \t]*<\/button>/i.test(line) && !/aria-label=/i.test(line)) {
      findings.push({ file: filePath, line: lineNum, category: 'Accessibility: Empty button without aria-label', snippet: line.trim() });
    }
  });
}

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== 'node_modules' && entry.name !== '.git') walk(full);
    } else if (entry.name.endsWith('.js') || entry.name.endsWith('.mjs')) {
      scanFile(full);
    }
  }
}

walk('src');
scanFile('server.js');

console.log(JSON.stringify(findings, null, 2));
console.log(`\nScan complete. Total potential findings: ${findings.length}`);
