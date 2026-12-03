/**
 * KASHBOT AGRI SYSTEMS — ALPINE FIELD-ENGINEERING APPLICATION LOGIC
 * Single-Page Multi-Tab Architecture with Kinetic Telemetry & Graphics
 * Zero-dependency ES6 interactivity: Multi-Tab View Transitions, Hero LiDAR/Row Canvas,
 * AIROS Blueprint FX & Auto-Tour, Vector Gallery, Mower Physics Simulator,
 * Dual-Lane Drift Canvas, Lifecycle Stage Visualizer & Web3Forms AJAX
 */

const AIROS_SUBSYSTEMS = {
  masts: {
    code: 'SUB-01 // SPRAY ASSEMBLY',
    title: 'Vertical Air-Assist Spray Masts',
    badge: '85% Drift Cut',
    coords: [38, 16],
    desc: 'Twin vertical aluminum spray masts fitted with individually modulated nozzles that match droplet velocity to trellised apple canopy height under anti-hail nets.',
    specs: [
      ['Droplet VMD', '180 – 240 μm'],
      ['Zone Control', 'Independent multi-tier shutoff'],
      ['Coverage', '3.2m vertical canopy reach']
    ],
    miniSvg: `
      <svg viewBox="0 0 260 66" class="mini-schematic-svg">
        <rect x="8" y="14" width="12" height="42" rx="3" class="mini-svg-frame" />
        <path d="M22,22 L72,12 L72,32 Z" class="mini-svg-cone" />
        <path d="M22,44 L72,34 L72,54 Z" class="mini-svg-cone" />
        <circle cx="96" cy="33" r="18" class="mini-svg-canopy" />
        <text x="128" y="29" class="mini-svg-label">DUAL-TIER AIR ASSIST</text>
        <text x="128" y="44" class="mini-svg-sub">180-240 um VMD · ZERO GAP DRIFT</text>
      </svg>`
  },
  sensors: {
    code: 'SUB-02 // PERCEPTION SUITE',
    title: 'RTK-GNSS & Canopy Sensor Array',
    badge: '±1.5 cm RTK',
    coords: [25, 55],
    desc: 'Mast-mounted dual-antenna RTK GNSS receiver paired with ultrasonic and depth vision sensors to profile tree foliage gaps and follow narrow rows autonomously.',
    specs: [
      ['Localization', 'Dual-Antenna RTK-GNSS'],
      ['Canopy Scan', 'Triple ultrasonic + depth vision'],
      ['Obstacle Guard', '360° LiDAR safety envelope']
    ],
    miniSvg: `
      <svg viewBox="0 0 260 66" class="mini-schematic-svg">
        <circle cx="48" cy="33" r="6" fill="#4ADE80" />
        <circle cx="48" cy="33" r="14" fill="none" stroke="#4ADE80" stroke-width="1.2" stroke-dasharray="3 2" />
        <circle cx="48" cy="33" r="24" fill="none" stroke="rgba(74,222,128,0.4)" stroke-width="1.1" />
        <path d="M62,33 L106,18 L106,48 Z" class="mini-svg-cone" />
        <text x="124" y="29" class="mini-svg-label">DUAL-ANTENNA RTK + SONAR</text>
        <text x="124" y="44" class="mini-svg-sub">±1.5 CM LOCK · 360° LIDAR ENVELOPE</text>
      </svg>`
  },
  manifold: {
    code: 'SUB-03 // FLUID MANIFOLD',
    title: 'PWM Micro-Solenoid Fluid Manifold',
    badge: '50 Hz PWM',
    coords: [55, 59],
    desc: 'Stainless steel pressurized reservoir and 50 Hz pulse-width modulated valve manifold regulating application volume proportionally to rover ground speed.',
    specs: [
      ['Actuation', '< 15 ms solenoid response'],
      ['Operating Bar', 'Adjustable 2.0 – 6.5 Bar'],
      ['Tank Material', 'SS-304 corrosion-resistant bay']
    ],
    miniSvg: `
      <svg viewBox="0 0 260 66" class="mini-schematic-svg">
        <rect x="14" y="20" width="88" height="26" rx="5" class="mini-svg-frame" />
        <rect x="24" y="26" width="14" height="14" rx="2" fill="#4ADE80" opacity="0.8" />
        <rect x="48" y="26" width="14" height="14" rx="2" fill="#FF6B4A" opacity="0.85" />
        <rect x="72" y="26" width="14" height="14" rx="2" fill="#4ADE80" opacity="0.8" />
        <line x1="10" y1="33" x2="108" y2="33" stroke="#9EF5C0" stroke-width="1.5" stroke-dasharray="4 3" />
        <text x="124" y="29" class="mini-svg-label">50 HZ PWM VALVES</text>
        <text x="124" y="44" class="mini-svg-sub">2.0 - 6.5 BAR · &lt;15 MS RESPONSE</text>
      </svg>`
  },
  compute: {
    code: 'SUB-04 // CONTROL CORE',
    title: 'IP67 CAN / ROS2 Compute Bay',
    badge: 'PREEMPT_RT',
    coords: [33, 73],
    desc: 'Ruggedized industrial compute enclosure bridging real-time CAN 2.0B actuator nodes, ROS2 navigation stacks, and telemetry diagnostics.',
    specs: [
      ['Ingress Rating', 'IP67 dust & moisture sealed'],
      ['Bus Network', 'Triple CAN 2.0B + Ethernet'],
      ['Thermal Envelope', '-20°C to +60°C field duty']
    ],
    miniSvg: `
      <svg viewBox="0 0 260 66" class="mini-schematic-svg">
        <rect x="28" y="16" width="58" height="34" rx="5" class="mini-svg-frame" />
        <circle cx="57" cy="33" r="8" fill="rgba(217,78,40,0.35)" stroke="#FF6B4A" stroke-width="1.4" />
        <path d="M12,24 L28,24 M12,42 L28,42 M86,24 L106,24 M86,42 L106,42" stroke="#4ADE80" stroke-width="1.6" stroke-dasharray="4 2" />
        <text x="124" y="29" class="mini-svg-label">ROS2 / TRIPLE CAN 2.0B</text>
        <text x="124" y="44" class="mini-svg-sub">IP67 SEALED · -20°C TO +60°C</text>
      </svg>`
  },
  drivetrain: {
    code: 'SUB-05 // MOBILITY PLATFORM',
    title: '4WD Electric Hub-Motor Drivetrain',
    badge: '8 Hr Duty',
    coords: [48, 88],
    desc: 'High-torque independent 4WD agricultural tire drivetrain engineered for damp valley orchard soils, steep gradients, and low soil compaction.',
    specs: [
      ['Drive Train', '4WD independent electric hubs'],
      ['Payload Hitch', 'Up to 180 kg modular bay'],
      ['Endurance', '8 Hours continuous field run']
    ],
    miniSvg: `
      <svg viewBox="0 0 260 66" class="mini-schematic-svg">
        <circle cx="34" cy="36" r="14" fill="none" stroke="#4ADE80" stroke-width="2" />
        <circle cx="88" cy="36" r="14" fill="none" stroke="#4ADE80" stroke-width="2" />
        <line x1="34" y1="36" x2="88" y2="36" stroke="#FF6B4A" stroke-width="2" stroke-dasharray="4 3" />
        <circle cx="34" cy="36" r="4" fill="#FF6B4A" />
        <circle cx="88" cy="36" r="4" fill="#FF6B4A" />
        <text x="124" y="29" class="mini-svg-label">4WD ELECTRIC HUBS</text>
        <text x="124" y="44" class="mini-svg-sub">180 KG HITCH · 8 HR FIELD DUTY</text>
      </svg>`
  }
};

const MOWER_MODES = {
  dual: {
    code: 'MODE-01 // SYNCHRONIZED PASS',
    badge: 'CUT + BURN ACTIVE',
    title: 'Simultaneous Grass Mowing & Laser Weed Burn',
    desc: 'In a single autonomous traverse, the front electric rotary deck trims overgrown grass while the rear AI-guided laser optical unit targets and thermally burns invasive weed meristems beneath the enclosed chassis skirt.',
    specs: [
      ['Cutting Deck', 'Brushless rotary (35–90 mm)'],
      ['Thermal Laser', 'Galvo-steered meristem burn'],
      ['Detection Loop', '< 20 ms edge weed vision'],
      ['Herbicide Load', '0.0 kg · zero soil residue']
    ]
  },
  mow: {
    code: 'MODE-02 // MECHANICAL CUT DECK',
    badge: 'ROTARY MOW ACTIVE',
    title: 'Front Electric Rotary Grass Cutting',
    desc: 'High-torque brushless rotary blade assembly trims tall orchard inter-row grass and uneven lawn growth evenly, clearing canopy overgrowth ahead of the vision sensor.',
    specs: [
      ['Cut Height', 'Adjustable 35 – 90 mm deck'],
      ['Drive Motor', 'Direct brushless electric hub'],
      ['Turf Action', 'Mulching airflow containment'],
      ['Terrain', 'Orchard inter-rows & turf']
    ]
  },
  burn: {
    code: 'MODE-03 // PRECISION PHOTONICS',
    badge: 'LASER WEED BURN',
    title: 'Targeted Optical Thermal Weed Burning',
    desc: 'RGB-NIR camera identifies weeds among healthy grass in milliseconds while dual-axis galvo mirrors steer focused laser pulses onto weed growth points inside the shielded optical bay.',
    specs: [
      ['Spot Precision', '±0.8 mm galvo mirror lock'],
      ['Crop Safety', 'Edge AI spares healthy turf'],
      ['Enclosure', 'Full underside light skirt'],
      ['Chemical Use', '100% Herbicide-free burn']
    ]
  }
};

const LIFECYCLE_STAGES = [
  {
    code: 'STAGE 01 // FIELD DISCOVERY',
    title: 'Problem Identification',
    meta: 'Direct grower interviews, canopy architecture audits & input wastage baseline measurements across Kashmir orchards.'
  },
  {
    code: 'STAGE 02 // CAD & KINEMATICS',
    title: 'Concept Engineering',
    meta: '3D chassis kinematics, track-width geometry for trellised rows, and structural finite element analysis.'
  },
  {
    code: 'STAGE 03 // MECHATRONICS BUS',
    title: 'Hardware Integration',
    meta: 'Integrating dual RTK-GNSS antennas, ultrasonic arrays, 50Hz PWM manifolds & ROS2/CAN compute nodes.'
  },
  {
    code: 'STAGE 04 // SKUAST-K TRIAL PLOTS',
    title: 'Prototype Validation',
    meta: 'Controlled orchard trials in Srinagar measuring spray drift reduction, traction stability & laser burn efficacy.'
  },
  {
    code: 'STAGE 05 // FIELD READINESS',
    title: 'Refinement & Deployment',
    meta: 'Iterative enclosure sealing, firmware tuning & reliability verification ahead of grower deployment.'
  }
];

let isMotionPaused = false;
let cursorAnimationControl = null;
const animationControllers = [];

function isElementInActiveView(el) {
  if (!el || typeof el.closest !== 'function') return true;
  const view = el.closest('.spa-view');
  return !view || !view.classList.contains('inactive');
}

function registerAnimationController(ctrl) {
  if (ctrl && typeof ctrl.start === 'function' && typeof ctrl.stop === 'function') {
    animationControllers.push(ctrl);
  }
}

function syncViewCanvases() {
  animationControllers.forEach(ctrl => {
    const active = !ctrl.viewEl || !ctrl.viewEl.classList.contains('inactive');
    if (active) {
      if (typeof ctrl.resize === 'function') ctrl.resize();
      if (!isMotionPaused) ctrl.start();
    } else {
      ctrl.stop();
    }
  });
}

function prefersReducedMotion() {
  return typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function runWithViewTransition(updateFn) {
  if (
    typeof document !== 'undefined' &&
    typeof document.startViewTransition === 'function' &&
    !isMotionPaused &&
    !prefersReducedMotion()
  ) {
    return document.startViewTransition(updateFn);
  }
  updateFn();
  return null;
}

/**
 * Calculates environmental and operational savings based on farm acreage
 * @param {number} acres - Total farm or orchard acreage
 * @returns {object} Calculated metrics
 */
function calculateImpact(acres) {
  const numericAcres = Number(acres) || 1;
  const chemicalSavedLiters = Math.round(numericAcres * 255);
  const fuelSavedHours = Math.round(numericAcres * 8);
  const reductionPercent = 85;

  return {
    chemicalSavedLiters,
    fuelSavedHours,
    reductionPercent
  };
}

function formatNumber(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Global Motion Pause/Play Toggle (WCAG 2.2.2)
 */
function initMotionToggle() {
  const buttons = document.querySelectorAll('#motion-toggle-btn, [data-motion-toggle]');
  if (!buttons.length) return;

  function syncButtons() {
    buttons.forEach(btn => {
      btn.textContent = isMotionPaused ? 'Play Motion' : 'Pause Motion';
      btn.setAttribute(
        'aria-label',
        isMotionPaused ? 'Play ambient motion graphics' : 'Pause ambient motion graphics'
      );
    });
  }

  if (prefersReducedMotion()) {
    isMotionPaused = true;
    syncButtons();
  }

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      isMotionPaused = !isMotionPaused;
      if (typeof document !== 'undefined' && document.body) {
        document.body.classList.toggle('motion-paused', isMotionPaused);
      }
      syncButtons();
      if (cursorAnimationControl) {
        if (isMotionPaused) cursorAnimationControl.stop();
        else cursorAnimationControl.start();
      }
      animationControllers.forEach(ctrl => {
        if (isMotionPaused || (ctrl.viewEl && ctrl.viewEl.classList.contains('inactive'))) {
          ctrl.stop();
        } else {
          ctrl.start();
        }
      });
    });
  });
}

