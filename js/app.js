/**
 * KASHBOT AGRI SYSTEMS — ALPINE FIELD-ENGINEERING APPLICATION LOGIC
 * Accessible, zero-dependency ES6 interactivity & kinetic telemetry engine
 * Supports Motion Pause/Play, Hero LiDAR Canvas, AIROS Blueprint Targeting SVG,
 * Catalog View Transitions, Pipeline Progress Rail, Impact Console & Web3Forms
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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

let isMotionPaused = false;
let lidarAnimationControl = null;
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
  // Based on empirical trial data: 255 Liters of chemical wastage avoided per acre per season
  const chemicalSavedLiters = Math.round(numericAcres * 255);
  // Machine hours saved: ~8 hours saved per acre across full season
  const fuelSavedHours = Math.round(numericAcres * 8);
  const reductionPercent = 85;

  return {
    chemicalSavedLiters,
    fuelSavedHours,
    reductionPercent
  };
}

/**
 * Formats a number with comma separators (e.g. 3,825)
 */
function formatNumber(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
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
 * AIROS First-Visit Boot Sequence Intro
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
    }, 500);
  }

  lines.forEach((line, idx) => {
    timers.push(setTimeout(() => {
      if (logEl && !exited) {
        logEl.textContent += (idx > 0 ? '\n' : '') + line;
      }
    }, idx * 220));
  });

  timers.push(setTimeout(finishExit, 1150));

  if (typeof window !== 'undefined') {
    window.addEventListener('keydown', finishExit, { once: true });
    window.addEventListener('pointerdown', finishExit, { once: true });
    window.addEventListener('wheel', finishExit, { once: true, passive: true });
  }
}

/**
 * Hero Headline Telemetry Decode Effect
 */
function initHeadlineDecode() {
  if (typeof document === 'undefined' || typeof requestAnimationFrame !== 'function') return;
  const span = document.querySelector('.hero-title .highlight');
  if (!span) return;

  const targetText = span.textContent || 'High-Altitude';
  if (isMotionPaused || prefersReducedMotion()) return;

  const upperGlyphs = 'ABCDEFGHJKLMNPRSTUVWXYZ0123456789';
  const lowerGlyphs = 'abcdefghjklmnprstuvwxyz0123456789';
  const startDelay = document.documentElement && document.documentElement.classList.contains('is-booting') ? 1350 : 250;

  setTimeout(() => {
    if (isMotionPaused || prefersReducedMotion()) {
      span.textContent = targetText;
      span.removeAttribute('aria-hidden');
      return;
    }

    span.setAttribute('aria-hidden', 'true');
    const duration = 550;
    const t0 = performance.now();

    function tick(now) {
      if (isMotionPaused || prefersReducedMotion()) {
        span.textContent = targetText;
        span.removeAttribute('aria-hidden');
        return;
      }

      const progress = Math.min((now - t0) / duration, 1);
      const lockedCount = Math.floor(progress * targetText.length);
      let out = '';

      for (let i = 0; i < targetText.length; i++) {
        const ch = targetText[i];
        if (ch === '-' || i < lockedCount) {
          out += ch;
        } else {
          const pool = (ch >= 'A' && ch <= 'Z') ? upperGlyphs : lowerGlyphs;
          out += pool[Math.floor(Math.random() * pool.length)];
        }
      }

      span.textContent = out;

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        span.textContent = targetText;
        span.removeAttribute('aria-hidden');
      }
    }

    requestAnimationFrame(tick);
  }, startDelay);
}

/**
 * Synchronize Field Camera Vision Mode across #trials grid and #trial-lightbox
 */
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

/**
 * Field Trial Camera Vision Modes (RGB / NDVI / Thermal with View Transition Sweep)
 */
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

