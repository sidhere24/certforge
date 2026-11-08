const slugs = ['ms-203-microsoft-365-messaging-administrator', 'or-sql-071', 'sap-act', 'sf-pdi-salesforce-certified-platform-developer-i'];

for (const slug of slugs) {
  const res = await fetch('http://127.0.0.1:3000/courses/' + slug);
  const html = await res.text();
  console.log('=== ' + slug + ' ===');
  const matches = [...html.matchAll(/(.{0,50}(\[object Object\]|>undefined<|>null<).{0,50})/g)];
  if (matches.length) {
    for (const m of matches) {
      console.log('  MATCH:', m[0].replace(/\n/g, ' '));
    }
  } else {
    console.log('  No broken values');
  }
  const descMatch = html.match(/<meta name="description" content="([^"]+)"/);
  if (descMatch) {
    console.log('  Description length:', descMatch[1].length, descMatch[1]);
  }
}