/**
 * AIROS First-Visit Boot Sequence Intro (Snappy & Immediately Skippable)
 */
function initBootSequence() {
  if (typeof document === 'undefined' || !document.documentElement) return;
  const root = document.documentElement;
  if (!root.classList || !root.classList.contains('is-booting')) return;

  const screen = document.getElementById('boot-screen');
  const logEl = document.getElementById('boot-log');
  if (!screen) {
    root.classList.remove('is-booting', 'boot-exit');
    return;
  }

  screen.removeAttribute('hidden');

  const lines = [
    '> AIROS MK-II // FIRMWARE 5.2',
    '> RTK-GNSS ........ LOCK 14 SAT',
    '> CANOPY SONAR .... ONLINE',
    '> GALVO OPTICS .... CALIBRATED'
  ];

  const timers = [];
  let exited = false;

  function finishExit() {
    if (exited) return;
    exited = true;
    timers.forEach(t => clearTimeout(t));
    if (typeof window !== 'undefined') {
      window.removeEventListener('keydown', finishExit);
      window.removeEventListener('pointerdown', finishExit);
      window.removeEventListener('wheel', finishExit);
    }
    root.classList.add('boot-exit');
    setTimeout(() => {
      root.classList.remove('is-booting', 'boot-exit');
      screen.setAttribute('hidden', '');
      try {
        if (typeof sessionStorage !== 'undefined') {
          sessionStorage.setItem('kb-booted', '1');
        }
      } catch (_) {}
    }, 450);
  }

  lines.forEach((line, idx) => {
    timers.push(setTimeout(() => {
      if (logEl && !exited) {
        logEl.textContent += (idx > 0 ? '\n' : '') + line;
      }
    }, idx * 155));
  });

  timers.push(setTimeout(finishExit, 820));

  if (typeof window !== 'undefined') {
    window.addEventListener('keydown', finishExit, { once: true });
    window.addEventListener('pointerdown', finishExit, { once: true });
    window.addEventListener('wheel', finishExit, { once: true, passive: true });
  }
}

/**
 * Hero LiDAR Point-Cloud, Topographic Contours & Autonomous Row Rover Canvas
 */
function initHeroLidarCanvas() {
  const canvas = document.getElementById('hero-lidar-canvas');
  if (!canvas || typeof canvas.getContext !== 'function' || typeof window === 'undefined') return;
  if (typeof requestAnimationFrame !== 'function') return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let rafId = null;
  let isVisible = true;
  let angle = 0;
  let roverProgress = 0;
  let pointerX = 0.72;
  let pointerY = 0.45;

  const points = Array.from({ length: 48 }, (_, i) => ({
    xNorm: ((i * 37) % 100) / 100,
    yNorm: ((i * 53 + 11) % 100) / 100,
    radius: 1.4 + (i % 3) * 0.75,
    isTarget: i % 8 === 0
  }));

  function resize() {
    const rect = canvas.getBoundingClientRect ? canvas.getBoundingClientRect() : { width: 1200, height: 650 };
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(rect.width || 800, 320);
    height = Math.max(rect.height || 560, 320);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function isDark() {
    return document.documentElement && document.documentElement.getAttribute('data-theme') === 'dark';
  }

  function drawFrame() {
    ctx.clearRect(0, 0, width, height);

    const dark = isDark();
    const sigRGB = dark ? '74, 222, 128' : '31, 107, 72';
    const originX = width * pointerX;
    const originY = height * pointerY;
    const maxRadius = Math.hypot(width, height) * 0.52;

    // Alpine Topographic Elevation Contours
    ctx.lineWidth = 1.1;
    for (let ring = 0; ring < 5; ring++) {
      const yBase = height * (0.22 + ring * 0.15);
      ctx.beginPath();
      for (let x = 0; x <= width; x += 26) {
        const wave = Math.sin(x * 0.0055 + angle * 0.8 + ring * 1.1) * 14 +
          Math.cos(x * 0.011 - angle * 0.4) * 7;
        if (x === 0) ctx.moveTo(x, yBase + wave);
        else ctx.lineTo(x, yBase + wave);
      }
      ctx.strokeStyle = `rgba(${sigRGB}, ${(dark ? 0.06 : 0.075) + ring * 0.015})`;
      ctx.stroke();
    }

    // Autonomous Orchard Row Track & Patrolling Rover Dot
    const trackY = height * 0.84;
    ctx.beginPath();
    ctx.setLineDash([6, 6]);
    ctx.moveTo(width * 0.08, trackY);
    ctx.lineTo(width * 0.92, trackY);
    ctx.strokeStyle = `rgba(${sigRGB}, ${dark ? 0.18 : 0.22})`;
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.setLineDash([]);

    const rx = width * (0.08 + roverProgress * 0.84);
    ctx.beginPath();
    ctx.arc(rx, trackY, 10 + Math.sin(angle * 4) * 3, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(${sigRGB}, 0.28)`;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(rx, trackY, 3.8, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${sigRGB}, 0.85)`;
    ctx.fill();

    // LiDAR Sweep Cone
    const sweepWidth = 0.44;
    const grad = ctx.createRadialGradient(originX, originY, 0, originX, originY, maxRadius);
    grad.addColorStop(0, `rgba(${sigRGB}, ${dark ? 0.14 : 0.12})`);
    grad.addColorStop(0.55, `rgba(${sigRGB}, ${dark ? 0.06 : 0.05})`);
    grad.addColorStop(1, `rgba(${sigRGB}, 0)`);

    ctx.beginPath();
    ctx.moveTo(originX, originY);
    ctx.arc(originX, originY, maxRadius, angle - sweepWidth, angle);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    // Leading Scanline
    ctx.beginPath();
    ctx.moveTo(originX, originY);
    ctx.lineTo(originX + Math.cos(angle) * maxRadius, originY + Math.sin(angle) * maxRadius);
    ctx.strokeStyle = `rgba(${sigRGB}, ${dark ? 0.26 : 0.24})`;
    ctx.stroke();

    // Orchard Point Cloud Blips
    points.forEach(pt => {
      const px = pt.xNorm * width;
      const py = pt.yNorm * height;
      const ptAngle = Math.atan2(py - originY, px - originX);
      let diff = (angle - ptAngle) % (Math.PI * 2);
      if (diff < 0) diff += Math.PI * 2;
      const lit = diff < 0.85 ? 1 - diff / 0.85 : 0.14;

      ctx.beginPath();
      ctx.arc(px, py, pt.radius, 0, Math.PI * 2);
      ctx.fillStyle = pt.isTarget
        ? `rgba(217, 78, 40, ${0.22 + lit * 0.62})`
        : `rgba(${sigRGB}, ${0.14 + lit * 0.55})`;
      ctx.fill();
    });
  }

  function tick() {
    if (isMotionPaused || !isVisible || (typeof document !== 'undefined' && document.hidden)) {
      rafId = null;
      return;
    }
    angle = (angle + 0.009) % (Math.PI * 2);
    roverProgress = (roverProgress + 0.0014) % 1;
    drawFrame();
    rafId = requestAnimationFrame(tick);
  }

  function start() {
    if (!rafId && !isMotionPaused && isVisible) {
      rafId = requestAnimationFrame(tick);
    }
  }

  function stop() {
    if (rafId && typeof cancelAnimationFrame === 'function') {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  registerAnimationController({
    start: () => {
      isVisible = true;
      start();
    },
    stop,
    resize: () => {
      resize();
      drawFrame();
    },
    viewEl: null
  });

  resize();
  drawFrame();

  window.addEventListener('resize', () => {
    resize();
    drawFrame();
  }, { passive: true });

  const heroSection = document.getElementById('hero');
  if (heroSection) {
    heroSection.addEventListener('pointermove', (e) => {
      if (isMotionPaused) return;
      const r = heroSection.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        pointerX = 0.55 + ((e.clientX - r.left) / r.width - 0.5) * 0.25;
        pointerY = 0.42 + ((e.clientY - r.top) / r.height - 0.5) * 0.2;
      }
    }, { passive: true });

    if (typeof IntersectionObserver === 'function') {
      const obs = new IntersectionObserver((entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && !isMotionPaused) start();
        else stop();
      }, { threshold: 0.05 });
      obs.observe(heroSection);
    }
  }

  if (typeof document !== 'undefined') {
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stop();
      else if (isVisible && !isMotionPaused) start();
    });
  }

  if (!isMotionPaused) {
    start();
  }
}

/**
 * Hero Stat Count-Up & Live RTK Telemetry Readout
 */
function initHeroTelemetry() {
  const satReadout = document.getElementById('live-sat-readout');
  if (satReadout && typeof setInterval === 'function') {
    const satStates = ['RTK LOCK: 14 SAT', 'RTK LOCK: 15 SAT', 'RTK LOCK: 16 SAT', 'RTK LOCK: 15 SAT'];
    let idx = 0;
    setInterval(() => {
      if (isMotionPaused) return;
      idx = (idx + 1) % satStates.length;
      satReadout.textContent = satStates[idx];
    }, 3200);
  }

  if (isMotionPaused || prefersReducedMotion() || typeof requestAnimationFrame !== 'function') return;

  const counters = document.querySelectorAll('[data-count-to]');
  counters.forEach(el => {
    const target = parseFloat(el.getAttribute('data-count-to'));
    const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
    const pad = parseInt(el.getAttribute('data-pad') || '0', 10);
    if (Number.isNaN(target)) return;

    const runCount = () => {
      const duration = 380;
      const startTime = performance.now();

      function frame(now) {
        const p = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = target * (0.4 + 0.6 * eased);
        let text = decimals > 0 ? val.toFixed(decimals) : Math.round(val).toString();
        if (pad > 0) text = text.padStart(pad, '0');
        el.textContent = text;
        if (p < 1) requestAnimationFrame(frame);
      }

      requestAnimationFrame(frame);
    };

    const bootOffset = document.documentElement && document.documentElement.classList.contains('is-booting') ? 760 : 0;
    if (bootOffset > 0) setTimeout(runCount, bootOffset);
    else runCount();
  });
}

/**
 * Initialize Interactive AIROS Hardware Blueprint Hotspots, FX Overlays & Auto-Cycle
 */
function initAirosBlueprint() {
  const hotspotBtns = document.querySelectorAll('[data-hotspot]');
  const stageEl = document.querySelector('.blueprint-stage');
  const miniPreview = document.getElementById('hotspot-svg-preview');
  const codeEl = document.getElementById('hotspot-code');
  const titleEl = document.getElementById('hotspot-title');
  const badgeEl = document.getElementById('hotspot-badge');
  const descEl = document.getElementById('hotspot-desc');
  const specsEl = document.getElementById('hotspot-specs');
  const leaderLine = document.getElementById('blueprint-leader-line');
  const reticle = document.getElementById('blueprint-reticle');
  const readoutBox = document.querySelector('.blueprint-readout');
  const autoBtn = document.getElementById('blueprint-auto-btn');

  if (!hotspotBtns.length || !titleEl) return;

  const keys = Object.keys(AIROS_SUBSYSTEMS);
  let activeKey = 'masts';
  let autoTimer = null;

  function selectSubsystem(key) {
    const data = AIROS_SUBSYSTEMS[key];
    if (!data) return;
    activeKey = key;

    if (stageEl) {
      stageEl.setAttribute('data-active-sub', key);
    }

    hotspotBtns.forEach(btn => {
      const isMatch = btn.getAttribute('data-hotspot') === key;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
    });

    if (leaderLine && data.coords) {
      leaderLine.setAttribute('x1', String(data.coords[0]));
      leaderLine.setAttribute('y1', String(data.coords[1]));
      leaderLine.setAttribute('x2', '98');
      leaderLine.setAttribute('y2', String(data.coords[1]));
    }

    if (reticle && data.coords) {
      reticle.setAttribute('cx', String(data.coords[0]));
      reticle.setAttribute('cy', String(data.coords[1]));
    }

    if (miniPreview && data.miniSvg) {
      miniPreview.innerHTML = data.miniSvg;
    }

    if (readoutBox && !isMotionPaused) {
      readoutBox.classList.remove('is-switching');
      void readoutBox.offsetWidth;
      readoutBox.classList.add('is-switching');
    }

    if (codeEl) codeEl.textContent = data.code;
    if (titleEl) titleEl.textContent = data.title;
    if (badgeEl) badgeEl.textContent = data.badge;
    if (descEl) descEl.textContent = data.desc;

    if (specsEl && typeof document !== 'undefined') {
      specsEl.innerHTML = data.specs
        .map(([label, val]) => `<div class="spec-item"><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(val)}</dd></div>`)
        .join('');
    }
  }

  function stopAutoTour() {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
    if (autoBtn) autoBtn.setAttribute('aria-pressed', 'false');
  }

  hotspotBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      stopAutoTour();
      const key = btn.getAttribute('data-hotspot');
      selectSubsystem(key);
    });
  });

  if (autoBtn && typeof setInterval === 'function') {
    autoBtn.addEventListener('click', () => {
      if (autoTimer) {
        stopAutoTour();
        return;
      }
      autoBtn.setAttribute('aria-pressed', 'true');
      autoTimer = setInterval(() => {
        if (isMotionPaused || !isElementInActiveView(autoBtn)) return;
        const nextIdx = (keys.indexOf(activeKey) + 1) % keys.length;
        selectSubsystem(keys[nextIdx]);
      }, 2800);
    });
  }
}

/**
 * Vector Graphics Gallery Quick-Jump to Systems Category Tabs
 */
