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

assert.match(
  css,
  /:focus-visible[\s\S]*?outline:\s*[^;]+;/,
  'keyboard focus should be visibly indicated'
);

assert.ok(
  /@media\s*\(prefers-reduced-motion:\s*reduce\)/.test(css),
  'reduced-motion preferences should be respected'
);

assert.ok(
  /@media\s*\(max-width:\s*420px\)[\s\S]*?\.hero\s*\{[^}]*display:\s*flex/s.test(css),
  'phone hero should stack in a single-column flow without horizontal overflow'
);

assert.ok(
  /@media\s*\(max-width:\s*420px\)[\s\S]*?\.hero\s*\{[^}]*align-items:\s*stretch/s.test(css),
  'phone hero copy should stay within the viewport width'
);

assert.ok(
  /\.site-header\s*\{[^}]*position:\s*sticky[^}]*top:\s*0/s.test(css),
  'header should remain visible while scrolling'
);

assert.ok(
  /\.nav-shell\s*\{[^}]*grid-template-columns:\s*minmax\(0,\s*1fr\)\s+auto\s+minmax\(0,\s*1fr\)/s.test(css)
    && /\.site-nav\s*\{[^}]*justify-self:\s*center/s.test(css),
  'navigation should be centered between the brand and GitHub link'
);

assert.ok(
  /\.hero-photo\s*\{[^}]*width:\s*220px/s.test(css),
  'profile portrait should be larger on desktop'
);

assert.ok(
  /\.opportunity-indicator\s*\{[^}]*animation:\s*status-pulse/s.test(css)
    && /@media\s*\(prefers-reduced-motion:\s*reduce\)[\s\S]*?\.opportunity-indicator\s*\{[^}]*animation:\s*none/s.test(css),
  'status light should pulse but stop for reduced-motion preferences'
);

assert.match(
  css,
  /\.hero h1\s*\{[^}]*animation:\s*hero-reveal 600ms ease-out 0ms both/s,
  'hero heading should use the entrance animation first'
);

assert.match(
  css,
  /\.hero-copy > p\s*\{[^}]*animation:\s*hero-reveal 600ms ease-out 80ms both/s,
  'hero introduction should follow the heading'
);

assert.match(
  css,
  /\.hero-actions\s*\{[^}]*animation:\s*hero-reveal 600ms ease-out 160ms both/s,
  'hero actions should follow the introduction'
);

assert.match(
  css,
  /\.profile-links\s*\{[^}]*animation:\s*hero-reveal 600ms ease-out 240ms both/s,
  'profile links should follow the hero actions'
);

assert.match(
  css,
  /@keyframes hero-reveal\s*\{[\s\S]*?from\s*\{[^}]*opacity:\s*0\.95[^}]*transform:\s*translateY\(10px\)[^}]*\}[\s\S]*?to\s*\{[^}]*opacity:\s*1[^}]*transform:\s*translateY\(0\)/s,
  'hero entrance should remain readable while fading in and rising 10px'
);

assert.match(
  css,
  /@media\s*\(prefers-reduced-motion:\s*reduce\)[\s\S]*?\.hero h1,\s*\.hero-copy > p,\s*\.hero-actions,\s*\.profile-links\s*\{[^}]*animation:\s*none/s,
  'hero entrance should be disabled for reduced-motion preferences'
);

console.log('Responsive layout and hero motion checks passed');
