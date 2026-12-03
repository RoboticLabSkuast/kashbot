// tests/verify_css.js
const fs = require('fs');
const path = require('path');

const cssPath = path.join(__dirname, '..', 'css', 'style.css');
if (!fs.existsSync(cssPath)) {
  console.error("FAIL: css/style.css does not exist");
  process.exit(1);
}

const css = fs.readFileSync(cssPath, 'utf8');
const requiredTokens = [
  '--void:',
  '--ground:',
  '--paper:',
  '--ink:',
  '--ink-soft:',
  '--herb:',
  '--tomato:',
  '--font-display:',
  '--font-sans:',
  '--line:'
];

const requiredClasses = [
  '.site-header',
  '.brand',
  '.tab',
  '.chip',
  '.item',
  '.item__leader',
  '.item__desc',
  '.diet__tag',
  '.trial-card',
  '.rover-hero-img',
  '.floating-whatsapp-btn',
  '.blueprint-stage',
  '.hotspot-btn',
  '.schematic-section',
  '.viewfinder-scanline',
  '.vision-btn',
  '.telemetry-ticker',
  '.contour-line',
  '.target-cursor',
  '.impact-gauge',
  '.boot-screen',
  '.incubation-section',
  '.incubation-card',
  '.trial-lightbox',
  '.trial-inspect-btn',
  '.is-docked',
  '.mower-section',
  '.mower-svg',
  'view-transition-name: spa-stage',
  '.spa-view',
  'content-visibility: hidden',
  '.page-hero',
  '.platform-portals',
  '@property --rim-angle',
  'active-view-transition-type',
  '.spa-stage.is-sliding',
  '.nav-slider',
  '.mower-sim-canvas',
  '.drift-sim-canvas',
  '.workspace-dock',
  '.workspace-tab',
  '.workspace-tab-slider',
  '.vector-gallery-grid',
  '.lifecycle-visualizer',
  '.viewfinder-oscilloscope'
];

let failed = false;
requiredTokens.forEach(token => {
  if (!css.includes(token)) {
    console.error(`FAIL: Missing Alpine design token: ${token}`);
    failed = true;
  }
});

requiredClasses.forEach(cls => {
  if (!css.includes(cls)) {
    console.error(`FAIL: Missing Alpine CSS class: ${cls}`);
    failed = true;
  }
});

if (failed) {
  process.exit(1);
} else {
  console.log("PASS: css/style.css has all required Alpine Field-Engineering design tokens and components.");
}