function initVectorGallery() {
  const cards = document.querySelectorAll('.vector-card[data-jump-tab]');
  if (!cards.length) return;

  cards.forEach(card => {
    card.addEventListener('click', () => {
      const cat = card.getAttribute('data-jump-tab');
      const targetTab = document.querySelector(`.tabs .tab[data-tab="${cat}"]`);
      if (targetTab && typeof targetTab.click === 'function') {
        targetTab.click();
      }
      const catalogEl = document.getElementById('technologies');
      if (catalogEl && typeof catalogEl.scrollIntoView === 'function') {
        catalogEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

/**
 * Initialize Category Tabs (with View Transitions)
 */
function initSorrelTabs() {
  const tabsNav = document.querySelector('[data-tabs]');
  if (!tabsNav) return;

  const tabs = tabsNav.querySelectorAll('.tab');
  const panels = document.querySelectorAll('.panel[data-panel]');

  tabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
      e.preventDefault();
      const targetCategory = tab.getAttribute('data-tab');

      runWithViewTransition(() => {
        tabs.forEach(t => {
          const active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', active ? 'true' : 'false');
        });

        panels.forEach(panel => {
          const panelCat = panel.getAttribute('data-panel');
          if (targetCategory === 'all' || panelCat === targetCategory) {
            panel.classList.add('is-active');
          } else {
            panel.classList.remove('is-active');
          }
        });

        applyActiveFilters();
      });

      if (typeof tab.scrollIntoView === 'function') {
        try {
          tab.scrollIntoView({ block: 'nearest', inline: 'nearest', container: 'nearest' });
        } catch (_) {
          tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        }
      }
    });
  });
}

/**
 * Filter items in active panels based on selected filter chips
 */
function applyActiveFilters() {
  const activeChips = Array.from(document.querySelectorAll('.chip[aria-pressed="true"]'))
    .map(chip => (chip.getAttribute('data-diet') || '').toLowerCase())
    .filter(Boolean);

  const activePanels = document.querySelectorAll('.panel.is-active');
  const totalItems = document.querySelectorAll('.panel [data-item]').length;
  let totalVisible = 0;

  activePanels.forEach(panel => {
    const items = panel.querySelectorAll('[data-item]');
    let visibleCount = 0;

    items.forEach(item => {
      const itemTags = (item.getAttribute('data-diet') || '').toLowerCase().split(/\s+/);
      const matchesAll = activeChips.every(chip => itemTags.includes(chip));

      if (matchesAll) {
        item.classList.remove('is-hidden');
        visibleCount++;
        totalVisible++;
      } else {
        item.classList.add('is-hidden');
      }
    });

    const emptyMsg = panel.querySelector('[data-empty]');
    if (emptyMsg) {
      if (visibleCount === 0 && items.length > 0) {
        emptyMsg.removeAttribute('hidden');
      } else {
        emptyMsg.setAttribute('hidden', '');
      }
    }
  });

  const countEl = document.getElementById('catalog-count');
  if (countEl && totalItems > 0) {
    countEl.textContent = `${totalVisible} / ${totalItems} SYSTEMS`;
  }
}

function initSorrelFilters() {
  const chips = document.querySelectorAll('.chip[data-diet]');
  if (!chips.length) return;

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      runWithViewTransition(() => {
        const isPressed = chip.getAttribute('aria-pressed') === 'true';
        chip.setAttribute('aria-pressed', isPressed ? 'false' : 'true');
        applyActiveFilters();
      });
    });
  });
}

function initItemToggles() {
  const toggles = document.querySelectorAll('[data-toggle]');
  if (!toggles.length) return;

  toggles.forEach(toggle => {
    toggle.addEventListener('click', () => {
      const itemCard = toggle.closest('.item');
      if (itemCard) {
        const expanded = itemCard.classList.toggle('is-expanded');
        toggle.setAttribute('aria-expanded', expanded ? 'true' : 'false');
      }
    });
  });
}

/**
 * Initialize 5-Stage Engineering Lifecycle Nodes, Visualizer & Auto-Walk
 */
function initLifecycle() {
  const stepNodes = document.querySelectorAll('.step-node');
  const railFill = document.getElementById('pipeline-rail-fill');
  const visCode = document.getElementById('lifecycle-vis-code');
  const visTitle = document.getElementById('lifecycle-vis-title');
  const visMeta = document.getElementById('lifecycle-vis-meta');
  const orbitRing = document.getElementById('lc-active-orbit');
  const svgNodes = document.querySelectorAll('.lc-node');
  const autoBtn = document.getElementById('lifecycle-auto-btn');

  if (!stepNodes.length) return;

  let currentIdx = 0;
  let autoTimer = null;

  function activateNode(targetNode) {
    let activeIdx = 0;
    stepNodes.forEach((n, idx) => {
      const isActive = n === targetNode;
      n.classList.toggle('active', isActive);
      n.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      if (isActive) activeIdx = idx;
    });
    currentIdx = activeIdx;

    if (railFill && railFill.style) {
      const progress = ((activeIdx + 1) / stepNodes.length).toFixed(2);
      railFill.style.setProperty('--pipeline-progress', progress);
    }

    const stageInfo = LIFECYCLE_STAGES[activeIdx];
    if (stageInfo) {
      if (visCode) visCode.textContent = stageInfo.code;
      if (visTitle) visTitle.textContent = stageInfo.title;
      if (visMeta) visMeta.textContent = stageInfo.meta;
    }

    if (orbitRing && orbitRing.style) {
      orbitRing.style.transform = `translateX(${activeIdx * 54}px)`;
    }

    svgNodes.forEach((sn, idx) => {
      sn.classList.toggle('is-on', idx <= activeIdx);
    });
  }

  function stopAuto() {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
    if (autoBtn) autoBtn.setAttribute('aria-pressed', 'false');
  }

  stepNodes.forEach(node => {
    node.addEventListener('click', () => {
      stopAuto();
      activateNode(node);
    });
    node.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        stopAuto();
        activateNode(node);
      }
    });
  });

  if (autoBtn && typeof setInterval === 'function') {
    autoBtn.addEventListener('click', () => {
      if (autoTimer) {
        stopAuto();
        return;
      }
      autoBtn.setAttribute('aria-pressed', 'true');
      autoTimer = setInterval(() => {
        if (isMotionPaused || !isElementInActiveView(autoBtn)) return;
        const nextIdx = (currentIdx + 1) % stepNodes.length;
        activateNode(stepNodes[nextIdx]);
      }, 2400);
    });
  }
}

/**
 * Initialize Precision Impact Slider & Animated Presets
 */
function initImpactSlider() {
  const slider = document.getElementById('acreage-slider');
  const acreageDisplay = document.getElementById('acreage-display');
  const chemDisplay = document.getElementById('chemical-saved-val');
  const fuelDisplay = document.getElementById('fuel-saved-val');
  const convDisplay = document.getElementById('conventional-liters-val');
  const kashDisplay = document.getElementById('kashbot-liters-val');
  const presetBtns = document.querySelectorAll('.preset-btn[data-acres]');

  if (!slider || !acreageDisplay || !chemDisplay || !fuelDisplay) return;

  let tweenRaf = null;

  function renderMetrics(acres) {
    acreageDisplay.textContent = acres;

    const impact = calculateImpact(acres);
    chemDisplay.textContent = `${formatNumber(impact.chemicalSavedLiters)} L`;
    fuelDisplay.textContent = `${formatNumber(impact.fuelSavedHours)} Hrs`;

    const conventionalLiters = Math.round(acres * 300);
    const kashbotLiters = Math.round(acres * 45);
    if (convDisplay) convDisplay.textContent = `${formatNumber(conventionalLiters)} L/season`;
    if (kashDisplay) kashDisplay.textContent = `${formatNumber(kashbotLiters)} L/season`;
  }

  function update(targetAcresOverride) {
    const acres = parseInt(targetAcresOverride ?? slider.value, 10) || 1;
    renderMetrics(acres);

    presetBtns.forEach(btn => {
      const presetAcres = parseInt(btn.getAttribute('data-acres'), 10);
      btn.classList.toggle('is-active', presetAcres === acres);
    });
  }

  function pulseMetrics() {
    [chemDisplay, fuelDisplay].forEach(el => {
      if (!el || !el.classList || isMotionPaused) return;
      el.classList.remove('is-pulsing');
      void el.offsetWidth;
      el.classList.add('is-pulsing');
    });
  }

  presetBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetAcres = parseInt(btn.getAttribute('data-acres') || '15', 10);
      const startAcres = parseInt(slider.value, 10) || 15;
      slider.value = String(targetAcres);

      if (isMotionPaused || prefersReducedMotion() || typeof requestAnimationFrame !== 'function' || startAcres === targetAcres) {
        update(targetAcres);
        pulseMetrics();
        return;
      }

      if (tweenRaf && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(tweenRaf);
      const t0 = performance.now();
      const dur = 360;

      function step(now) {
        const p = Math.min((now - t0) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        const current = Math.round(startAcres + (targetAcres - startAcres) * eased);
        renderMetrics(current);
        if (p < 1) {
          tweenRaf = requestAnimationFrame(step);
        } else {
          update(targetAcres);
          pulseMetrics();
        }
      }

      tweenRaf = requestAnimationFrame(step);
    });
  });

  slider.addEventListener('input', () => update());
  update();
}

/**
 * Dual-Mode Inquiry Form Switcher
 */
function initFormSwitcher() {
  const growerBtn = document.getElementById('mode-grower-btn');
  const partnerBtn = document.getElementById('mode-partner-btn');
  const labelOrg = document.getElementById('label-org');
  const inputOrg = document.getElementById('form-org');
  const labelMessage = document.getElementById('label-message');
  const textareaMessage = document.getElementById('form-message');
  const hiddenInquiryType = document.getElementById('form-inquiry-type');
  const hiddenSubject = document.getElementById('form-subject');

  if (!growerBtn || !partnerBtn) return;

  function setMode(mode) {
    if (mode === 'grower') {
      growerBtn.classList.add('is-on');
      growerBtn.setAttribute('aria-pressed', 'true');
      partnerBtn.classList.remove('is-on');
      partnerBtn.setAttribute('aria-pressed', 'false');
      if (labelOrg) labelOrg.textContent = 'Orchard / Farm Name';
      if (inputOrg) inputOrg.placeholder = 'e.g. Valley Apple Orchards';
      if (labelMessage) labelMessage.textContent = 'Acreage & Field Trial Requirements *';
      if (textareaMessage) textareaMessage.placeholder = 'Describe your orchard/farm size, crop types (e.g. apple, pear), or specific operational challenges...';
      if (hiddenInquiryType) hiddenInquiryType.value = 'Orchardist / Commercial Grower';
      if (hiddenSubject) hiddenSubject.value = 'New Orchard Field Trial Inquiry — Kashbot Agri Systems';
    } else {
      partnerBtn.classList.add('is-on');
      partnerBtn.setAttribute('aria-pressed', 'true');
      growerBtn.classList.remove('is-on');
      growerBtn.setAttribute('aria-pressed', 'false');
      if (labelOrg) labelOrg.textContent = 'Institution / Organization / Fund';
      if (inputOrg) inputOrg.placeholder = 'e.g. SKUAST-Kashmir / AgTech Ventures';
      if (labelMessage) labelMessage.textContent = 'Collaboration or Research Proposal *';
      if (textareaMessage) textareaMessage.placeholder = 'Describe your research objective, grant proposal, trial partnership, or commercial scope...';
      if (hiddenInquiryType) hiddenInquiryType.value = 'Research Institution / Partner';
      if (hiddenSubject) hiddenSubject.value = 'New Research & Partnership Inquiry — Kashbot Agri Systems';
    }
  }

  growerBtn.addEventListener('click', (e) => {
    e.preventDefault();
    setMode('grower');
  });

  partnerBtn.addEventListener('click', (e) => {
    e.preventDefault();
    setMode('partner');
  });
}

function generateWhatsAppInquiryUrl(params) {
  const { name, phone, email, category, org, message } = params;
  const lines = [
    '🌾 *New Inquiry for Kashbot Agri Systems*',
    '----------------------------------------',
    `• *Name:* ${name}`,
    `• *Phone / WhatsApp:* ${phone}`,
    email ? `• *Email:* ${email}` : null,
    `• *Category:* ${category}`,
    org ? `• *Orchard / Farm:* ${org}` : null,
    message ? `• *Requirements / Acreage:*\n${message}` : '• *Requirement:* Inquiring about autonomous field robotics & precision canopy spraying.'
  ].filter(Boolean);

  const fullText = lines.join('\n');
  return `https://wa.me/917006613634?text=${encodeURIComponent(fullText)}`;
}

