const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const cssPath = path.join(__dirname, '..', 'assets', 'css', 'style.css');
const css = fs.readFileSync(cssPath, 'utf8');

assert.match(
  css,
  /\.projects-grid\s*\{[^}]*grid-template-columns:\s*repeat\(3,\s*minmax\(0,\s*1fr\)\)/s,
  'desktop project grid should use three equal columns'
);

assert.match(
  css,
  /@media \(max-width:\s*992px\)[\s\S]*?\.projects-grid\s*\{[^}]*grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)/,
  'tablet project grid should use two equal columns'
);

assert.match(
  css,
  /@media \(max-width:\s*640px\)[\s\S]*?\.projects-grid\s*\{[^}]*grid-template-columns:\s*1fr/,
  'phone project grid should use one column'
);

assert.match(
  css,
  /@media \(max-width:\s*640px\)[\s\S]*?\.project-buttons\s*\{[^}]*flex-direction:\s*column/,
  'phone project actions should stack vertically'
);

const baseCss = css.split('@media (hover: hover)')[0];

assert.doesNotMatch(
  baseCss,
  /\.btn:hover\s*\{[^}]*transform:\s*translateY\(-2px\)/s,
  'button hover transform should only apply to fine-pointer devices'
);

console.log('Responsive project layout: 5 assertions passed');