/**
 * Hero LiDAR Point-Cloud & Alpine Topographic Sweep Canvas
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
  let pointerX = 0.72;
  let pointerY = 0.45;

  // Deterministic orchard canopy & terrain points
  const points = Array.from({ length: 46 }, (_, i) => ({
    xNorm: ((i * 37) % 100) / 100,
    yNorm: ((i * 53 + 11) % 100) / 100,
    radius: 1.3 + (i % 3) * 0.7,
    isTarget: i % 9 === 0
  }));

  function resize() {
    const rect = canvas.getBoundingClientRect ? canvas.getBoundingClientRect() : { width: 1200, height: 700 };
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(rect.width || 800, 320);
    height = Math.max(rect.height || 600, 320);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawFrame() {
    ctx.clearRect(0, 0, width, height);

    const originX = width * pointerX;
    const originY = height * pointerY;
    const maxRadius = Math.hypot(width, height) * 0.55;

    // Subtle Alpine Topographic Wave Contours
    ctx.lineWidth = 1;
    for (let ring = 0; ring < 4; ring++) {
      const yBase = height * (0.28 + ring * 0.16);
      ctx.beginPath();
      for (let x = 0; x <= width; x += 28) {
        const wave = Math.sin(x * 0.0055 + angle * 0.8 + ring * 1.1) * 14 +
          Math.cos(x * 0.011 - angle * 0.4) * 7;
        if (x === 0) ctx.moveTo(x, yBase + wave);
        else ctx.lineTo(x, yBase + wave);
      }
      ctx.strokeStyle = `rgba(74, 222, 128, ${0.045 + ring * 0.012})`;
      ctx.stroke();
    }

    // LiDAR Sweep Cone
    const sweepWidth = 0.42;
    const grad = ctx.createRadialGradient(originX, originY, 0, originX, originY, maxRadius);
    grad.addColorStop(0, 'rgba(74, 222, 128, 0.12)');
    grad.addColorStop(0.55, 'rgba(42, 111, 78, 0.06)');
    grad.addColorStop(1, 'rgba(11, 16, 13, 0)');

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
    ctx.strokeStyle = 'rgba(74, 222, 128, 0.22)';
    ctx.stroke();

    // Orchard Point Cloud Blips illuminated by Sweep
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
        ? `rgba(217, 78, 40, ${0.22 + lit * 0.65})`
        : `rgba(74, 222, 128, ${0.12 + lit * 0.55})`;
      ctx.fill();
    });
  }

  function tick() {
    if (isMotionPaused || !isVisible || !isElementInActiveView(canvas) || (typeof document !== 'undefined' && document.hidden)) {
      rafId = null;
      return;
    }
    angle = (angle + 0.009) % (Math.PI * 2);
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

  const homeViewEl = typeof canvas.closest === 'function' ? canvas.closest('.spa-view') : null;
  lidarAnimationControl = {
    start: () => {
      if (isElementInActiveView(canvas)) {
        isVisible = true;
        start();
      }
    },
    stop,
    resize: () => {
      resize();
      drawFrame();
    },
    viewEl: homeViewEl
  };
  registerAnimationController(lidarAnimationControl);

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
    }, 3400);
  }

  if (isMotionPaused || prefersReducedMotion() || typeof requestAnimationFrame !== 'function') return;

  const counters = document.querySelectorAll('[data-count-to]');
  counters.forEach(el => {
    const target = parseFloat(el.getAttribute('data-count-to'));
    const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
    const pad = parseInt(el.getAttribute('data-pad') || '0', 10);
    if (Number.isNaN(target)) return;

    const duration = 550;
    const startTime = performance.now();

    function frame(now) {
      const p = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = target * eased;
      let text = decimals > 0 ? val.toFixed(decimals) : Math.round(val).toString();
      if (pad > 0) text = text.padStart(pad, '0');
      el.textContent = text;
      if (p < 1) requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
  });
}

/**
 * Initialize Interactive AIROS Hardware Blueprint Hotspots & Targeting SVG
 */
function initAirosBlueprint() {
  const hotspotBtns = document.querySelectorAll('[data-hotspot]');
  const codeEl = document.getElementById('hotspot-code');
  const titleEl = document.getElementById('hotspot-title');
  const badgeEl = document.getElementById('hotspot-badge');
  const descEl = document.getElementById('hotspot-desc');
  const specsEl = document.getElementById('hotspot-specs');
  const leaderLine = document.getElementById('blueprint-leader-line');
  const reticle = document.getElementById('blueprint-reticle');
  const readoutBox = document.querySelector('.blueprint-readout');

  if (!hotspotBtns.length || !titleEl) return;

  function selectSubsystem(key) {
    const data = AIROS_SUBSYSTEMS[key];
    if (!data) return;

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

  hotspotBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-hotspot');
      selectSubsystem(key);
    });
  });
}

/**
 * Initialize Category Tabs (with View Transitions)
 * Supports switching between panels (All, Robotics, Machinery, Spraying, Laser, R&D)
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

/**
 * Initialize Field Filter Chips (with View Transitions)
 */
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