function initInquiryForm() {
  const form = document.getElementById('kashbot-inquiry-form');
  const feedbackMsg = document.getElementById('form-feedback-msg');
  const submitBtn = document.getElementById('submit-inquiry-btn');

  if (!form || !feedbackMsg || !submitBtn) return;

  const nameInput = document.getElementById('form-name');
  const emailInput = document.getElementById('form-email');
  const phoneInput = document.getElementById('form-phone');
  const messageInput = document.getElementById('form-message');

  [nameInput, emailInput, phoneInput, messageInput].forEach(field => {
    if (field && typeof field.addEventListener === 'function') {
      field.addEventListener('input', () => {
        field.removeAttribute('aria-invalid');
      });
    }
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = nameInput ? nameInput.value.trim() : '';
    const email = emailInput ? emailInput.value.trim() : '';
    const phone = phoneInput ? phoneInput.value.trim() : '';
    const message = messageInput ? messageInput.value.trim() : '';

    if (!name || !email || !phone || !message) {
      let firstInvalid = null;
      [
        [nameInput, name],
        [emailInput, email],
        [phoneInput, phone],
        [messageInput, message]
      ].forEach(([el, val]) => {
        if (el && !val) {
          el.setAttribute('aria-invalid', 'true');
          if (!firstInvalid) firstInvalid = el;
        }
      });

      feedbackMsg.className = 'feedback-msg feedback-msg--alert';
      feedbackMsg.style.display = 'block';
      feedbackMsg.style.background = 'rgba(var(--tomato-rgb), 0.1)';
      feedbackMsg.style.border = '1px solid var(--tomato)';
      feedbackMsg.style.color = 'var(--ink)';
      feedbackMsg.innerHTML = '<strong>Please complete all required fields (*)</strong> so our engineering team can review your request.';
      feedbackMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      if (firstInvalid && typeof firstInvalid.focus === 'function') firstInvalid.focus();
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      if (emailInput) emailInput.setAttribute('aria-invalid', 'true');
      feedbackMsg.className = 'feedback-msg feedback-msg--alert';
      feedbackMsg.style.display = 'block';
      feedbackMsg.style.background = 'rgba(var(--tomato-rgb), 0.1)';
      feedbackMsg.style.border = '1px solid var(--tomato)';
      feedbackMsg.style.color = 'var(--ink)';
      feedbackMsg.innerHTML = '<strong>Please provide a valid email address</strong> (e.g. name@domain.com).';
      feedbackMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      if (emailInput && typeof emailInput.focus === 'function') emailInput.focus();
      return;
    }

    const originalBtnContent = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.style.opacity = '0.75';
    submitBtn.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="spin-icon">
        <circle cx="12" cy="12" r="10" stroke-opacity="0.25"></circle>
        <path d="M12 2a10 10 0 0 1 10 10" stroke-linecap="round"></path>
      </svg>
      <span>Sending Inquiry to Engineering...</span>
    `;

    feedbackMsg.style.display = 'none';

    try {
      const formData = new FormData(form);
      const response = await fetch(form.action || 'https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
        headers: { 'Accept': 'application/json' }
      });

      const data = await response.json();

      if (response.ok && data.success) {
        form.reset();
        [nameInput, emailInput, phoneInput, messageInput].forEach(el => {
          if (el) el.removeAttribute('aria-invalid');
        });
        const growerBtn = document.getElementById('mode-grower-btn');
        if (growerBtn && typeof growerBtn.click === 'function') growerBtn.click();

        feedbackMsg.className = 'feedback-msg feedback-msg--success';
        feedbackMsg.style.display = 'block';
        feedbackMsg.style.background = 'rgba(var(--herb-rgb), 0.12)';
        feedbackMsg.style.border = '1px solid var(--herb)';
        feedbackMsg.style.color = 'var(--ink)';
        feedbackMsg.innerHTML = `
          <div style="font-weight: 700; font-size: 1.05rem; margin-bottom: 0.35rem; color: var(--herb);">
            ✓ Inquiry Sent Successfully!
          </div>
          <div style="margin-bottom: 0.5rem; line-height: 1.5;">
            Thank you, <strong>${escapeHtml(name)}</strong>. Your details have been delivered to our engineering desk at Buchpora, Srinagar. We will review your field specifications and connect with you shortly.
          </div>
          <div style="font-size: 0.9rem; margin-top: 0.6rem; color: var(--ink-soft);">
            Need an immediate response? <a href="https://wa.me/917006613634?text=Hello%20Kashbot%2C%20I%20just%20submitted%20a%20trial%20inquiry%20via%20your%20website%20(Name%3A%20${encodeURIComponent(name)})" target="_blank" rel="noopener noreferrer" style="color: var(--herb); font-weight: 700; text-decoration: underline;">Tap here to chat on WhatsApp (+91 7006613634)</a>.
          </div>
        `;
        submitBtn.innerHTML = `<span>Inquiry Sent ✓</span>`;
        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.style.opacity = '1';
          submitBtn.innerHTML = originalBtnContent;
        }, 3500);
      } else {
        throw new Error(data.message || 'Submission failed');
      }
    } catch (err) {
      feedbackMsg.className = 'feedback-msg feedback-msg--alert';
      feedbackMsg.style.display = 'block';
      feedbackMsg.style.background = 'rgba(var(--tomato-rgb), 0.1)';
      feedbackMsg.style.border = '1px solid var(--tomato)';
      feedbackMsg.style.color = 'var(--ink)';
      feedbackMsg.innerHTML = `
        <div style="font-weight: 700; margin-bottom: 0.3rem; color: var(--tomato);">
          Notice: Online dispatch could not be completed.
        </div>
        <div style="font-size: 0.92rem; line-height: 1.5;">
          Please email us directly at <a href="mailto:info@kashbot.in" style="color: var(--herb); text-decoration: underline; font-weight: 600;">info@kashbot.in</a> or connect with engineering on <a href="https://wa.me/917006613634" target="_blank" rel="noopener noreferrer" style="color: var(--herb); text-decoration: underline; font-weight: 600;">WhatsApp (+91 7006613634)</a>.
        </div>
      `;
      submitBtn.disabled = false;
      submitBtn.style.opacity = '1';
      submitBtn.innerHTML = originalBtnContent;
    }

    feedbackMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
}

function initMobileNav() {
  const openBtn = document.getElementById('mobile-menu-open-btn');
  const closeBtn = document.getElementById('mobile-menu-close-btn');
  const drawer = document.getElementById('mobile-drawer');
  const drawerLinks = document.querySelectorAll('.mobile-drawer-link');

  function openDrawer() {
    if (!drawer) return;
    drawer.removeAttribute('hidden');
    drawer.classList.add('is-open');
    if (openBtn) openBtn.setAttribute('aria-expanded', 'true');
    if (typeof document !== 'undefined' && document.body) {
      document.body.classList.add('drawer-open');
    }
    if (closeBtn && typeof closeBtn.focus === 'function') {
      closeBtn.focus();
    }
  }

  function closeDrawer() {
    if (!drawer) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('hidden', '');
    if (openBtn) {
      openBtn.setAttribute('aria-expanded', 'false');
      if (typeof openBtn.focus === 'function') openBtn.focus();
    }
    if (typeof document !== 'undefined' && document.body) {
      document.body.classList.remove('drawer-open');
    }
  }

  if (openBtn) openBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  drawerLinks.forEach(link => link.addEventListener('click', closeDrawer));

  if (typeof document !== 'undefined') {
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
        closeDrawer();
      }
    });
  }
}

/**
 * Cursor Spotlight Sheen, 3D Tactile Tilt & Magnetic Buttons (Fine Pointer Only)
 */
function initInteractiveEffects() {
  if (
    typeof window === 'undefined' ||
    typeof window.matchMedia !== 'function' ||
    !window.matchMedia('(hover: hover) and (pointer: fine)').matches
  ) {
    return;
  }

  document.querySelectorAll('.spotlight-card').forEach(card => {
    card.addEventListener('pointermove', (e) => {
      if (isMotionPaused) return;
      const rect = card.getBoundingClientRect();
      const relX = rect.width ? (e.clientX - rect.left) / rect.width : 0.5;
      const relY = rect.height ? (e.clientY - rect.top) / rect.height : 0.5;
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      if (!prefersReducedMotion()) {
        const rx = ((relY - 0.5) * -6).toFixed(2);
        const ry = ((relX - 0.5) * 6).toFixed(2);
        card.style.setProperty('--rx', `${rx}deg`);
        card.style.setProperty('--ry', `${ry}deg`);
      }
    }, { passive: true });

    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
    });
  });

  document.querySelectorAll('.btn-primary, .floating-whatsapp-btn').forEach(btn => {
    btn.addEventListener('pointermove', (e) => {
      if (isMotionPaused || prefersReducedMotion()) return;
      const rect = btn.getBoundingClientRect();
      const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 7;
      const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 6;
      btn.style.translate = `${dx.toFixed(1)}px ${dy.toFixed(1)}px`;
    }, { passive: true });

    btn.addEventListener('pointerleave', () => {
      btn.style.translate = '';
    });
  });
}

function initTargetingCursor() {
  if (
    typeof window === 'undefined' ||
    typeof document === 'undefined' ||
    !document.body ||
    typeof window.matchMedia !== 'function' ||
    typeof requestAnimationFrame !== 'function' ||
    prefersReducedMotion() ||
    !window.matchMedia('(hover: hover) and (pointer: fine)').matches
  ) {
    return;
  }

  const cursor = document.createElement('div');
  cursor.className = 'target-cursor';
  cursor.setAttribute('aria-hidden', 'true');
  cursor.innerHTML = '<span class="target-cursor__ring"></span><span class="target-cursor__dot"></span>';
  document.body.appendChild(cursor);

  const ring = cursor.querySelector('.target-cursor__ring');
  const dot = cursor.querySelector('.target-cursor__dot');

  let targetX = -100;
  let targetY = -100;
  let ringX = -100;
  let ringY = -100;
  let visible = false;
  let rafId = null;

  function render() {
    if (isMotionPaused || !visible) {
      rafId = null;
      return;
    }

    ringX += (targetX - ringX) * 0.18;
    ringY += (targetY - ringY) * 0.18;

    if (ring) {
      ring.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0)`;
    }

    if (Math.abs(targetX - ringX) > 0.2 || Math.abs(targetY - ringY) > 0.2) {
      rafId = requestAnimationFrame(render);
    } else {
      rafId = null;
    }
  }

  function start() {
    if (!rafId && visible && !isMotionPaused) {
      rafId = requestAnimationFrame(render);
    }
  }

  function stop() {
    if (rafId && typeof cancelAnimationFrame === 'function') {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    cursor.classList.remove('is-visible');
  }

  cursorAnimationControl = { start, stop };

  window.addEventListener('pointermove', (e) => {
    if (isMotionPaused || prefersReducedMotion()) return;
    const overInput = e.target && typeof e.target.closest === 'function' &&
      e.target.closest('input, textarea, select, label');

    if (overInput) {
      visible = false;
      cursor.classList.remove('is-visible');
      return;
    }

    targetX = e.clientX;
    targetY = e.clientY;
    if (!visible) {
      ringX = targetX;
      ringY = targetY;
      visible = true;
      cursor.classList.add('is-visible');
    }

    if (dot) {
      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
    }

    const interactive = e.target && typeof e.target.closest === 'function' &&
      e.target.closest('a, button, [role="button"], .hotspot-btn, .tab, .chip, .workspace-tab');
    cursor.classList.toggle('is-hovering', Boolean(interactive));

    start();
  }, { passive: true });

  if (document.documentElement) {
    document.documentElement.addEventListener('pointerleave', () => {
      visible = false;
      stop();
    });
  }
}

function initHeaderScroll() {
  const header = document.getElementById('site-header');
  if (!header || typeof window === 'undefined') return;

  window.addEventListener('scroll', () => {
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  }, { passive: true });
}

function applyVisionMode(mode, useTransition) {
  const safeMode = mode || 'rgb';
  const trialsSection = document.getElementById('trials');
  const trialsGrid = document.querySelector('.trials-grid');
  const trialsButtons = document.querySelectorAll('#trials .vision-btn[data-vision]');
  const readout = document.getElementById('vision-readout');
  const lightbox = document.getElementById('trial-lightbox');
  const lbButtons = document.querySelectorAll('.lightbox-vision-btn[data-lb-vision]');

  const readouts = {
    rgb: 'SENSOR: RGB OPTICAL',
    ndvi: 'SENSOR: NDVI MULTISPECTRAL',
    thermal: 'SENSOR: LWIR THERMAL'
  };

  const applyDOM = () => {
    if (trialsSection) trialsSection.setAttribute('data-vision', safeMode);
    if (lightbox) lightbox.setAttribute('data-vision', safeMode);

    trialsButtons.forEach(b => {
      const active = b.getAttribute('data-vision') === safeMode;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    lbButtons.forEach(b => {
      const active = b.getAttribute('data-lb-vision') === safeMode;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    if (readout) {
      readout.textContent = readouts[safeMode] || readouts.rgb;
    }
  };

  if (useTransition && trialsGrid) {
    trialsGrid.classList.add('vt-vision');
    const transition = runWithViewTransition(applyDOM);
    if (transition && transition.finished && typeof transition.finished.finally === 'function') {
      transition.finished.finally(() => trialsGrid.classList.remove('vt-vision'));
    } else {
      trialsGrid.classList.remove('vt-vision');
    }
  } else {
    applyDOM();
  }
}

function initVisionModes() {
  const buttons = document.querySelectorAll('#trials .vision-btn[data-vision]');
  if (!buttons.length) return;

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-vision') || 'rgb';
      applyVisionMode(mode, true);
    });
  });
}

let supportsDisplayTransition;
function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (
    typeof window === 'undefined' ||
    typeof document === 'undefined' ||
    !window.CSS ||
    typeof window.CSS.supports !== 'function' ||
    !window.CSS.supports('transition-behavior', 'allow-discrete') ||
    !document.body
  ) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  if (typeof getComputedStyle === 'function') {
    getComputedStyle(probe).display;
  }
  probe.style.display = 'none';
  supportsDisplayTransition = typeof getComputedStyle === 'function' && getComputedStyle(probe).display === 'block';
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return (
    typeof window !== 'undefined' &&
    Boolean(window.CSS && typeof window.CSS.supports === 'function' && window.CSS.supports('overlay', 'auto')) &&
    canTransitionDisplay()
  );
}

