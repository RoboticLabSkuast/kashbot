const fs = require('fs');
const path = require('path');

const htmlPath = path.join(__dirname, '..', 'index.html');
const html = fs.readFileSync(htmlPath, 'utf8');

const requiredStrings = [
  // Single-URL SPA views & navigation routes
  'id="view-home"',
  'id="view-systems"',
  'id="view-mower"',
  'id="view-trials"',
  'id="view-about"',
  'id="view-contact"',
  'id="workspace-tablist"',
  'id="workspace-tab-slider"',
  'id="nav-slider"',
  'id="lifecycle-visualizer"',
  'data-route="home"',
  'data-route="systems"',
  'data-route="mower"',
  'data-route="trials"',
  'data-route="about"',
  'data-route="contact"',
  'id="back-to-top-btn"',

  // Core identity & contact info
  'Kashbot Agri Systems Private Limited',
  'Buchpora, Srinagar, Jammu &amp; Kashmir',
  '190020',
  'info@kashbot.in',
  '7006613634',

  // Fonts, logos & hero performance
  'Space+Grotesk',
  'Plus+Jakarta+Sans',
  'JetBrains+Mono',
  'assets/logo.svg',
  'assets/logo-mark.svg',
  'fetchpriority="high"',

  // Tech panel categories & lifecycle stages
  'Agricultural Robotics',
  'Precision Machinery',
  'Intelligent Spraying',
  'Laser-Based Weed Management',
  'Research, Prototyping and Automation',
  'Problem Identification',
  'Concept Engineering',
  'Hardware Integration',
  'Prototype Validation',
  'Refinement &amp; Deployment',

  // Laser Mower & Interactive canvases
  'Autonomous Grass-Cutting',
  'id="hero-lidar-canvas"',
  'id="mower-sim-canvas"',
  'id="drift-sim-canvas"',
  'data-hero-canvas="constellation"',
  'data-hero-canvas="topography"',

  // Interactive widgets & visual sections
  'id="vision-modes"',
  'id="trial-lightbox"',
  'id="boot-screen"',
  'JKCIP',
  'SKIEE',
  'telemetry-ticker',
  'contour-divider',
  'footer-wordmark',

  // Media assets
  'assets/rover-in-orchard.webp',
  'assets/rover-in-orchard.jpg',
  'assets/active-spraying-trial.webp',
  'assets/active-spraying-trial.jpg',
  'assets/field-trial-setup.webp',
  'assets/field-trial-setup.jpg',
  'assets/rover.png',

  // SEO & structured data
  'og:image',
  'application/ld+json',

  // WhatsApp & Web3Forms inquiry form
  'wa.me/917006613634',
  'id="kashbot-inquiry-form"',
  'https://api.web3forms.com/submit',
  'name="access_key"',
  'name="botcheck"',
  'name="from_name"'
];

const missing = requiredStrings.filter((str) => !html.includes(str));

// Ensure 0 duplicate HTML id="..." attributes in consolidated SPA DOM
const idCounts = new Map();
const idRegex = /\bid="([^"]+)"/g;
let match;
while ((match = idRegex.exec(html)) !== null) {
  const id = match[1];
  idCounts.set(id, (idCounts.get(id) || 0) + 1);
}
const duplicateIds = [...idCounts.entries()]
  .filter(([, count]) => count > 1)
  .map(([id, count]) => `${id} (${count}x)`);

// Ensure removed multi-page HTML files no longer exist
const oldPages = ['systems.html', 'laser-mower.html', 'about.html'].filter((file) =>
  fs.existsSync(path.join(__dirname, '..', file))
);

if (missing.length > 0 || duplicateIds.length > 0 || oldPages.length > 0) {
  if (missing.length > 0) {
    console.error('Missing required HTML elements/content:', missing);
  }
  if (duplicateIds.length > 0) {
    console.error('Duplicate IDs found in index.html:', duplicateIds);
  }
  if (oldPages.length > 0) {
    console.error('Stale MPA HTML files still present:', oldPages);
  }
  process.exit(1);
}

console.log(`index.html verified cleanly (${idCounts.size} unique IDs, 0 duplicates).`);
