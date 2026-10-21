// Check the two office files the way Word and Excel would: open the package
// with the Windows packaging API (which checks the content types and the
// relationships), then parse every part as XML.
//
//   node tools/check-office-files.mjs

import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const files = ['C:/CertForge/docs/PRICE_LADDER.xlsx', 'C:/CertForge/docs/PRICE_LADDER.docx'];
const psPath = (p) => p.replace(/\//g, '\\');
let failed = 0;

for (const file of files) {
  const size = fs.readFileSync(file).length;
  const ps = `$ErrorActionPreference='Stop';
Add-Type -AssemblyName WindowsBase;
$p=[System.IO.Packaging.Package]::Open('${psPath(file)}',[System.IO.FileMode]::Open,[System.IO.FileAccess]::Read);
$parts=@();
foreach($part in $p.GetParts()){
  $s=$part.GetStream(); $r=New-Object System.IO.StreamReader($s); $text=$r.ReadToEnd(); $r.Close();
  try { [xml]$parsed = $text; $ok='well-formed' } catch { $ok='MALFORMED: ' + $_.Exception.Message }
  $parts += ($part.Uri.ToString() + '  ' + $ok);
}
$rels=@();
foreach($rel in $p.GetRelationships()){ $rels += ($rel.Id + ' -> ' + $rel.TargetUri) }
$p.Close();
Write-Output 'PARTS';
$parts | ForEach-Object { Write-Output ('  ' + $_) };
Write-Output 'RELATIONSHIPS';
$rels | ForEach-Object { Write-Output ('  ' + $_) };`;

  try {
    const out = execFileSync('powershell.exe', ['-NoProfile', '-Command', ps], { encoding: 'utf8' });
    console.log(`\n${file} (${size.toLocaleString()} bytes)`);
    console.log(out.trim().split('\n').map((l) => `  ${l}`).join('\n'));
    if (/MALFORMED/.test(out)) { failed += 1; console.log('  ^ a part is not well-formed XML'); }
  } catch (e) {
    failed += 1;
    console.log(`\n${file}: the packaging API refused it`);
    console.log(String(e.stdout || '') + String(e.stderr || ''));
  }
}

console.log(failed ? `\n${failed} file(s) failed` : '\nboth files open as valid packages with well-formed XML');
process.exit(failed ? 1 : 0);
