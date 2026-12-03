// tests/verify_html.js
const fs = require('fs');
const path = require('path');

const rootDir = path.join(__dirname, '..');
const pages = ['index.html', 'systems.html', 'laser-mower.html', 'about.html'];
const contents = {};

for (const page of pages) {
  const fullPath = path.join(rootDir, page);
  if (!fs.existsSync(fullPath)) {
    console.error(`FAIL: Missing page ${page}`);
    process.exit(1);
  }
  contents[page] = fs.readFileSync(fullPath, 'utf8');
}

const combinedHtml = pages.map(p => contents[p]).join('\n');

// Per-page multi-page navigation, viewport, and render-blocking expectations
let failed = false;
for (const page of pages) {
  const html = contents[page];
  const perPageChecks = [
    'meta name="viewport"',
    'rel="expect"',
    'blocking="render"',
    'index.html',
    'systems.html',
    'laser-mower.html',
    'about.html',
    'footer-nav',
    'floating-whatsapp-btn'
  ];
  for (const check of perPageChecks) {
    if (!html.includes(check)) {
      console.error(`FAIL: ${page} missing "${check}"`);
      failed = true;
    }
  }
}

// Page-specific anchor IDs
const pageSpecific = {
  'index.html': ['id="hero"', 'id="airos-blueprint"', 'id="trials"', 'id="trial-lightbox"', 'id="impact"', 'id="contact"', 'platform-portals'],
  'systems.html': ['id="page-hero"', 'id="technologies"', 'id="motion-schematic"', 'data-tabs', 'data-filters'],
  'laser-mower.html': ['id="page-hero"', 'id="laser-mower"', 'id="mower-architecture"', 'data-mower-mode="dual"'],
  'about.html': ['id="page-hero"', 'id="about"', 'id="lifecycle"', 'id="incubation"']
};

for (const [page, checks] of Object.entries(pageSpecific)) {
  for (const check of checks) {
    if (!contents[page].includes(check)) {
      console.error(`FAIL: ${page} missing page-specific marker "${check}"`);
      failed = true;
    }
  }
}

// Sitewide company data, WebP assets, SEO, Web3Forms, institutional backing
const requiredSitewide = [
  'Kashbot Agri Systems Private Limited',
  'Buchpora, Srinagar, Jammu &amp; Kashmir',
  '190020',
  'info@kashbot.in',
  '7006613634',
  'Space+Grotesk',
  'Plus+Jakarta+Sans',
  'JetBrains+Mono',
  'assets/logo.svg',
  'assets/logo-mark.svg',
  'Agricultural Robotics',
  'Precision Agricultural Machinery',
  'Intelligent Spraying Systems',
  'Laser-Based Weed Management',
  'Research, Prototyping and Automation',
  'Identify a specific agricultural problem',
  'Develop a suitable mechanical and automation concept',
  'Integrate relevant sensors, control systems',
  'Build and test prototypes',
  'Evaluate performance and refine',
  'Autonomous Grass-Cutting',
  'id="hero-lidar-canvas"',
  'id="mower-sim-canvas"',
  'id="drift-sim-canvas"',
  'data-hero-canvas="constellation"',
  'data-hero-canvas="topography"',
  'pagereveal',
  'id="vision-modes"',
  'id="boot-screen"',
  'JKCIP',
  'SKIEE',
  'telemetry-ticker',
  'contour-divider',
  'footer-wordmark',
  'fetchpriority="high"',
  'assets/rover.png',
  'assets/active-spraying-trial.jpg',
  'assets/rover-in-orchard.jpg',
  'assets/field-trial-setup.jpg',
  'assets/rover-in-orchard.webp',
  'assets/active-spraying-trial.webp',
  'assets/field-trial-setup.webp',
  'og:image',
  'application/ld+json',
  'wa.me/917006613634',
  'action="https://api.web3forms.com/submit"',
  '072bfda0-e3e8-45f7-a15c-c100ad09bd56',
  'name="access_key"',
  'name="subject"',
  'name="from_name"',
  'name="inquiry_type"',
  'name="name"',
  'name="email"',
  'name="phone"',
  'name="organization"',
  'name="message"',
  'name="botcheck"'
];

for (const str of requiredSitewide) {
  if (!combinedHtml.includes(str)) {
    console.error(`FAIL: Missing required content across 4-page site: "${str}"`);
    failed = true;
  }
}

if (failed) {
  process.exit(1);
} else {
  console.log("PASS: All 4 HTML pages, cross-document links, systems, R&D lifecycle, WebP photos, JKCIP/SKIEE incubation, and Web3Forms form are valid.");
}