/**
 * Initialize Expandable Tech Specification Drawers
 */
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
 * Initialize 5-Stage Engineering Lifecycle Interactive Nodes & Progress Rail
 */
function initLifecycle() {
  const stepNodes = document.querySelectorAll('.step-node');
  const railFill = document.getElementById('pipeline-rail-fill');
  if (!stepNodes.length) return;

  function activateNode(targetNode) {
    let activeIdx = 0;
    stepNodes.forEach((n, idx) => {
      const isActive = n === targetNode;
      n.classList.toggle('active', isActive);
      n.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      if (isActive) activeIdx = idx;
    });

    if (railFill && railFill.style) {
      const progress = ((activeIdx + 1) / stepNodes.length).toFixed(2);
      railFill.style.setProperty('--pipeline-progress', progress);
    }
  }

  stepNodes.forEach(node => {
    node.addEventListener('click', () => activateNode(node));
    node.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activateNode(node);
      }
    });
  });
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
 * Initialize Dual-Mode Inquiry Form Switcher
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

/**
 * Generate formatted WhatsApp URL for one-tap inquiry
 */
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

/**
 * Escape HTML characters to prevent XSS in dynamic DOM insertions
 */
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
 * Initialize Form Submission Handler
 */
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
      if (emailInput) {
        emailInput.setAttribute('aria-invalid', 'true');
      }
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
        headers: {
          'Accept': 'application/json'
        }
      });

      const data = await response.json();

      if (response.ok && data.success) {
        form.reset();
        [nameInput, emailInput, phoneInput, messageInput].forEach(el => {
          if (el) el.removeAttribute('aria-invalid');
        });
        const growerBtn = document.getElementById('mode-grower-btn');
        if (growerBtn && typeof growerBtn.click === 'function') {
          growerBtn.click();
        }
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

/**
 * Initialize Mobile Navigation Drawer
 */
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

  if (openBtn) {
    openBtn.addEventListener('click', openDrawer);
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', closeDrawer);
  }

  drawerLinks.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });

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
        const rx = ((relY - 0.5) * -8).toFixed(2);
        const ry = ((relX - 0.5) * 8).toFixed(2);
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

/**
 * Precision Targeting Reticle Cursor (Fine Pointer Only, Non-Invasive)
 */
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
      e.target.closest('a, button, [role="button"], .hotspot-btn, .tab, .chip');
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

/**
 * Progressive Enhancement IntersectionObserver Scroll Reveal Fallback
 */
function initScrollRevealFallback() {
  if (
    typeof window === 'undefined' ||
    typeof CSS === 'undefined' ||
    typeof CSS.supports !== 'function' ||
    typeof IntersectionObserver !== 'function' ||
    prefersReducedMotion()
  ) {
    return;
  }

  if (CSS.supports('(animation-timeline: view()) and (animation-range: entry)')) {
    return;
  }

  if (document.documentElement) {
    document.documentElement.classList.add('js-reveal-fallback');
  }

  const targets = document.querySelectorAll('.reveal-on-scroll');
  if (!targets.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  targets.forEach(el => observer.observe(el));
}

/**
 * Initialize Header Scroll State & ScrollSpy
 */
function initHeaderScroll() {
  const header = document.getElementById('site-header');
  if (!header || typeof window === 'undefined') return;

  window.addEventListener('scroll', () => {
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  }, { passive: true });
}

function initScrollSpy() {
  const contactSection = document.getElementById('contact');
  const homeView = document.getElementById('view-home');
  const navLinks = document.querySelectorAll('.site-header .nav-link');

  if (!contactSection || !homeView || !navLinks.length || typeof window === 'undefined') return;

  window.addEventListener('scroll', () => {
    if (homeView.classList.contains('inactive')) return;
    const scrollPos = window.scrollY + 180;
    const top = contactSection.offsetTop;
    const inContact = scrollPos >= top && scrollPos < top + contactSection.offsetHeight;

    navLinks.forEach(link => {
      const target = link.getAttribute('data-scroll-target');
      const route = link.getAttribute('data-route');
      if (target === 'contact') {
        link.classList.toggle('active', inContact);
      } else if (route === 'home') {
        link.classList.toggle('active', !inContact);
      } else {
        link.classList.remove('active');
      }
    });
  }, { passive: true });
}

/**
 * Feature-detect discrete display transitions (guards Firefox allow-discrete quirk)
 */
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

/**
 * Native <dialog> Full-Screen Field Trial Photo Lightbox
 */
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
    dialog.addEventListener('pointerdown', (e) => {
      pressedOutside = outside(e);
    });
    dialog.addEventListener('pointerup', (e) => {
      if (pressedOutside && outside(e)) {
        closeTopLayer(dialog);
      }
    });
  }
}

