const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const htmlPath = path.join(__dirname, '..', 'index.html');
const html = fs.readFileSync(htmlPath, 'utf8');
const nav = html.match(/<nav\b[\s\S]*?<\/nav>/i)?.[0];
const projectSection = html.match(/<section\b[^>]*id="projects"[\s\S]*?<\/section>/i)?.[0];
const assertHtmlMatches = (pattern, message) => assert.ok(pattern.test(html), message);

assert.ok(nav, 'page should have a primary navigation');
assertHtmlMatches(/<section\b[^>]*id="home"[^>]*class="[^"]*\bhero\b/i, 'page should have a home hero');
assertHtmlMatches(/class="[^"]*\bhero-profile\b/i, 'hero should group the portrait and opportunity status');
assertHtmlMatches(/class="[^"]*\bopportunity-status\b[^"]*"[^>]*>[\s\S]*?Open for opportunities/i, 'hero should show the user-requested opportunity status');
assertHtmlMatches(/class="[^"]*\bopportunity-indicator\b[^"]*"[^>]*aria-hidden="true"/i, 'decorative status indicator should be hidden from screen readers');

for (const target of ['home', 'projects', 'about', 'contact']) {
  assert.match(nav, new RegExp(`href="#${target}"`), `navigation should link to ${target}`);
  assertHtmlMatches(new RegExp(`\\bid="${target}"`), `navigation target ${target} should exist`);
}

assert.ok(projectSection, 'page should have a projects section');
const cards = projectSection.match(/<article\b[^>]*class="[^"]*\bproject-card\b[^"]*"[\s\S]*?<\/article>/gi) || [];
assert.equal(cards.length, 6, 'all six project cards should remain visible');

for (const [index, card] of cards.entries()) {
  assert.match(card, /<img\b[^>]*src="assets\/images\/[^"]+"[^>]*alt="[^"]{3,}"/i, `project ${index + 1} should have a descriptive image alternative`);
  assert.match(card, /<a\b[^>]*href="https?:\/\//i, `project ${index + 1} should retain an external link`);
}

const preservedProjectLinks = [
  'https://github.com/suv789/AI-Powered-Retail-Chain-Dashboard',
  'https://ai-powered-retail-chain-dashboard-42kxp5uelufvsiuf9g8zlj.streamlit.app/',
  'https://github.com/suv789/Enterprise-Retail-Lakehouse-Analytics',
  'https://github.com/suv789/Enterprise-Retail-Lakehouse-Analytics/tree/main/powerbi',
  'https://github.com/suv789/Supply-Chain-Analytics-Power-BI',
  'https://drive.google.com/file/d/19p-HSKtTPQapYUoWIWFafdo4XRYDJVaT/view',
  'https://github.com/suv789/Olist_End_To_End_Data_Analytics',
  'https://github.com/suv789/Olist_End_To_End_Data_Analytics/tree/main/8_PowerBI_Dashboard',
  'https://github.com/suv789/SQL-Data-warehouse-project',
  'https://github.com/suv789/SQL-Data-warehouse-project/blob/main/docs/data_architecture.png',
  'https://github.com/suv789/Insurance-Claims-KPI-Risk-Analytics-Microsoft-Fabric-',
  'https://github.com/suv789/Insurance-Claims-KPI-Risk-Analytics-Microsoft-Fabric-/blob/main/dashboard/screenshots/Insurance_dashboard.png'
];

for (const link of preservedProjectLinks) {
  assert.ok(projectSection.includes(link), `project destination should be preserved: ${link}`);
}

assertHtmlMatches(/class="[^"]*\bskill-badges\b/i, 'skills should be presented as compact badges');
assertHtmlMatches(/class="[^"]*\boverview-grid\b/i, 'page should have a closing overview grid');
assertHtmlMatches(/<form\b[^>]*action="https:\/\/formsubmit\.co\/suvajitbera789@gmail\.com"[^>]*method="POST"/i, 'contact form should keep its FormSubmit endpoint and POST method');
assert.ok(html.includes('https://www.linkedin.com/in/suvajit-bera-ba4630269/'), 'LinkedIn profile should be preserved');
assert.ok(html.includes('https://github.com/suv789'), 'GitHub profile should be preserved');
assert.ok(html.includes('assets/Suvajit_Bera_Resume.pdf'), 'CV download should be preserved');

for (const field of ['name', 'email', 'subject', 'message']) {
  assertHtmlMatches(new RegExp(`\\bname="${field}"[^>]*\\brequired\\b`, 'i'), `contact form should require ${field}`);
}

console.log('Portfolio structure: all assertions passed');