async function closeTopLayer(element) {
  if (!element || typeof element.close !== 'function') return;
  if (!supportsTopLayerExit()) {
    element.setAttribute('data-closing', '');
    const animations = typeof element.getAnimations === 'function'
      ? element.getAnimations({ subtree: true })
      : [];
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map(a => a.finished)),
        new Promise(resolve => setTimeout(resolve, 600))
      ]);
    }
    if (!element.hasAttribute('data-closing')) return;
    element.removeAttribute('data-closing');
  }
  element.close();
}

function initTrialLightbox() {
  const dialog = document.getElementById('trial-lightbox');
  const triggers = document.querySelectorAll('[data-trial-inspect]');
  if (!dialog || !triggers.length || typeof dialog.showModal !== 'function') return;

  const metaEl = document.getElementById('trial-lightbox-meta');
  const badgeEl = document.getElementById('trial-lightbox-badge');
  const titleEl = document.getElementById('trial-lightbox-title');
  const descEl = document.getElementById('trial-lightbox-desc');
  const tagsEl = document.getElementById('trial-lightbox-tags');
  const imgEl = document.getElementById('trial-lightbox-img');
  const webpEl = document.getElementById('trial-lightbox-webp');
  const closeBtn = document.getElementById('trial-lightbox-close');
  const lbVisionButtons = dialog.querySelectorAll('.lightbox-vision-btn[data-lb-vision]');
  const trialsSection = document.getElementById('trials');

  triggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const card = trigger.closest('.trial-card');
      if (!card) return;

      const cardImg = card.querySelector('.trial-card__img');
      const cardWebp = card.querySelector('source[type="image/webp"]');
      const cardBadge = card.querySelector('.trial-card__badge');
      const cardMeta = card.querySelector('.trial-card__meta');
      const cardTitle = card.querySelector('.trial-card__title');
      const cardDesc = card.querySelector('.trial-card__desc');
      const cardTags = card.querySelector('.trial-card__tags');

      if (cardImg && imgEl) {
        imgEl.src = cardImg.getAttribute('src') || '';
        imgEl.alt = cardImg.getAttribute('alt') || '';
        const w = cardImg.getAttribute('width');
        const h = cardImg.getAttribute('height');
        if (w) imgEl.setAttribute('width', w);
        if (h) imgEl.setAttribute('height', h);
      }

      if (webpEl) {
        webpEl.srcset = cardWebp ? (cardWebp.getAttribute('srcset') || '') : '';
      }

      if (metaEl && cardMeta) metaEl.textContent = cardMeta.textContent.trim();
      if (badgeEl && cardBadge) badgeEl.textContent = cardBadge.textContent.trim();
      if (titleEl && cardTitle) titleEl.textContent = cardTitle.textContent.trim();
      if (descEl && cardDesc) descEl.textContent = cardDesc.textContent.trim();
      if (tagsEl && cardTags) tagsEl.innerHTML = cardTags.innerHTML;

      const activeVision = (trialsSection && trialsSection.getAttribute('data-vision')) || 'rgb';
      applyVisionMode(activeVision, false);

      dialog.removeAttribute('data-closing');
      dialog.showModal();
    });
  });

  lbVisionButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-lb-vision') || 'rgb';
      applyVisionMode(mode, false);
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', (e) => {
      if (!supportsTopLayerExit()) {
        e.preventDefault();
        closeTopLayer(dialog);
      }
    });
  }

  dialog.addEventListener('cancel', (e) => {
    if (!supportsTopLayerExit()) {
      e.preventDefault();
      closeTopLayer(dialog);
    }
  });

  dialog.addEventListener('close', () => {
    dialog.returnValue = '';
  });

  if (typeof HTMLDialogElement !== 'undefined' && !('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    dialog.addEventListener('pointerdown', (e) => { pressedOutside = outside(e); });
    dialog.addEventListener('pointerup', (e) => {
      if (pressedOutside && outside(e)) closeTopLayer(dialog);
    });
  }
}

function initFloatingFabAutoHide() {
  if (typeof document === 'undefined') return;

  const fab = document.querySelector('.floating-whatsapp-btn');
  const contactView = document.getElementById('view-contact');
  const footer = document.querySelector('.site-footer');
  if (!fab) return;

  let footerVisible = false;
  let activeRoute = 'home';

  const syncDockState = (viewName) => {
    if (typeof viewName === 'string' && viewName) activeRoute = viewName;
    const contactVisible = activeRoute === 'contact' || Boolean(
      contactView &&
      !contactView.classList.contains('inactive') &&
      !contactView.classList.contains('is-leaving')
    );
    fab.classList.toggle('is-docked', contactVisible || footerVisible);
  };

  if (typeof IntersectionObserver === 'function' && footer) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.target === footer) footerVisible = entry.isIntersecting;
      });
      syncDockState();
    }, { threshold: 0.08 });
    observer.observe(footer);
  }

  document.addEventListener('kashbot:viewchange', (e) => {
    syncDockState(e && e.detail ? e.detail.view : undefined);
  });

  syncDockState();
}

function initLaserMower() {
  const section = document.getElementById('laser-mower');
  const buttons = document.querySelectorAll('.mower-mode-btn[data-mower-mode]');
  const codeEl = document.getElementById('mower-mode-code');
  const badgeEl = document.getElementById('mower-mode-badge');
  const titleEl = document.getElementById('mower-mode-title');
  const descEl = document.getElementById('mower-mode-desc');
  const specsEl = document.getElementById('mower-mode-specs');
  const readoutBox = document.querySelector('.mower-readout');

  if (!section || !buttons.length || !titleEl) return;

  function selectMowerMode(modeKey) {
    const data = MOWER_MODES[modeKey];
    if (!data) return;

    section.setAttribute('data-mower-mode', modeKey);

    buttons.forEach(btn => {
      const isActive = btn.getAttribute('data-mower-mode') === modeKey;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    if (readoutBox && !isMotionPaused) {
      readoutBox.classList.remove('is-switching');
      void readoutBox.offsetWidth;
      readoutBox.classList.add('is-switching');
    }

    if (codeEl) codeEl.textContent = data.code;
    if (badgeEl) badgeEl.textContent = data.badge;
    if (titleEl) titleEl.textContent = data.title;
    if (descEl) descEl.textContent = data.desc;

    if (specsEl && typeof document !== 'undefined') {
      specsEl.innerHTML = data.specs
        .map(([label, val]) => `<div class="spec-item"><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(val)}</dd></div>`)
        .join('');
    }
  }

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const modeKey = btn.getAttribute('data-mower-mode') || 'dual';
      selectMowerMode(modeKey);
    });
  });
}

/**
 * Module Banner Canvas Engines (constellation | laser-grid | topography)
 */
function initPageHeroCanvas() {
  if (typeof document === 'undefined' || typeof window === 'undefined' || typeof requestAnimationFrame !== 'function') {
    return;
  }
  const canvases = document.querySelectorAll('.page-hero-canvas[data-hero-canvas]');
  if (!canvases.length) return;

  canvases.forEach(canvas => setupHeroCanvasInstance(canvas));
}