/**
 * Auto-hide floating WhatsApp CTA when Contact or Footer is visible
 */
function initFloatingFabAutoHide() {
  if (typeof IntersectionObserver !== 'function' || typeof document === 'undefined') return;

  const fab = document.querySelector('.floating-whatsapp-btn');
  const contactSection = document.getElementById('contact');
  const footer = document.querySelector('.site-footer');
  const dockTargets = [contactSection, footer].filter(Boolean);

  if (!fab || !dockTargets.length) return;

  const activeDockSections = new Set();
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        activeDockSections.add(entry.target);
      } else {
        activeDockSections.delete(entry.target);
      }
    });
    fab.classList.toggle('is-docked', activeDockSections.size > 0);
  }, { threshold: 0.08 });

  dockTargets.forEach(target => observer.observe(target));
}

/**
 * Interactive Autonomous Grass-Cutting & Laser-Weeding Mower Showcase
 */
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
 * Sub-Page Hero Canvas Engines (constellation | laser-grid | topography)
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
  const hero = canvas.closest('.page-hero');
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

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width || 960;
    height = rect.height || 340;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawConstellation() {
    ctx.clearRect(0, 0, width, height);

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
          const alpha = (1 - dist / 175) * 0.24;
          ctx.beginPath();
          ctx.moveTo(ax, ay);
          ctx.lineTo(bx, by);
          ctx.strokeStyle = `rgba(74, 222, 128, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.stroke();

          if ((i + j) % 7 === 0) {
            const p = (t * 0.45 + (i * 0.13)) % 1;
            const px = ax + (bx - ax) * p;
            const py = ay + (by - ay) * p;
            ctx.beginPath();
            ctx.arc(px, py, 2, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(158, 245, 192, 0.85)';
            ctx.fill();
          }
        }
      }

      const nearPointer = Math.hypot(pointerX - ax, pointerY - ay) < 120;
      ctx.beginPath();
      ctx.arc(ax, ay, a.label ? 3.5 : 2, 0, Math.PI * 2);
      ctx.fillStyle = nearPointer ? '#FF8A6B' : 'rgba(74, 222, 128, 0.72)';
      ctx.fill();

      if (a.label) {
        ctx.font = '600 10px "JetBrains Mono", monospace';
        ctx.fillStyle = 'rgba(245, 246, 242, 0.42)';
        ctx.fillText(a.label, ax + 7, ay + 3);
      }
    }
  }

  function drawLaserGrid() {
    ctx.clearRect(0, 0, width, height);
    const originX = width * 0.78;
    const originY = 24;
    const activeIdx = Math.floor((t * 0.9) % laserTargets.length);
    const target = laserTargets[activeIdx];
    const tx = target.xNorm * width;
    const ty = target.yNorm * height;

    const sweepAngle = Math.sin(t * 1.1) * 0.35 + Math.PI * 0.58;
    ctx.beginPath();
    ctx.moveTo(originX, originY);
    ctx.arc(originX, originY, Math.max(width, height) * 0.65, sweepAngle - 0.12, sweepAngle + 0.12);
    ctx.closePath();
    ctx.fillStyle = 'rgba(74, 222, 128, 0.04)';
    ctx.fill();

    laserTargets.forEach((pt, idx) => {
      const px = pt.xNorm * width;
      const py = pt.yNorm * height;
      const locked = idx === activeIdx;
      const ringR = locked ? 10 + Math.sin(t * 8) * 3 : 8;
      ctx.beginPath();
      ctx.arc(px, py, ringR, 0, Math.PI * 2);
      ctx.strokeStyle = locked ? 'rgba(255, 107, 74, 0.9)' : 'rgba(74, 222, 128, 0.25)';
      ctx.lineWidth = locked ? 1.5 : 1;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(px, py, 3, 0, Math.PI * 2);
      ctx.fillStyle = locked ? '#FF6B4A' : 'rgba(74, 222, 128, 0.45)';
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
    ctx.strokeStyle = 'rgba(255, 226, 214, 0.9)';
    ctx.lineWidth = 1.1;
    ctx.stroke();
  }

  function drawTopography() {
    ctx.clearRect(0, 0, width, height);
    const layers = 6;
    for (let l = 0; l < layers; l++) {
      ctx.beginPath();
      const baseY = height * (0.34 + l * 0.11);
      for (let x = 0; x <= width; x += 18) {
        const y = baseY +
          Math.sin(x * 0.008 + t * (0.45 + l * 0.08) + l * 1.1) * (16 + l * 2) +
          Math.cos(x * 0.015 - t * 0.35 + l) * 8;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = l % 2 === 0 ? 'rgba(74, 222, 128, 0.22)' : 'rgba(159, 174, 163, 0.14)';
      ctx.lineWidth = 1.4;
      ctx.stroke();
    }

    ridgeBeacons.forEach((b, idx) => {
      const bx = b.xNorm * width;
      const by = b.yNorm * height;
      const pulse = ((t * 0.7 + idx * 0.33) % 1);
      ctx.beginPath();
      ctx.arc(bx, by, 4 + pulse * 14, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(74, 222, 128, ${(1 - pulse) * 0.5})`;
      ctx.lineWidth = 1.2;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(bx, by, 3, 0, Math.PI * 2);
      ctx.fillStyle = '#4ADE80';
      ctx.fill();

      ctx.font = '600 10px "JetBrains Mono", monospace';
      ctx.fillStyle = 'rgba(245, 246, 242, 0.45)';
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

    // Top lane: Conventional continuous blast (excess drift everywhere)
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

    // Bottom lane: Kashbot AIROS fires ONLY over detected tree canopies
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

    // Divider line
    ctx.beginPath();
    ctx.moveTo(0, height * 0.5);
    ctx.lineTo(width, height * 0.5);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Draw canopy silhouettes on both lanes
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

    // Draw moving sprayer nodes
    [laneTopY, laneBotY].forEach((ly, idx) => {
      const firing = idx === 0 || inCanopy(headNorm);
      if (idx === 1 && firing) {
        ctx.beginPath();
        ctx.arc(hx, ly, 14, -0.5, 0.5);
        ctx.strokeStyle = 'rgba(74, 222, 128, 0.75)';
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.rect(hx - 6, ly - 5, 12, 10);
      ctx.fillStyle = idx === 0 ? 'rgba(255, 255, 255, 0.75)' : (firing ? '#4ADE80' : '#4B584E');
      ctx.fill();
    });

    // Update & render spray droplets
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

  let roverX = 0.2; // Normalized 0.08 .. 0.92
  let roverDir = 1;
  const blades = [];
  const weeds = [];
  const particles = [];

  function createGrass() {
    blades.length = 0;
    const count = 64;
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

    time += 0.04;
    roverX += roverDir * 0.0028;
    if (roverX > 0.88) {
      roverX = 0.88;
      roverDir = -1;
    } else if (roverX < 0.12) {
      roverX = 0.12;
      roverDir = 1;
    }

    const deckXNorm = roverX + roverDir * 0.048;
    const groundY = height * 0.84;

    // Front rotary deck cuts tall grass & emits green clippings
    if (cutEnabled) {
      blades.forEach(b => {
        if (!b.cut && Math.abs(b.xNorm - deckXNorm) < 0.032) {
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

    // Rear/underbody galvo laser targets nearest living weed within optical bay range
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
        activeTarget.health -= 0.055;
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
    const chassisW = Math.min(148, width * 0.28);
    const chassisH = 44;
    const wheelR = 14;
    const deckX = rx + roverDir * (chassisW * 0.28);
    const visionX = rx + roverDir * (chassisW * 0.04);
    const laserOriginX = rx - roverDir * (chassisW * 0.16);
    const laserOriginY = groundY - 46;

    // Subtle CAD grid background
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.035)';
    ctx.lineWidth = 1;
    for (let gx = 0; gx < width; gx += 40) {
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, groundY);
      ctx.stroke();
    }

    // Soil line
    ctx.beginPath();
    ctx.moveTo(12, groundY);
    ctx.lineTo(width - 12, groundY);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Grass blades
    blades.forEach(b => {
      const bx = b.xNorm * width;
      const sway = Math.sin(time + b.phase) * (b.cut ? 1 : 3);
      ctx.beginPath();
      ctx.moveTo(bx - 2, groundY);
      ctx.quadraticCurveTo(bx + sway, groundY - b.currentH, bx + 2, groundY);
      ctx.strokeStyle = b.cut ? 'rgba(74, 222, 128, 0.52)' : 'rgba(86, 168, 118, 0.86)';
      ctx.lineWidth = b.cut ? 1.4 : 1.8;
      ctx.stroke();
    });

    // Weeds + thermal burn lock rings + laser beam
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

      // Broadleaf weed silhouette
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
      ctx.fillStyle = 'rgba(74, 222, 128, 0.13)';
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
      ctx.ellipse(deckX, groundY - 15, 22, 4, 0, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(74, 222, 128, 0.7)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      const bladeSpan = Math.cos(time * 9) * 20;
      ctx.beginPath();
      ctx.moveTo(deckX - bladeSpan, groundY - 15);
      ctx.lineTo(deckX + bladeSpan, groundY - 15);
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
      ctx.roundRect(rx - chassisW * 0.5, groundY - chassisH - 22, chassisW, chassisH, 8);
    } else {
      ctx.rect(rx - chassisW * 0.5, groundY - chassisH - 22, chassisW, chassisH);
    }
    ctx.fill();
    ctx.stroke();

    // Lidar / RTK mast
    const mastX = rx + roverDir * (chassisW * 0.12);
    ctx.beginPath();
    ctx.moveTo(mastX, groundY - chassisH - 22);
    ctx.lineTo(mastX, groundY - chassisH - 42);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(mastX, groundY - chassisH - 45, 4, 0, Math.PI * 2);
    ctx.fillStyle = '#4ADE80';
    ctx.fill();

    // Label on chassis
    ctx.font = '700 9px "JetBrains Mono", monospace';
    ctx.fillStyle = '#4ADE80';
    ctx.textAlign = 'center';
    ctx.fillText('AIROS-M // ACTIVE', rx, groundY - chassisH - 2);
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

    // Particles (grass clippings & thermal laser embers)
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
 * Single-URL Multi-View SPA Router with State Caching & Same-Document Directional Transitions
 */
function initSpaRouter() {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;
  const views = document.querySelectorAll('.spa-view[data-view]');
  if (!views.length) return;

  const routeOrder = { home: 0, systems: 1, mower: 2, about: 3 };
  const hashAliases = {
    '': 'home',
    home: 'home',
    hero: 'home',
    overview: 'home',
    'airos-blueprint': 'home',
    trials: 'home',
    impact: 'home',
    incubation: 'home',
    contact: 'home',
    systems: 'systems',
    technologies: 'systems',
    'motion-schematic': 'systems',
    'laser-mower': 'mower',
    mower: 'mower',
    'mower-architecture': 'mower',
    about: 'about',
    lifecycle: 'about',
    'about-incubation': 'about'
  };
  const titles = {
    home: 'Kashbot Agri Systems — Alpine Precision Agricultural Robotics',
    systems: 'Systems & Research Portfolio — Kashbot Agri Systems',
    mower: 'Grass-Cutting & Laser-Weeding Mower (R&D) — Kashbot Agri Systems',
    about: 'About, Pipeline & JKCIP/SKIEE Incubation — Kashbot Agri Systems'
  };
  const routeHashes = {
    home: '#home',
    systems: '#systems',
    mower: '#laser-mower',
    about: '#about'
  };

  let currentView = 'home';
  const navLinks = document.querySelectorAll('.site-header .nav-link');

  function updateNavHighlight(viewName, scrollTarget) {
    navLinks.forEach(link => {
      const route = link.getAttribute('data-route');
      const target = link.getAttribute('data-scroll-target');
      const isMatch = scrollTarget === 'contact'
        ? target === 'contact'
        : route === viewName && !target;
      link.classList.toggle('active', isMatch);
      if (isMatch) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  }

  function finishFocusAndScroll(targetViewEl, scrollTarget, shouldFocus) {
    if (scrollTarget) {
      const el = document.getElementById(scrollTarget);
      if (el && typeof el.scrollIntoView === 'function') {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    if (shouldFocus && targetViewEl && typeof targetViewEl.focus === 'function') {
      targetViewEl.focus({ preventScroll: true });
    }
  }

  function switchView(targetViewName, opts = {}) {
    const viewName = routeOrder[targetViewName] !== undefined ? targetViewName : 'home';
    const scrollTarget = opts.scrollTarget || '';
    const animate = opts.animate !== false;
    const pushHash = opts.pushHash !== false;
    const isSameView = viewName === currentView;
    const targetViewEl = document.getElementById(`view-${viewName}`);
    if (!targetViewEl) return;

    if (pushHash) {
      const nextHash = scrollTarget ? `#${scrollTarget}` : routeHashes[viewName];
      if (window.location.hash !== nextHash && window.history && typeof window.history.pushState === 'function') {
        window.history.pushState(null, '', nextHash);
      }
    }

    if (isSameView) {
      updateNavHighlight(viewName, scrollTarget);
      if (scrollTarget) {
        finishFocusAndScroll(targetViewEl, scrollTarget, false);
      } else if (typeof window.scrollTo === 'function') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const direction = (routeOrder[viewName] ?? 0) >= (routeOrder[currentView] ?? 0) ? 'forward' : 'backward';
    currentView = viewName;

    const applyDom = () => {
      views.forEach(v => {
        const match = v.getAttribute('data-view') === viewName;
        v.classList.toggle('inactive', !match);
        v.classList.remove('is-entering');
        v.setAttribute('aria-hidden', match ? 'false' : 'true');
        if (match) v.removeAttribute('inert');
        else v.setAttribute('inert', 'inert');
      });

      updateNavHighlight(viewName, scrollTarget);
      if (titles[viewName]) document.title = titles[viewName];

      // Replay staggered header entrance inside the newly visible view
      targetViewEl.querySelectorAll('.page-stagger').forEach(el => {
        el.style.animation = 'none';
        void el.offsetWidth;
        el.style.animation = '';
      });

      if (!scrollTarget && typeof window.scrollTo === 'function') {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }

      syncViewCanvases();
    };

    const canTransition =
      animate &&
      typeof document.startViewTransition === 'function' &&
      !isMotionPaused &&
      !prefersReducedMotion();

    if (canTransition) {
      let transition = null;
      try {
        transition = document.startViewTransition({
          update: applyDom,
          types: [direction]
        });
      } catch (_) {
        transition = document.startViewTransition(applyDom);
      }
      if (transition && transition.finished && typeof transition.finished.finally === 'function') {
        transition.finished.finally(() => {
          syncViewCanvases();
          finishFocusAndScroll(targetViewEl, scrollTarget, true);
        });
      } else {
        finishFocusAndScroll(targetViewEl, scrollTarget, true);
      }
    } else {
      applyDom();
      if (animate && !isMotionPaused && !prefersReducedMotion()) {
        targetViewEl.classList.add('is-entering');
      }
      finishFocusAndScroll(targetViewEl, scrollTarget, true);
    }
  }

  document.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const link = e.target && typeof e.target.closest === 'function' ? e.target.closest('a[data-route]') : null;
    if (!link) return;

    e.preventDefault();
    const targetRoute = link.getAttribute('data-route') || 'home';
    const scrollTarget = link.getAttribute('data-scroll-target') || '';

    const drawer = document.getElementById('mobile-drawer');
    if (drawer && drawer.classList.contains('is-open')) {
      const closeBtn = document.getElementById('mobile-menu-close-btn');
      if (closeBtn) closeBtn.click();
    }

    switchView(targetRoute, { scrollTarget, pushHash: true, animate: true });
  });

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
    const isSubSection = raw && raw !== 'home' && raw !== 'systems' && raw !== 'laser-mower' && raw !== 'mower' && raw !== 'about';
    const scrollTarget = isSubSection ? raw : '';
    switchView(targetRoute, { scrollTarget, pushHash: false, animate });
  }

  window.addEventListener('hashchange', () => applyHashFromLocation(true));
  if (window.location.hash) {
    applyHashFromLocation(false);
  }
}

/**
 * Light (Default) / Dark Theme Toggle with <meta name="color-scheme"> + localStorage sync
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
    if (colorSchemeMeta) {
      colorSchemeMeta.setAttribute('content', normalized);
    }
    document.documentElement.setAttribute('data-theme', normalized);
    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', normalized === 'dark' ? '#0B100D' : '#F5F6F2');
    }
    toggleButtons.forEach((btn) => {
      btn.setAttribute('aria-pressed', normalized === 'dark' ? 'true' : 'false');
    });
    if (persist) {
      try {
        if (window.localStorage) {
          window.localStorage.setItem(STORAGE_KEY, normalized);
        }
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
    initHeadlineDecode();
    initHeroTelemetry();
    initAirosBlueprint();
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
    initScrollRevealFallback();
    initHeaderScroll();
    initScrollSpy();
  });
}
