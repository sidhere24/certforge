// WCAG contrast sampler from known values (rgb ints)
function lum(r, g, b) {
  const f = (c) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
  return 0.2126 * f(r / 255) + 0.7152 * f(g / 255) + 0.0722 * f(b / 255);
}
function contrast(r1, g1, b1, r2, g2, b2) {
  const l1 = Math.max(lum(r1, g1, b1), lum(r2, g2, b2));
  const l2 = Math.min(lum(r1, g1, b1), lum(r2, g2, b2));
  return ((l1 + 0.05) / (l2 + 0.05)).toFixed(2);
}
const samples = [
  ["body text #1b1d1a on #f8f7f4 (hero h1)", [27, 29, 26], [248, 247, 244]],
  ["body text #1b1d1a on #f8f7f4 (stats strong)", [27, 29, 26], [248, 247, 244]],
  ["dim text #545a53 on #f8f7f4", [84, 90, 83], [248, 247, 244]],
  ["footer-legal rgb(92,99,110) on #f8f7f4", [92, 99, 110], [248, 247, 244]],
  ["footer-legal rgb(92,99,110) on elev #ffffff", [92, 99, 110], [255, 255, 255]],
  ["white on accent #4338ca (CTA)", [255, 255, 255], [67, 56, 202]],
  ["white on accent #332aa8 (hover)", [255, 255, 255], [51, 42, 168]],
  ["accent #4338ca on white (link)", [67, 56, 202], [255, 255, 255]],
  ["border #e5e2da on white (hairline)", [229, 226, 218], [255, 255, 255]],
  ["dark bg #16181a text #f2f1ec (studio-dark)", [242, 241, 236], [22, 24, 26]],
];
for (const [name, a, b] of samples) console.log(contrast(a[0], a[1], a[2], b[0], b[1], b[2]) + " : " + name);