function setupHeroCanvasInstance(canvas) {
  if (!canvas || typeof canvas.getContext !== 'function') return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const mode = canvas.getAttribute('data-hero-canvas') || 'constellation';
  const hero = canvas.closest('.module-banner, .page-hero');
  const viewEl = canvas.closest('.spa-view');
  let width = 0;
  let height = 0;
  let rafId = null;
  let isVisible = true;
  let t = 0;
  let pointerX = -9999;
  let pointerY = -9999;

  const techLabels = ['RTK', 'LIDAR', 'PWM', 'GALVO', 'ROS2', 'NPU', 'LORA'];
  const constNodes = Array.from({ length: 24 }, (_, i) => ({
    xNorm: (i * 0.173 + 0.08) % 0.92 + 0.04,
    yNorm: (i * 0.291 + 0.12) % 0.78 + 0.11,
    vx: ((i % 2 === 0 ? 1 : -1) * (0.00025 + (i % 5) * 0.00006)),
    vy: ((i % 3 === 0 ? 1 : -1) * (0.00022 + (i % 4) * 0.00005)),
    label: i < techLabels.length ? techLabels[i] : ''
  }));

  const laserTargets = [
    { xNorm: 0.68, yNorm: 0.34 },
    { xNorm: 0.82, yNorm: 0.62 },
    { xNorm: 0.56, yNorm: 0.72 },
    { xNorm: 0.89, yNorm: 0.28 }
  ];

  const ridgeBeacons = [
    { xNorm: 0.62, yNorm: 0.36, label: 'SKIEE · SKUAST-K' },
    { xNorm: 0.77, yNorm: 0.52, label: 'JKCIP' },
    { xNorm: 0.89, yNorm: 0.42, label: 'SRINAGAR 1,585M' }
  ];

  function isDark() {
    return document.documentElement && document.documentElement.getAttribute('data-theme') === 'dark';
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width || 960;
    height = rect.height || 260;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawConstellation() {
    ctx.clearRect(0, 0, width, height);
    const dark = isDark();
    const rgb = dark ? '74, 222, 128' : '31, 107, 72';

    constNodes.forEach(n => {
      n.xNorm += n.vx;
      n.yNorm += n.vy;
      if (n.xNorm < 0.03 || n.xNorm > 0.97) n.vx *= -1;
      if (n.yNorm < 0.08 || n.yNorm > 0.92) n.vy *= -1;
    });

    for (let i = 0; i < constNodes.length; i++) {
      const a = constNodes[i];
      const ax = a.xNorm * width;
      const ay = a.yNorm * height;
      for (let j = i + 1; j < constNodes.length; j++) {
        const b = constNodes[j];
        const bx = b.xNorm * width;
        const by = b.yNorm * height;
        const dist = Math.hypot(bx - ax, by - ay);
        if (dist < 175) {
          const alpha = (1 - dist / 175) * (dark ? 0.25 : 0.22);
          ctx.beginPath();
          ctx.moveTo(ax, ay);
          ctx.lineTo(bx, by);
          ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.stroke();

          if ((i + j) % 7 === 0) {
            const p = (t * 0.45 + (i * 0.13)) % 1;
            const px = ax + (bx - ax) * p;
            const py = ay + (by - ay) * p;
            ctx.beginPath();
            ctx.arc(px, py, 2.1, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${rgb}, 0.85)`;
            ctx.fill();
          }
        }
      }

      const nearPointer = Math.hypot(pointerX - ax, pointerY - ay) < 120;
      ctx.beginPath();
      ctx.arc(ax, ay, a.label ? 3.5 : 2, 0, Math.PI * 2);
      ctx.fillStyle = nearPointer ? '#D94E28' : `rgba(${rgb}, 0.72)`;
      ctx.fill();

      if (a.label) {
        ctx.font = '600 10px "JetBrains Mono", monospace';
        ctx.fillStyle = dark ? 'rgba(245, 246, 242, 0.45)' : 'rgba(15, 23, 18, 0.42)';
        ctx.fillText(a.label, ax + 7, ay + 3);
      }
    }
  }

  function drawLaserGrid() {
    ctx.clearRect(0, 0, width, height);
    const dark = isDark();
    const rgb = dark ? '74, 222, 128' : '31, 107, 72';
    const originX = width * 0.78;
    const originY = 20;
    const activeIdx = Math.floor((t * 0.9) % laserTargets.length);
    const target = laserTargets[activeIdx];
    const tx = target.xNorm * width;
    const ty = target.yNorm * height;

    const sweepAngle = Math.sin(t * 1.1) * 0.35 + Math.PI * 0.58;
    ctx.beginPath();
    ctx.moveTo(originX, originY);
    ctx.arc(originX, originY, Math.max(width, height) * 0.65, sweepAngle - 0.12, sweepAngle + 0.12);
    ctx.closePath();
    ctx.fillStyle = `rgba(${rgb}, 0.05)`;
    ctx.fill();

    laserTargets.forEach((pt, idx) => {
      const px = pt.xNorm * width;
      const py = pt.yNorm * height;
      const locked = idx === activeIdx;
      const ringR = locked ? 10 + Math.sin(t * 8) * 3 : 8;
      ctx.beginPath();
      ctx.arc(px, py, ringR, 0, Math.PI * 2);
      ctx.strokeStyle = locked ? 'rgba(217, 78, 40, 0.9)' : `rgba(${rgb}, 0.3)`;
      ctx.lineWidth = locked ? 1.6 : 1;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(px, py, 3, 0, Math.PI * 2);
      ctx.fillStyle = locked ? '#D94E28' : `rgba(${rgb}, 0.55)`;
      ctx.fill();
    });

    ctx.beginPath();
    ctx.moveTo(originX, originY);
    ctx.lineTo(tx, ty);
    ctx.strokeStyle = 'rgba(217, 78, 40, 0.52)';
    ctx.lineWidth = 3.5;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(originX, originY);
    ctx.lineTo(tx, ty);
    ctx.strokeStyle = dark ? 'rgba(255, 226, 214, 0.9)' : 'rgba(255, 240, 234, 0.95)';
    ctx.lineWidth = 1.1;
    ctx.stroke();
  }

  function drawTopography() {
    ctx.clearRect(0, 0, width, height);
    const dark = isDark();
    const rgb = dark ? '74, 222, 128' : '31, 107, 72';
    const layers = 6;

    for (let l = 0; l < layers; l++) {
      ctx.beginPath();
      const baseY = height * (0.3 + l * 0.12);
      for (let x = 0; x <= width; x += 18) {
        const y = baseY +
          Math.sin(x * 0.008 + t * (0.45 + l * 0.08) + l * 1.1) * (15 + l * 2) +
          Math.cos(x * 0.015 - t * 0.35 + l) * 7;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = l % 2 === 0 ? `rgba(${rgb}, 0.24)` : `rgba(${rgb}, 0.12)`;
      ctx.lineWidth = 1.4;
      ctx.stroke();
    }

    ridgeBeacons.forEach((b, idx) => {
      const bx = b.xNorm * width;
      const by = b.yNorm * height;
      const pulse = ((t * 0.7 + idx * 0.33) % 1);
      ctx.beginPath();
      ctx.arc(bx, by, 4 + pulse * 14, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${rgb}, ${(1 - pulse) * 0.55})`;
      ctx.lineWidth = 1.2;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(bx, by, 3, 0, Math.PI * 2);
      ctx.fillStyle = `rgb(${rgb})`;
      ctx.fill();

      ctx.font = '600 10px "JetBrains Mono", monospace';
      ctx.fillStyle = dark ? 'rgba(245, 246, 242, 0.5)' : 'rgba(15, 23, 18, 0.5)';
      ctx.fillText(b.label, bx + 8, by + 3);
    });
  }

  function drawFrame() {
    if (mode === 'laser-grid') drawLaserGrid();
    else if (mode === 'topography') drawTopography();
    else drawConstellation();
  }

  function tick() {
    if (isMotionPaused || !isVisible || document.hidden || !isElementInActiveView(canvas)) {
      rafId = null;
      return;
    }
    t += 0.018;
    drawFrame();
    rafId = requestAnimationFrame(tick);
  }

  function start() {
    if (!rafId && !isMotionPaused && isVisible && isElementInActiveView(canvas)) {
      rafId = requestAnimationFrame(tick);
    }
  }

  function stop() {
    if (rafId && typeof cancelAnimationFrame === 'function') {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  registerAnimationController({ start, stop, resize: () => { resize(); drawFrame(); }, viewEl });
  resize();
  drawFrame();

  window.addEventListener('resize', () => {
    if (isElementInActiveView(canvas)) {
      resize();
      drawFrame();
    }
  }, { passive: true });

  if (hero) {
    hero.addEventListener('pointermove', (e) => {
      const r = canvas.getBoundingClientRect();
      pointerX = e.clientX - r.left;
      pointerY = e.clientY - r.top;
    }, { passive: true });
    hero.addEventListener('pointerleave', () => {
      pointerX = -9999;
      pointerY = -9999;
    });

    if (typeof IntersectionObserver === 'function') {
      const obs = new IntersectionObserver((entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && !isMotionPaused && isElementInActiveView(canvas)) start();
        else stop();
      }, { threshold: 0.05 });
      obs.observe(hero);
    }
  }

  if (!isMotionPaused && isElementInActiveView(canvas)) start();
}

/**
 * Live Spray Drift vs Targeted Canopy Visualizer Canvas (#drift-sim-canvas)
 */
function initSprayDriftCanvas() {
  if (typeof document === 'undefined' || typeof window === 'undefined' || typeof requestAnimationFrame !== 'function') {
    return;
  }
  const canvas = document.getElementById('drift-sim-canvas');
  if (!canvas || typeof canvas.getContext !== 'function') return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let rafId = null;
  let isVisible = true;
  let headNorm = 0;
  const particles = [];
  const treeCenters = [0.24, 0.52, 0.80];

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width || 460;
    height = rect.height || 152;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function inCanopy(normX) {
    return treeCenters.some(cx => Math.abs(normX - cx) < 0.075);
  }

  function spawnStep() {
    const laneTopY = height * 0.27;
    const laneBotY = height * 0.77;
    const hx = headNorm * width;

    for (let i = 0; i < 2; i++) {
      particles.push({
        x: hx,
        y: laneTopY + (Math.random() - 0.5) * 14,
        vx: (Math.random() - 0.15) * 1.4,
        vy: (Math.random() - 0.5) * 0.9,
        life: 1,
        targeted: false
      });
    }

    if (inCanopy(headNorm)) {
      particles.push({
        x: hx,
        y: laneBotY + (Math.random() - 0.5) * 8,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.35,
        life: 1,
        targeted: true
      });
    }

    if (particles.length > 220) {
      particles.splice(0, particles.length - 220);
    }
  }

  function drawFrame() {
    ctx.clearRect(0, 0, width, height);
    const laneTopY = height * 0.27;
    const laneBotY = height * 0.77;
    const hx = headNorm * width;

    ctx.beginPath();
    ctx.moveTo(0, height * 0.5);
    ctx.lineTo(width, height * 0.5);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.09)';
    ctx.lineWidth = 1;
    ctx.stroke();

    treeCenters.forEach(cx => {
      const tx = cx * width;
      [laneTopY, laneBotY].forEach((ly, idx) => {
        ctx.beginPath();
        ctx.arc(tx, ly, 16, 0, Math.PI * 2);
        ctx.fillStyle = idx === 1 && Math.abs(headNorm - cx) < 0.075
          ? 'rgba(74, 222, 128, 0.26)'
          : 'rgba(42, 111, 78, 0.22)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(74, 222, 128, 0.45)';
        ctx.lineWidth = 1;
        ctx.stroke();
      });
    });

    [laneTopY, laneBotY].forEach((ly, idx) => {
      const firing = idx === 0 || inCanopy(headNorm);
      if (idx === 1 && firing) {
        ctx.beginPath();
        ctx.arc(hx, ly, 14, -0.5, 0.5);
        ctx.strokeStyle = 'rgba(74, 222, 128, 0.78)';
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.rect(hx - 6, ly - 5, 12, 10);
      ctx.fillStyle = idx === 0 ? 'rgba(255, 255, 255, 0.78)' : (firing ? '#4ADE80' : '#4B584E');
      ctx.fill();
    });

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.life -= 0.022;
      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.targeted ? 2.4 : 2.1, 0, Math.PI * 2);
      ctx.fillStyle = p.targeted
        ? `rgba(74, 222, 128, ${(p.life * 0.9).toFixed(2)})`
        : `rgba(245, 246, 242, ${(p.life * 0.48).toFixed(2)})`;
      ctx.fill();
    }

    ctx.font = '600 9px "JetBrains Mono", monospace';
    ctx.fillStyle = 'rgba(245, 246, 242, 0.55)';
    ctx.fillText('100% AIR-BLAST', 8, 14);
    ctx.fillStyle = '#4ADE80';
    ctx.fillText(inCanopy(headNorm) ? 'AIROS PWM: ON' : 'AIROS PWM: GAP SHUTOFF', 8, height * 0.5 + 14);
  }

  function tick() {
    if (isMotionPaused || !isVisible || document.hidden || !isElementInActiveView(canvas)) {
      rafId = null;
      return;
    }
    headNorm = (headNorm + 0.0042) % 1;
    spawnStep();
    drawFrame();
    rafId = requestAnimationFrame(tick);
  }

  function start() {
    if (!rafId && !isMotionPaused && isVisible && isElementInActiveView(canvas)) rafId = requestAnimationFrame(tick);
  }

  function stop() {
    if (rafId && typeof cancelAnimationFrame === 'function') {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  registerAnimationController({ start, stop, resize: () => { resize(); drawFrame(); }, viewEl: canvas.closest('.spa-view') });
  resize();
  drawFrame();

  window.addEventListener('resize', () => {
    if (isElementInActiveView(canvas)) {
      resize();
      drawFrame();
    }
  }, { passive: true });

  if (typeof IntersectionObserver === 'function') {
    const obs = new IntersectionObserver((entries) => {
      isVisible = entries[0]?.isIntersecting ?? true;
      if (isVisible && !isMotionPaused && isElementInActiveView(canvas)) start();
      else stop();
    }, { threshold: 0.05 });
    obs.observe(canvas);
  }

  if (!isMotionPaused && isElementInActiveView(canvas)) start();
}

/**
 * Interactive Autonomous Grass-Cutting & Laser-Weeding Mower Canvas Arena (#mower-sim-canvas)
 */
function initMowerSimulator() {
  if (typeof document === 'undefined' || typeof window === 'undefined' || typeof requestAnimationFrame !== 'function') {
    return;
  }
  const canvas = document.getElementById('mower-sim-canvas');
  const section = document.getElementById('laser-mower');
  if (!canvas || typeof canvas.getContext !== 'function') return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const grassPctEl = document.getElementById('sim-grass-pct');
  const weedsBurnedEl = document.getElementById('sim-weeds-burned');
  const spawnBtn = document.getElementById('sim-spawn-weeds-btn');
  const regrowBtn = document.getElementById('sim-regrow-btn');
  const speedBtn = document.getElementById('sim-speed-btn');
  const stageTabs = document.querySelectorAll('.mower-stage-tab[data-stage-view]');
  const simPanel = document.getElementById('mower-view-sim');
  const cadPanel = document.getElementById('mower-view-cad');

  let width = 0;
  let height = 0;
  let rafId = null;
  let isVisible = true;
  let stageActive = true;
  let burnedCount = 0;
  let time = 0;
  let speedMultiplier = 1;

  let roverX = 0.2;
  let roverDir = 1;
  const blades = [];
  const weeds = [];
  const particles = [];

  function createGrass() {
    blades.length = 0;
    const count = 66;
    for (let i = 0; i < count; i++) {
      blades.push({
        xNorm: 0.03 + (i / (count - 1)) * 0.94,
        fullH: 38 + (i % 5) * 6,
        currentH: 38 + (i % 5) * 6,
        cut: false,
        phase: i * 0.35
      });
    }
  }

  function addWeed(xNorm) {
    const clamped = Math.max(0.08, Math.min(0.92, xNorm));
    weeds.push({
      xNorm: clamped,
      health: 1,
      burning: false,
      ripple: 1
    });
  }

  function seedInitialWeeds() {
    weeds.length = 0;
    [0.28, 0.42, 0.57, 0.71, 0.84].forEach(addWeed);
  }

  function updateHud() {
    const cutCount = blades.filter(b => b.cut).length;
    const pct = blades.length ? Math.round((cutCount / blades.length) * 100) : 0;
    if (grassPctEl) grassPctEl.textContent = `${pct}%`;
    if (weedsBurnedEl) weedsBurnedEl.textContent = String(burnedCount);
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width || 560;
    height = rect.height || 315;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function stepSimulation() {
    const mode = (section && section.getAttribute('data-mower-mode')) || 'dual';
    const cutEnabled = mode === 'dual' || mode === 'mow';
    const laserEnabled = mode === 'dual' || mode === 'burn';

    time += 0.04 * speedMultiplier;
    roverX += roverDir * 0.0028 * speedMultiplier;
    if (roverX > 0.88) {
      roverX = 0.88;
      roverDir = -1;
    } else if (roverX < 0.12) {
      roverX = 0.12;
      roverDir = 1;
    }

    const deckXNorm = roverX + roverDir * 0.048;
    const groundY = height * 0.84;

    if (cutEnabled) {
      blades.forEach(b => {
        if (!b.cut && Math.abs(b.xNorm - deckXNorm) < 0.035) {
          b.cut = true;
          b.currentH = 12;
          for (let k = 0; k < 2; k++) {
            particles.push({
              x: b.xNorm * width,
              y: groundY - 16,
              vx: -roverDir * (0.8 + Math.random() * 1.4),
              vy: -1.4 - Math.random() * 1.5,
              life: 1,
              type: 'grass'
            });
          }
        }
      });
    }

    const laserXNorm = roverX - roverDir * 0.025;
    let activeTarget = null;
    if (laserEnabled) {
      let bestDist = 0.095;
      weeds.forEach(w => {
        w.burning = false;
        const d = Math.abs(w.xNorm - laserXNorm);
        if (w.health > 0 && d < bestDist) {
          bestDist = d;
          activeTarget = w;
        }
      });

      if (activeTarget) {
        activeTarget.burning = true;
        activeTarget.health -= 0.055 * speedMultiplier;
        particles.push({
          x: activeTarget.xNorm * width + (Math.random() - 0.5) * 6,
          y: groundY - 10,
          vx: (Math.random() - 0.5) * 1.3,
          vy: -1.2 - Math.random() * 1.4,
          life: 1,
          type: 'ember'
        });

        if (activeTarget.health <= 0) {
          activeTarget.health = 0;
          burnedCount += 1;
        }
      }
    } else {
      weeds.forEach(w => { w.burning = false; });
    }

    for (let i = weeds.length - 1; i >= 0; i--) {
      if (weeds[i].ripple > 0) weeds[i].ripple = Math.max(0, weeds[i].ripple - 0.04);
      if (weeds[i].health <= 0) weeds.splice(i, 1);
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.type === 'grass') p.vy += 0.12;
      p.life -= 0.04;
      if (p.life <= 0) particles.splice(i, 1);
    }

    if (particles.length > 140) particles.splice(0, particles.length - 140);
    updateHud();
  }

  function drawFrame() {
    ctx.clearRect(0, 0, width, height);
    const mode = (section && section.getAttribute('data-mower-mode')) || 'dual';
    const cutEnabled = mode === 'dual' || mode === 'mow';
    const laserEnabled = mode === 'dual' || mode === 'burn';

    const groundY = height * 0.84;
    const rx = roverX * width;
    const bounce = Math.sin(time * 2.2) * 1.1;
    const chassisW = Math.min(148, width * 0.28);
    const chassisH = 44;
    const wheelR = 14;
    const deckX = rx + roverDir * (chassisW * 0.28);
    const visionX = rx + roverDir * (chassisW * 0.04);
    const laserOriginX = rx - roverDir * (chassisW * 0.16);
    const laserOriginY = groundY - 46 + bounce;

    // CAD grid background + subtle orchard horizon
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.035)';
    ctx.lineWidth = 1;
    for (let gx = 0; gx < width; gx += 40) {
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, groundY);
      ctx.stroke();
    }

    // Soil line & strata
    ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
    ctx.fillRect(12, groundY, width - 24, height - groundY);
    ctx.beginPath();
    ctx.moveTo(12, groundY);
    ctx.lineTo(width - 12, groundY);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Grass blades
    blades.forEach(b => {
      const bx = b.xNorm * width;
      const sway = Math.sin(time + b.phase) * (b.cut ? 1 : 3);
      ctx.beginPath();
      ctx.moveTo(bx - 2, groundY);
      ctx.quadraticCurveTo(bx + sway, groundY - b.currentH, bx + 2, groundY);
      ctx.strokeStyle = b.cut ? 'rgba(74, 222, 128, 0.55)' : 'rgba(86, 168, 118, 0.88)';
      ctx.lineWidth = b.cut ? 1.4 : 1.8;
      ctx.stroke();
    });

    // Weeds + thermal burn lock rings
    let firingWeed = null;
    weeds.forEach(w => {
      const wx = w.xNorm * width;
      if (w.ripple > 0) {
        ctx.beginPath();
        ctx.arc(wx, groundY - 8, (1 - w.ripple) * 26 + 4, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 107, 74, ${(w.ripple * 0.7).toFixed(2)})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.moveTo(wx, groundY);
      ctx.lineTo(wx - 8, groundY - 13);
      ctx.moveTo(wx, groundY);
      ctx.lineTo(wx + 8, groundY - 12);
      ctx.moveTo(wx, groundY);
      ctx.lineTo(wx, groundY - 17);
      ctx.strokeStyle = w.burning ? '#FF6B4A' : '#E87354';
      ctx.lineWidth = 2.1;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(wx, groundY - 12, 3.2, 0, Math.PI * 2);
      ctx.fillStyle = '#D94E28';
      ctx.fill();

      if (w.burning) {
        firingWeed = w;
        ctx.beginPath();
        ctx.arc(wx, groundY - 12, 11 + Math.sin(time * 6) * 2, 0, Math.PI * 2);
        ctx.strokeStyle = '#FF8A6B';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
    });

    // Vision cone under rover
    if (laserEnabled) {
      ctx.beginPath();
      ctx.moveTo(visionX, laserOriginY);
      ctx.lineTo(visionX - 24, groundY);
      ctx.lineTo(visionX + 24, groundY);
      ctx.closePath();
      ctx.fillStyle = 'rgba(74, 222, 128, 0.14)';
      ctx.fill();
    }

    // Active Laser Beam
    if (laserEnabled && firingWeed) {
      const fx = firingWeed.xNorm * width;
      const fy = groundY - 12;
      ctx.beginPath();
      ctx.moveTo(laserOriginX, laserOriginY);
      ctx.lineTo(fx, fy);
      ctx.strokeStyle = 'rgba(217, 78, 40, 0.55)';
      ctx.lineWidth = 6;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(laserOriginX, laserOriginY);
      ctx.lineTo(fx, fy);
      ctx.strokeStyle = '#FFE4D8';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    // Spinning front rotary cutting deck indicator
    if (cutEnabled) {
      ctx.beginPath();
      ctx.ellipse(deckX, groundY - 15 + bounce, 22, 4, 0, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(74, 222, 128, 0.72)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      const bladeSpan = Math.cos(time * 9) * 20;
      ctx.beginPath();
      ctx.moveTo(deckX - bladeSpan, groundY - 15 + bounce);
      ctx.lineTo(deckX + bladeSpan, groundY - 15 + bounce);
      ctx.strokeStyle = '#F5F6F2';
      ctx.lineWidth = 2.6;
      ctx.stroke();
    }

    // Main Rover Body
    ctx.fillStyle = '#17231C';
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(rx - chassisW * 0.5, groundY - chassisH - 22 + bounce, chassisW, chassisH, 8);
    } else {
      ctx.rect(rx - chassisW * 0.5, groundY - chassisH - 22 + bounce, chassisW, chassisH);
    }
    ctx.fill();
    ctx.stroke();

    // Lidar / RTK mast
    const mastX = rx + roverDir * (chassisW * 0.12);
    ctx.beginPath();
    ctx.moveTo(mastX, groundY - chassisH - 22 + bounce);
    ctx.lineTo(mastX, groundY - chassisH - 42 + bounce);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(mastX, groundY - chassisH - 45 + bounce, 4, 0, Math.PI * 2);
    ctx.fillStyle = '#4ADE80';
    ctx.fill();

    // Label on chassis
    ctx.font = '700 9px "JetBrains Mono", monospace';
    ctx.fillStyle = '#4ADE80';
    ctx.textAlign = 'center';
    ctx.fillText('AIROS-M // ACTIVE', rx, groundY - chassisH - 2 + bounce);
    ctx.textAlign = 'start';

    // Wheels
    [rx - chassisW * 0.36, rx + chassisW * 0.36].forEach(wx => {
      ctx.beginPath();
      ctx.arc(wx, groundY - wheelR, wheelR, 0, Math.PI * 2);
      ctx.fillStyle = '#0E1511';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
      ctx.lineWidth = 2;
      ctx.stroke();

      const rot = rx * 0.08;
      ctx.beginPath();
      ctx.moveTo(wx + Math.cos(rot) * 9, groundY - wheelR + Math.sin(rot) * 9);
      ctx.lineTo(wx - Math.cos(rot) * 9, groundY - wheelR - Math.sin(rot) * 9);
      ctx.strokeStyle = '#4ADE80';
      ctx.lineWidth = 1.4;
      ctx.stroke();
    });

    // Particles
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.type === 'ember' ? 2.2 : 2, 0, Math.PI * 2);
      ctx.fillStyle = p.type === 'ember'
        ? `rgba(255, 118, 82, ${p.life.toFixed(2)})`
        : `rgba(158, 245, 192, ${p.life.toFixed(2)})`;
      ctx.fill();
    });
  }

  function tick() {
    if (isMotionPaused || !isVisible || !stageActive || document.hidden || !isElementInActiveView(canvas)) {
      rafId = null;
      return;
    }
    stepSimulation();
    drawFrame();
    rafId = requestAnimationFrame(tick);
  }

  function start() {
    if (!rafId && !isMotionPaused && isVisible && stageActive && isElementInActiveView(canvas)) {
      rafId = requestAnimationFrame(tick);
    }
  }

  function stop() {
    if (rafId && typeof cancelAnimationFrame === 'function') {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  registerAnimationController({ start, stop, resize: () => { resize(); drawFrame(); }, viewEl: canvas.closest('.spa-view') });

  canvas.addEventListener('pointerdown', (e) => {
    const r = canvas.getBoundingClientRect();
    if (r.width > 0) {
      addWeed((e.clientX - r.left) / r.width);
      drawFrame();
    }
  });

  if (speedBtn) {
    speedBtn.addEventListener('click', () => {
      speedMultiplier = speedMultiplier === 1 ? 1.8 : 1;
      speedBtn.textContent = speedMultiplier === 1 ? 'Speed: 1x' : 'Speed: 1.8x';
      speedBtn.setAttribute('aria-pressed', speedMultiplier > 1 ? 'true' : 'false');
    });
  }

  if (spawnBtn) {
    spawnBtn.addEventListener('click', () => {
      [0.18, 0.34, 0.5, 0.66, 0.82].forEach(x => addWeed(x + (Math.random() - 0.5) * 0.06));
      drawFrame();
    });
  }

  if (regrowBtn) {
    regrowBtn.addEventListener('click', () => {
      createGrass();
      seedInitialWeeds();
      updateHud();
      drawFrame();
    });
  }

  stageTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const view = tab.getAttribute('data-stage-view') || 'sim';
      stageActive = view === 'sim';
      stageTabs.forEach(t => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      if (simPanel) {
        if (stageActive) simPanel.removeAttribute('hidden');
        else simPanel.setAttribute('hidden', '');
      }
      if (cadPanel) {
        if (!stageActive) cadPanel.removeAttribute('hidden');
        else cadPanel.setAttribute('hidden', '');
      }
      if (stageActive && !isMotionPaused) {
        resize();
        start();
      } else {
        stop();
      }
    });
  });

  createGrass();
  seedInitialWeeds();
  updateHud();
  resize();
  drawFrame();

  window.addEventListener('resize', () => {
    resize();
    drawFrame();
  }, { passive: true });

  if (typeof IntersectionObserver === 'function') {
    const obs = new IntersectionObserver((entries) => {
      isVisible = entries[0]?.isIntersecting ?? true;
      if (isVisible && !isMotionPaused && stageActive && isElementInActiveView(canvas)) start();
      else stop();
    }, { threshold: 0.05 });
    obs.observe(canvas);
  }

  if (!isMotionPaused && isElementInActiveView(canvas)) start();
}

/**
 * Single-Page Multi-Tab Router with Sliding Pill, Directional Dual-Panel Slide Transitions & Keyboard Support
 */
function initSpaRouter() {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;
  const views = document.querySelectorAll('.spa-view[data-view]');
  if (!views.length) return;

  const routeList = ['home', 'systems', 'mower', 'trials', 'about', 'contact'];
  const routeOrder = { home: 0, systems: 1, mower: 2, trials: 3, about: 4, contact: 5 };
  const routeLabels = {
    home: 'Home & AIROS',
    systems: 'Systems Matrix',
    mower: 'Laser Mower',
    trials: 'Trials & Impact',
    about: 'About & Pipeline',
    contact: 'Contact Desk'
  };
  const hashAliases = {
    '': 'home',
    home: 'home',
    overview: 'home',
    'airos-blueprint': 'home',
    systems: 'systems',
    technologies: 'systems',
    'motion-schematic': 'systems',
    'laser-mower': 'mower',
    mower: 'mower',
    'mower-architecture': 'mower',
    trials: 'trials',
    impact: 'trials',
    about: 'about',
    lifecycle: 'about',
    incubation: 'about',
    contact: 'contact',
    'inquiry-form': 'contact'
  };
  const routeHashes = {
    home: '#home',
    systems: '#systems',
    mower: '#laser-mower',
    trials: '#trials',
    about: '#about',
    contact: '#contact'
  };

  let currentView = 'home';
  let activeSlide = null;

  const stageEl = document.querySelector('.spa-stage');
  const mainNav = document.getElementById('main-nav');
  const navSlider = document.getElementById('nav-slider');
  const navLinks = document.querySelectorAll('.site-header .nav-link');
  const workspaceTablist = document.getElementById('workspace-tablist');
  const tabSlider = document.getElementById('workspace-tab-slider');
  const workspaceTabs = document.querySelectorAll('.workspace-tab[data-route]');
  const activeIndicatorEl = document.getElementById('workspace-active-label');
  const prevBtn = document.getElementById('tab-prev-btn');
  const nextBtn = document.getElementById('tab-next-btn');
  const prevLabelEl = document.getElementById('tab-prev-label');
  const nextLabelEl = document.getElementById('tab-next-label');
  const pagerDots = document.querySelectorAll('.pager-dot[data-dot-route]');

  function positionSlider(container, slider, activeEl, animateSlider) {
    if (!container || !slider) return;
    if (!activeEl || !activeEl.offsetWidth) {
      container.classList.remove('has-slider');
      return;
    }
    const left = activeEl.offsetLeft;
    const width = activeEl.offsetWidth;
    if (!animateSlider) {
      slider.style.transition = 'none';
      slider.style.width = `${width}px`;
      slider.style.transform = `translate3d(${left}px, 0, 0)`;
      container.classList.add('has-slider');
      void slider.offsetWidth;
      slider.style.transition = '';
      return;
    }
    container.classList.add('has-slider');
    slider.style.width = `${width}px`;
    slider.style.transform = `translate3d(${left}px, 0, 0)`;
  }

  function syncSliders(animateSlider = true) {
    const activeTab = document.querySelector('.workspace-tab.is-active[data-route]');
    const activeNav = document.querySelector('.site-header .nav-link.active');
    positionSlider(workspaceTablist, tabSlider, activeTab, animateSlider);
    positionSlider(mainNav, navSlider, activeNav, animateSlider);
  }

  function notifyViewChange(viewName) {
    if (typeof CustomEvent === 'function' && typeof document.dispatchEvent === 'function') {
      document.dispatchEvent(new CustomEvent('kashbot:viewchange', { detail: { view: viewName } }));
    }
  }

  function syncDockAndPager(viewName, animateSlider = true) {
    const idx = routeOrder[viewName] ?? 0;
    const prevIdx = (idx - 1 + routeList.length) % routeList.length;
    const nextIdx = (idx + 1) % routeList.length;

    workspaceTabs.forEach(tab => {
      const match = tab.getAttribute('data-route') === viewName;
      tab.classList.toggle('is-active', match);
      tab.setAttribute('aria-selected', match ? 'true' : 'false');
      tab.setAttribute('tabindex', match ? '0' : '-1');
    });

    if (activeIndicatorEl) {
      activeIndicatorEl.textContent = `MODULE 0${idx + 1} / 0${routeList.length}`;
    }

    if (prevBtn) prevBtn.setAttribute('data-target-route', routeList[prevIdx]);
    if (nextBtn) nextBtn.setAttribute('data-target-route', routeList[nextIdx]);
    if (prevLabelEl) prevLabelEl.textContent = routeLabels[routeList[prevIdx]];
    if (nextLabelEl) nextLabelEl.textContent = routeLabels[routeList[nextIdx]];

    pagerDots.forEach(dot => {
      dot.classList.toggle('is-active', dot.getAttribute('data-dot-route') === viewName);
    });

    syncSliders(animateSlider);
  }

  function updateNavHighlight(viewName) {
    navLinks.forEach(link => {
      const route = link.getAttribute('data-route');
      const isMatch = route === viewName;
      link.classList.toggle('active', isMatch);
      if (isMatch) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  }

  function scrollTargetSection(targetId, scrollToWorkspace) {
    if (targetId) {
      const el = document.getElementById(targetId);
      if (el && typeof el.scrollIntoView === 'function') {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    if (scrollToWorkspace) {
      const ws = document.getElementById('workspace');
      if (ws && typeof ws.scrollIntoView === 'function') {
        ws.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }

  function setSingleActiveViewDom(viewName) {
    views.forEach(v => {
      const match = v.getAttribute('data-view') === viewName;
      v.classList.toggle('inactive', !match);
      v.classList.remove('is-sliding-layer', 'is-leaving', 'is-entering', 'is-entering-forward', 'is-entering-backward');
      v.style.transition = '';
      v.style.transform = '';
      v.style.opacity = '';
      v.style.zIndex = '';
      v.setAttribute('aria-hidden', match ? 'false' : 'true');
      if (match) v.removeAttribute('inert');
      else v.setAttribute('inert', 'inert');
    });
  }

  function finalizeActiveSlide(commitViewName) {
    if (!activeSlide) return;
    const state = activeSlide;
    activeSlide = null;
    if (state.rafId && typeof cancelAnimationFrame === 'function') {
      cancelAnimationFrame(state.rafId);
    }
    if (state.timerId) clearTimeout(state.timerId);
    if (state.targetEl && state.onTransitionEnd) {
      state.targetEl.removeEventListener('transitionend', state.onTransitionEnd);
    }
    if (stageEl) {
      stageEl.classList.remove('is-sliding');
      stageEl.style.height = '';
    }
    setSingleActiveViewDom(commitViewName);
    syncViewCanvases();
    syncSliders(false);
    notifyViewChange(commitViewName);
  }

  function switchView(targetViewName, opts = {}) {
    const viewName = routeOrder[targetViewName] !== undefined ? targetViewName : 'home';
    const scrollTarget = opts.scrollTarget || '';
    const animate = opts.animate !== false;
    const pushHash = opts.pushHash !== false;
    const scrollToWorkspace = Boolean(opts.scrollToWorkspace);
    const targetViewEl = document.getElementById(`view-${viewName}`);
    if (!targetViewEl) return;

    if (activeSlide) {
      finalizeActiveSlide(currentView);
    }

    const prevView = currentView;
    const isSameView = viewName === prevView;

    if (pushHash) {
      const nextHash = scrollTarget ? `#${scrollTarget}` : routeHashes[viewName];
      if (window.location.hash !== nextHash && window.history && typeof window.history.pushState === 'function') {
        window.history.pushState(null, '', nextHash);
      }
    }

    if (isSameView) {
      updateNavHighlight(viewName);
      syncDockAndPager(viewName, false);
      notifyViewChange(viewName);
      scrollTargetSection(scrollTarget, scrollToWorkspace);
      return;
    }

    const oldViewEl = document.getElementById(`view-${prevView}`);
    const isForward = (routeOrder[viewName] ?? 0) >= (routeOrder[prevView] ?? 0);
    currentView = viewName;

    const canSlide =
      animate &&
      Boolean(stageEl) &&
      Boolean(oldViewEl) &&
      !isMotionPaused &&
      !prefersReducedMotion() &&
      typeof requestAnimationFrame === 'function';

    if (!canSlide) {
      setSingleActiveViewDom(viewName);
      if (animate && !isMotionPaused && !prefersReducedMotion()) {
        targetViewEl.classList.add('animate-children');
        targetViewEl.classList.add(isForward ? 'is-entering-forward' : 'is-entering-backward');
      } else {
        views.forEach(v => v.classList.remove('animate-children'));
      }
      updateNavHighlight(viewName);
      syncDockAndPager(viewName, animate);
      syncViewCanvases();
      notifyViewChange(viewName);
      scrollTargetSection(scrollTarget, scrollToWorkspace);
      return;
    }

    const startHeight = Math.ceil(stageEl.getBoundingClientRect().height);
    if (startHeight > 0) {
      stageEl.style.height = `${startHeight}px`;
    }
    stageEl.classList.add('is-sliding');

    views.forEach(v => {
      if (v !== oldViewEl && v !== targetViewEl) {
        v.classList.add('inactive');
        v.classList.remove('is-sliding-layer', 'is-leaving', 'is-entering', 'is-entering-forward', 'is-entering-backward', 'animate-children');
        v.style.transition = '';
        v.style.transform = '';
        v.style.opacity = '';
        v.style.zIndex = '';
        v.setAttribute('aria-hidden', 'true');
        v.setAttribute('inert', 'inert');
      }
    });

    oldViewEl.classList.remove('inactive', 'is-entering', 'is-entering-forward', 'is-entering-backward', 'animate-children');
    oldViewEl.classList.add('is-sliding-layer', 'is-leaving');
    oldViewEl.setAttribute('aria-hidden', 'true');
    oldViewEl.setAttribute('inert', 'inert');
    oldViewEl.style.zIndex = '1';
    oldViewEl.style.transition = 'none';
    oldViewEl.style.transform = 'translate3d(0, 0, 0)';
    oldViewEl.style.opacity = '1';

    targetViewEl.classList.remove('inactive', 'is-leaving', 'is-entering', 'is-entering-forward', 'is-entering-backward', 'animate-children');
    targetViewEl.classList.add('is-sliding-layer');
    targetViewEl.setAttribute('aria-hidden', 'false');
    targetViewEl.removeAttribute('inert');
    targetViewEl.style.zIndex = '2';
    targetViewEl.style.transition = 'none';
    targetViewEl.style.transform = isForward ? 'translate3d(100%, 0, 0)' : 'translate3d(-100%, 0, 0)';
    targetViewEl.style.opacity = '0.32';

    const targetHeight = Math.ceil(targetViewEl.getBoundingClientRect().height) || targetViewEl.offsetHeight;

    updateNavHighlight(viewName);
    syncDockAndPager(viewName, true);
    notifyViewChange(viewName);
    syncViewCanvases();
    scrollTargetSection(scrollTarget, scrollToWorkspace);

    // Commit initial offscreen coordinates before triggering GPU slide
    void targetViewEl.offsetWidth;

    const slideState = {
      rafId: 0,
      timerId: 0,
      targetEl: targetViewEl,
      onTransitionEnd: null
    };
    activeSlide = slideState;

    const slideTransition = 'transform 0.48s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.38s cubic-bezier(0.22, 1, 0.36, 1)';

    slideState.onTransitionEnd = (e) => {
      if (e.target !== targetViewEl || e.propertyName !== 'transform') return;
      if (activeSlide === slideState) finalizeActiveSlide(viewName);
    };
    targetViewEl.addEventListener('transitionend', slideState.onTransitionEnd);

    slideState.rafId = requestAnimationFrame(() => {
      if (activeSlide !== slideState) return;
      slideState.rafId = 0;

      oldViewEl.style.transition = slideTransition;
      targetViewEl.style.transition = slideTransition;
      targetViewEl.classList.add('animate-children');

      oldViewEl.style.transform = isForward ? 'translate3d(-100%, 0, 0)' : 'translate3d(100%, 0, 0)';
      oldViewEl.style.opacity = '0';
      targetViewEl.style.transform = 'translate3d(0, 0, 0)';
      targetViewEl.style.opacity = '1';

      if (stageEl && targetHeight > 0) {
        stageEl.style.height = `${targetHeight}px`;
      }

      slideState.timerId = setTimeout(() => {
        if (activeSlide === slideState) finalizeActiveSlide(viewName);
      }, 560);
    });
  }

  // Click delegation for tab buttons, header nav, portal cards, footer links, and contact CTAs
  document.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

    const trigger = e.target && typeof e.target.closest === 'function'
      ? e.target.closest('[data-route]')
      : null;
    if (!trigger) return;

    e.preventDefault();
    const targetRoute = trigger.getAttribute('data-route') || 'home';
    const scrollTarget = trigger.getAttribute('data-scroll-target') || '';
    const isWorkspaceTab = trigger.classList.contains('workspace-tab');
    const isBrand = trigger.classList.contains('brand');

    const drawer = document.getElementById('mobile-drawer');
    if (drawer && drawer.classList.contains('is-open')) {
      const closeBtn = document.getElementById('mobile-menu-close-btn');
      if (closeBtn) closeBtn.click();
    }

    if (isBrand) {
      switchView('home', { pushHash: true, animate: true, scrollToWorkspace: false });
      if (typeof window.scrollTo === 'function') window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    switchView(targetRoute, {
      scrollTarget,
      pushHash: true,
      animate: true,
      scrollToWorkspace: !isWorkspaceTab && !scrollTarget
    });

    if (isWorkspaceTab && typeof trigger.scrollIntoView === 'function') {
      try {
        trigger.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
      } catch (_) {}
    }
  });

  // Sequential Prev / Next Pager Buttons
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      const r = prevBtn.getAttribute('data-target-route') || 'contact';
      switchView(r, { pushHash: true, animate: true, scrollToWorkspace: true });
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      const r = nextBtn.getAttribute('data-target-route') || 'systems';
      switchView(r, { pushHash: true, animate: true, scrollToWorkspace: true });
    });
  }

  // WAI-ARIA Tablist Keyboard Navigation (ArrowLeft / ArrowRight / Home / End)
  if (workspaceTablist) {
    workspaceTablist.addEventListener('keydown', (e) => {
      const activeTab = document.activeElement;
      const idx = Array.from(workspaceTabs).indexOf(activeTab);
      if (idx === -1) return;

      let nextIdx = -1;
      if (e.key === 'ArrowRight') nextIdx = (idx + 1) % workspaceTabs.length;
      else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + workspaceTabs.length) % workspaceTabs.length;
      else if (e.key === 'Home') nextIdx = 0;
      else if (e.key === 'End') nextIdx = workspaceTabs.length - 1;

      if (nextIdx >= 0) {
        e.preventDefault();
        const nextTab = workspaceTabs[nextIdx];
        nextTab.focus();
        switchView(nextTab.getAttribute('data-route'), { pushHash: true, animate: true, scrollToWorkspace: false });
      }
    });
  }

  const backTopBtn = document.getElementById('back-to-top-btn');
  if (backTopBtn) {
    backTopBtn.addEventListener('click', (e) => {
      e.preventDefault();
      if (typeof window.scrollTo === 'function') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }

  function applyHashFromLocation(animate) {
    const raw = (window.location.hash || '').replace(/^#/, '').toLowerCase();
    const targetRoute = hashAliases[raw] || 'home';
    const topLevelHashes = ['home', 'systems', 'laser-mower', 'mower', 'trials', 'about', 'contact'];
    const isSubSection = Boolean(raw && !topLevelHashes.includes(raw));
    const scrollTarget = isSubSection ? raw : '';
    const shouldScrollWorkspace = Boolean(raw && raw !== 'home');
    switchView(targetRoute, {
      scrollTarget,
      pushHash: false,
      animate,
      scrollToWorkspace: shouldScrollWorkspace && !scrollTarget
    });
  }

  syncDockAndPager('home', false);
  notifyViewChange('home');

  if (typeof window.addEventListener === 'function') {
    window.addEventListener('resize', () => syncSliders(false), { passive: true });
    window.addEventListener('hashchange', () => applyHashFromLocation(true));
  }
  if (document.fonts && document.fonts.ready && typeof document.fonts.ready.then === 'function') {
    document.fonts.ready.then(() => syncSliders(false));
  }
  if (window.location.hash) {
    applyHashFromLocation(false);
  }
}

/**
 * Light (Default) / Dark Theme Toggle
 */
function initThemeToggle() {
  if (typeof document === 'undefined' || !document.documentElement) return;
  const STORAGE_KEY = 'kashbot-theme';
  const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  const toggleButtons = Array.from(document.querySelectorAll('[data-theme-toggle]'));

  function getStoredTheme() {
    try {
      const val = window.localStorage ? window.localStorage.getItem(STORAGE_KEY) : null;
      return val === 'dark' || val === 'light' ? val : 'light';
    } catch (_) {
      return 'light';
    }
  }

  function applyTheme(theme, persist) {
    const normalized = theme === 'dark' ? 'dark' : 'light';
    if (colorSchemeMeta) colorSchemeMeta.setAttribute('content', normalized);
    document.documentElement.setAttribute('data-theme', normalized);
    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', normalized === 'dark' ? '#0B100D' : '#F4F6F1');
    }
    toggleButtons.forEach((btn) => {
      btn.setAttribute('aria-pressed', normalized === 'dark' ? 'true' : 'false');
    });
    if (persist) {
      try {
        if (window.localStorage) window.localStorage.setItem(STORAGE_KEY, normalized);
      } catch (_) {}
    }
  }

  applyTheme(getStoredTheme(), false);

  toggleButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next, true);
    });
  });

  if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
    window.addEventListener('storage', (e) => {
      if (e.key === STORAGE_KEY) {
        applyTheme(e.newValue === 'dark' ? 'dark' : 'light', false);
      }
    });
  }
}

// Global DOM Initialization
if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', () => {
    initThemeToggle();
    initBootSequence();
    initSpaRouter();
    initMotionToggle();
    initHeroLidarCanvas();
    initPageHeroCanvas();
    initSprayDriftCanvas();
    initMowerSimulator();
    initHeroTelemetry();
    initAirosBlueprint();
    initVectorGallery();
    initLaserMower();
    initSorrelTabs();
    initSorrelFilters();
    initItemToggles();
    initVisionModes();
    initTrialLightbox();
    initLifecycle();
    initImpactSlider();
    initFormSwitcher();
    initInquiryForm();
    initMobileNav();
    initFloatingFabAutoHide();
    initInteractiveEffects();
    initTargetingCursor();
    initHeaderScroll();
  });
}
