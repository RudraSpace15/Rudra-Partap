/**
 * ==========================================================================
 * Rudra Partap — Multi-Page Futuristic Portfolio Script (script.js)
 * Stack: Pure Vanilla JavaScript (ES Module) + GSAP (loaded via CDN)
 * Compatibility: VS Code Live Server, Vite dev server, and static hosting.
 *
 * Pure constants and helper functions are exported at the top so unit tests
 * can import and verify them in Node without a browser DOM.
 * ==========================================================================
 */

/* --------------------------------------------------------------------------
   1. SHARED CONSTANTS & STRUCTURED PORTFOLIO DATA
   -------------------------------------------------------------------------- */

export const INTRO_STORAGE_KEY = 'rp_intro_seen_v1';
export const INTRO_SKIP_ONCE_KEY = 'rp_intro_skip_once_v1';
export const SFX_STORAGE_KEY = 'rp_sound_sfx_v1';

export const INTRO_ROLE_TEXT =
  'Data Science Enthusiast | Python Developer | AI/ML Explorer';

export const TYPING_TITLES = [
  'Aspiring Data Scientist',
  'Python Developer',
  'AI/ML Enthusiast',
  'BCA Student at LPU',
];

export const OWNER_NAME = 'Rudra Partap';
export const OWNER_EMAIL = 'rudrapartaap37@gmail.com';
export const OWNER_PHONE = '8837853243';
export const OWNER_GITHUB = 'https://github.com/RudraSpace15';
export const OWNER_LINKEDIN = 'https://www.linkedin.com/in/rudra-partap';

export const PROJECTS = {
  fitcoach: {
    id: 'fitcoach',
    meta: '01 · Web Application',
    title: 'FitCoach – Fitness Coaching App',
    image: './assets/fitcoach.png',
    imageAlt:
      'Minimalist obsidian black futuristic fitness coaching studio with glowing crimson heartbeat waveform and geometric dumbbell representing FitCoach',
    summary:
      'A React-based fitness coaching web application built to help users explore workouts, organize training routines, and stay consistent with their fitness goals through a clean, responsive interface.',
    points: [
      'Component-based workout interface built with React for smooth navigation across desktop and mobile devices.',
      'Distraction-free dark layout focused on browsing exercises and structuring daily fitness sessions clearly.',
      'Modular frontend architecture designed for straightforward expansion with new training plans and features.',
    ],
    stack: 'React · JavaScript · HTML · CSS · Responsive UI',
    note: 'Source code is publicly available on GitHub; a hosted live preview URL can be linked once deployed.',
    githubUrl: 'https://github.com/RudraSpace15/FitCoach-React',
    githubHint: 'https://github.com/RudraSpace15/FitCoach-React',
    demoUrl: null,
    demoHint: 'https://fitcoach-demo.example',
  },
  messmate: {
    id: 'messmate',
    meta: '02 · Crowd Analytics Concept',
    title: 'MessMate – Real-Time Crowd Monitoring',
    image: './assets/project2.png',
    imageAlt:
      'Isometric architectural cutaway of a dining hall with glowing red crowd density contour lines representing MessMate',
    summary:
      'A real-time crowd monitoring concept designed to help university students check mess occupancy before heading to meals, reducing peak-hour queues and balancing dining hall traffic.',
    points: [
      'Models peak vs. off-peak dining intervals to surface occupancy status before students leave their hostel or classroom.',
      'Uses data visualization principles to communicate crowd levels and estimated wait pressure at a single glance.',
      'Designed around everyday campus life to help distribute footfall more smoothly across meal windows.',
    ],
    stack: 'Python · Data Analysis · Data Visualization · Web UI',
    note: 'Concept & prototype showcase. Public repository and live demo URLs will be linked once finalized.',
    githubUrl: null,
    githubHint: 'https://github.com/RudraSpace15/messmate',
    demoUrl: null,
    demoHint: 'https://messmate-demo.example',
  },
  stayease: {
    id: 'stayease',
    meta: '03 · Web Application',
    title: 'StayEase – Hotel Booking Website',
    image: './assets/project3.png',
    imageAlt:
      'Minimalist dark boutique hotel pavilion illuminated with dramatic crimson lights reflecting across a pool for StayEase',
    summary:
      'A hotel room booking and management website built to streamline browsing available rooms, comparing stay details, and organizing reservations through a clean, responsive interface.',
    points: [
      'Structured room catalog displaying room categories, amenities, and pricing clearly across desktop and mobile viewports.',
      'Guided reservation and management flow designed to keep booking steps predictable and easy to follow.',
      'Implemented with clean, responsive frontend layouts focused on readable typography and intuitive navigation.',
    ],
    stack: 'HTML · CSS · JavaScript · Responsive UI',
    note: 'Source code is publicly available on GitHub; a hosted live preview URL can be linked once deployed.',
    githubUrl:
      'https://github.com/RudraSpace15/StayEase-Hotel-Room-booking-Management-System',
    githubHint:
      'https://github.com/RudraSpace15/StayEase-Hotel-Room-booking-Management-System',
    demoUrl: null,
    demoHint: 'https://stayease-demo.example',
  },
};

export const CERTIFICATIONS = [
  {
    id: 'acmegrade-training',
    index: '01',
    group: 'acmegrade',
    type: 'Training Completion',
    organization: 'Acmegrade',
    title: 'Data Science – Training Completion',
    date: '7 July 2026 – 7 August 2026',
    reference: 'Certificate ID: AGC26070138',
    file: './assets/certificates/acmegrade-training.png',
    downloadName: 'acmegrade-training.png',
    alt: 'Acmegrade Certificate of Training Completion in Data Science awarded to Rudra Partap for 7 July 2026 to 7 August 2026',
  },
  {
    id: 'acmegrade-internship',
    index: '02',
    group: 'acmegrade',
    type: 'Internship Certification',
    organization: 'Acmegrade',
    title: 'Data Science – Internship',
    date: '7 July 2026 – 7 September 2026',
    reference: 'Certificate ID: AGI26070048',
    file: './assets/certificates/acmegrade-internship.png',
    downloadName: 'acmegrade-internship.png',
    alt: 'Acmegrade Internship Certification in Data Science awarded to Rudra Partap for 7 July 2026 to 7 September 2026',
  },
  {
    id: 'infosys-pyspark',
    index: '03',
    group: 'infosys',
    type: 'Course Completion',
    organization: 'Infosys Springboard',
    title: 'PySpark',
    date: '12 April 2026',
    reference: 'QR-verifiable via verify.onwingspan.com',
    file: './assets/certificates/infosys-pyspark.png',
    downloadName: 'infosys-pyspark.png',
    alt: 'Infosys Springboard Course Completion Certificate for PySpark awarded to Rudra Partap on 12 April 2026',
  },
  {
    id: 'infosys-machine-learning',
    index: '04',
    group: 'infosys',
    type: 'Course Completion',
    organization: 'Infosys Springboard',
    title: 'Explore Machine Learning Using Python',
    date: '30 March 2026',
    reference: 'QR-verifiable via verify.onwingspan.com',
    file: './assets/certificates/infosys-machine-learning.png',
    downloadName: 'infosys-machine-learning.png',
    alt: 'Infosys Springboard Course Completion Certificate for Explore Machine Learning Using Python awarded to Rudra Partap on 30 March 2026',
  },
  {
    id: 'infosys-iot',
    index: '05',
    group: 'infosys',
    type: 'Course Completion',
    organization: 'Infosys Springboard',
    title: 'IoT Edge Computing and IoT Analytics',
    date: '8 March 2026',
    reference: 'QR-verifiable via verify.onwingspan.com',
    file: './assets/certificates/infosys-iot.png',
    downloadName: 'infosys-iot.png',
    alt: 'Infosys Springboard Course Completion Certificate for IoT Edge Computing and IoT Analytics awarded to Rudra Partap on 8 March 2026',
  },
  {
    id: 'infosys-data-science',
    index: '06',
    group: 'infosys',
    type: 'Course Completion',
    organization: 'Infosys Springboard',
    title: 'Data Science',
    date: '8 March 2026',
    reference: 'QR-verifiable via verify.onwingspan.com',
    file: './assets/certificates/infosys-data-science.png',
    downloadName: 'infosys-data-science.png',
    alt: 'Infosys Springboard Course Completion Certificate for Data Science awarded to Rudra Partap on 8 March 2026',
  },
  {
    id: 'be10x-ai-workshop',
    index: '07',
    group: 'be10x',
    type: 'Workshop Completion',
    organization: 'be10X',
    title: 'AI Tools and ChatGPT Workshop',
    date: '12 July 2026',
    reference: 'be10X Verified · QR-verifiable',
    file: './assets/certificates/be10x-ai-workshop.png',
    downloadName: 'be10x-ai-workshop.png',
    alt: 'be10X Certificate of Completion for AI Tools and ChatGPT Workshop awarded to Rudra Partap on 12 July 2026',
  },
];

export const MESSAGE_MAX_LENGTH = 1500;
const SCRAMBLE_GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_#';

/* --------------------------------------------------------------------------
   2. PURE, UNIT-TESTABLE HELPER FUNCTIONS
   -------------------------------------------------------------------------- */

/**
 * Produces one deterministic frame of a left-to-right cyber text-decode effect.
 * Spaces stay intact and progress >= 1 always returns the exact target string.
 */
export function computeScrambleFrame(target, progress, seed = 0) {
  const text = String(target ?? '');
  const clamped = Math.max(0, Math.min(1, Number(progress) || 0));
  if (clamped >= 1) return text;

  const lockedCount = Math.floor(clamped * text.length);
  let out = '';
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (i < lockedCount || ch === ' ') {
      out += ch;
    } else {
      const idx = Math.abs((i * 17 + seed * 7 + text.charCodeAt(i)) % SCRAMBLE_GLYPHS.length);
      out += SCRAMBLE_GLYPHS[idx];
    }
  }
  return out;
}

/**
 * Returns true when a URL pathname points to the portfolio homepage.
 */
export function isHomePathname(pathname = '/') {
  const path = String(pathname || '/').trim() || '/';
  return path === '/' || path.endsWith('/') || /(?:^|\/)index\.html$/i.test(path);
}

/**
 * Decides whether the cinematic intro should play on index.html.
 * Mirrors the pre-paint inline script in index.html <head>:
 * plays on fresh visits and full reloads, skips one-shot internal navigation
 * returning from inner pages or browser back/forward, and always honors
 * explicit ?intro=1 replay (or ?skip-intro=1 / ?autostart=1 bypass).
 */
export function shouldPlayIntro({
  search = '',
  skipOnce = false,
  navType = 'navigate',
  reducedMotion = false,
} = {}) {
  const params = new URLSearchParams(search);
  const forceIntro = params.get('intro') === '1';
  const skipIntro =
    params.get('skip-intro') === '1' || params.get('autostart') === '1';

  if (skipIntro) {
    return false;
  }
  if (forceIntro) {
    return true;
  }
  if (reducedMotion || skipOnce || navType === 'back_forward') {
    return false;
  }
  return true;
}

/**
 * Validates the contact form fields without faking submission.
 */
export function validateContactForm(fields = {}) {
  const name = String(fields.name ?? '').trim();
  const email = String(fields.email ?? '').trim();
  const subject = String(fields.subject ?? '').trim();
  const message = String(fields.message ?? '').trim();

  const errors = {};

  if (name.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!emailPattern.test(email)) {
    errors.email = 'Please enter a valid email address (for example, you@company.com).';
  }

  if (subject.length < 3) {
    errors.subject = 'Please add a short subject (at least 3 characters).';
  }

  if (message.length < 10) {
    errors.message = 'Please write a brief message (at least 10 characters).';
  } else if (message.length > MESSAGE_MAX_LENGTH) {
    errors.message = `Message must be ${MESSAGE_MAX_LENGTH} characters or fewer.`;
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    values: { name, email, subject, message },
  };
}

/**
 * Builds a properly encoded mailto: URI from validated contact form values.
 */
export function buildMailtoHref(values, recipient = OWNER_EMAIL) {
  const subject = `[Portfolio] ${values.subject}`;
  const body = [
    `Hi ${OWNER_NAME},`,
    '',
    values.message,
    '',
    '---',
    `From: ${values.name}`,
    `Reply-To: ${values.email}`,
  ].join('\n');

  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/**
 * Formats a clean plain-text email draft ready to copy to the clipboard.
 */
export function formatCopyableMessage(values, recipient = OWNER_EMAIL) {
  return [
    `To: ${recipient}`,
    `Subject: [Portfolio] ${values.subject}`,
    `From: ${values.name} <${values.email}>`,
    '',
    values.message,
  ].join('\n');
}

const SOUND_PROFILES = {
  primary: { freq: 520, endFreq: 780, duration: 0.11, type: 'triangle', gain: 0.12, secondFreq: 1040 },
  nav: { freq: 420, endFreq: 610, duration: 0.085, type: 'sine', gain: 0.085, secondFreq: 0 },
  filter: { freq: 680, endFreq: 860, duration: 0.06, type: 'sine', gain: 0.08, secondFreq: 0 },
  toggle: { freq: 340, endFreq: 510, duration: 0.07, type: 'square', gain: 0.045, secondFreq: 0 },
  close: { freq: 480, endFreq: 240, duration: 0.09, type: 'sine', gain: 0.075, secondFreq: 0 },
  input: { freq: 300, endFreq: 360, duration: 0.04, type: 'sine', gain: 0.05, secondFreq: 0 },
  hover: { freq: 760, endFreq: 820, duration: 0.028, type: 'sine', gain: 0.022, secondFreq: 0 },
  tap: { freq: 260, endFreq: 380, duration: 0.052, type: 'triangle', gain: 0.055, secondFreq: 0 },
};

/**
 * Returns the synthesized Web Audio parameters for a given interaction kind.
 */
export function getSoundProfile(kind) {
  return SOUND_PROFILES[kind] || SOUND_PROFILES.tap;
}

/**
 * Maps an element descriptor to a subtle tactile sound category.
 */
export function classifySoundTarget({
  tagName = '',
  className = '',
  type = '',
  hasDataOpen = false,
  hasDataFilter = false,
  hasDataClose = false,
  hasDataToggle = false,
  isInput = false,
  isHref = false,
} = {}) {
  const tag = String(tagName).toLowerCase();
  const cls = String(className);
  const inputType = String(type).toLowerCase();

  if (hasDataClose || cls.includes('dialog-close')) return 'close';
  if (hasDataToggle || cls.includes('sfx-toggle') || cls.includes('menu-toggle') || cls.includes('intro-ctrl-btn') || cls.includes('back-to-top')) {
    return 'toggle';
  }
  if (hasDataFilter || cls.includes('filter-btn')) return 'filter';
  if (
    hasDataOpen ||
    cls.includes('btn-primary') ||
    cls.includes('intro-enter-btn') ||
    cls.includes('btn-header-cta') ||
    inputType === 'submit'
  ) {
    return 'primary';
  }
  if (isInput || tag === 'input' || tag === 'textarea' || tag === 'select') return 'input';
  if (
    isHref ||
    tag === 'a' ||
    cls.includes('nav-link') ||
    cls.includes('directory-card') ||
    cls.includes('footer-link') ||
    cls.includes('btn-secondary') ||
    cls.includes('btn-ghost') ||
    cls.includes('icon-link')
  ) {
    return 'nav';
  }
  if (tag === 'button') return 'primary';
  return 'tap';
}

/**
 * Computes the next step in the hero typewriter cycle.
 */
export function getNextTypingState(state, titles = TYPING_TITLES) {
  const list = titles.length > 0 ? titles : [''];
  const titleIndex = ((state.titleIndex % list.length) + list.length) % list.length;
  const fullText = list[titleIndex];

  if (!state.isDeleting) {
    const nextLength = Math.min(state.charIndex + 1, fullText.length);
    const completed = nextLength === fullText.length;
    return {
      titleIndex,
      charIndex: nextLength,
      isDeleting: completed,
      text: fullText.slice(0, nextLength),
      delay: completed ? 2100 : 64,
    };
  }

  const nextLength = Math.max(state.charIndex - 1, 0);
  if (nextLength === 0) {
    return {
      titleIndex: (titleIndex + 1) % list.length,
      charIndex: 0,
      isDeleting: false,
      text: '',
      delay: 360,
    };
  }

  return {
    titleIndex,
    charIndex: nextLength,
    isDeleting: true,
    text: fullText.slice(0, nextLength),
    delay: 34,
  };
}

/**
 * Computes subtle bounded 3D card tilt and spotlight coordinates.
 */
export function computeCardTilt({
  clientX,
  clientY,
  rect,
  maxTilt = 4.5,
}) {
  if (!rect || rect.width <= 0 || rect.height <= 0) {
    return { rotateX: 0, rotateY: 0, spotX: 50, spotY: 50 };
  }

  const clamp01 = (n) => Math.max(0, Math.min(1, n));
  const normX = clamp01((clientX - rect.left) / rect.width);
  const normY = clamp01((clientY - rect.top) / rect.height);

  const rotateY = Number(((normX - 0.5) * 2 * maxTilt).toFixed(2));
  const rotateX = Number(((0.5 - normY) * 2 * maxTilt).toFixed(2));
  const spotX = Number((normX * 100).toFixed(1));
  const spotY = Number((normY * 100).toFixed(1));

  return { rotateX, rotateY, spotX, spotY };
}

/**
 * Computes normalized vertical scroll progress in [0, 1].
 */
export function computeScrollProgress(scrollY, scrollHeight, innerHeight) {
  const maxScroll = scrollHeight - innerHeight;
  if (maxScroll <= 0) {
    return 0;
  }
  return Math.max(0, Math.min(1, scrollY / maxScroll));
}

/**
 * Returns whether the back-to-top button should be visible.
 */
export function shouldShowBackToTop(scrollY, threshold = 420) {
  return scrollY >= threshold;
}

/**
 * Checks whether a skill card matches the active category filter.
 */
export function matchesFilter(itemCategory, activeFilter) {
  if (!activeFilter || activeFilter === 'all') {
    return true;
  }
  return itemCategory === activeFilter;
}

/**
 * Returns the copyright year (never below the portfolio launch year 2026).
 */
export function getCopyrightYear(date = new Date()) {
  const year = typeof date?.getFullYear === 'function' ? date.getFullYear() : 2026;
  return Math.max(2026, year);
}

/* --------------------------------------------------------------------------
   3. BROWSER RUNTIME HELPERS
   -------------------------------------------------------------------------- */

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

function hasFinePointer() {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(pointer: fine) and (hover: hover)').matches
  );
}

function getGsap() {
  return typeof window !== 'undefined' && window.gsap ? window.gsap : null;
}

function createToastController() {
  const toastEl = document.getElementById('toast');
  let hideTimer = null;

  return function showToast(message, duration = 3200) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    if (hideTimer) window.clearTimeout(hideTimer);
    hideTimer = window.setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, duration);
  };
}

async function copyTextToClipboard(text) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to execCommand fallback
    }
  }

  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    area.style.pointerEvents = 'none';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

/* --------------------------------------------------------------------------
   4. SUBTLE WEB AUDIO SYNTHESIZER FOR CINEMATIC INTRO (MUTED BY DEFAULT)
   -------------------------------------------------------------------------- */

function createIntroAudio() {
  let ctx = null;
  let master = null;
  let droneOscA = null;
  let droneOscB = null;
  let enabled = false;

  function ensureContext() {
    if (ctx) return ctx;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    try {
      ctx = new AudioCtx();
      master = ctx.createGain();
      master.gain.value = 0;
      master.connect(ctx.destination);
      return ctx;
    } catch {
      return null;
    }
  }

  function startDrone() {
    const audioCtx = ensureContext();
    if (!audioCtx || !master || droneOscA) return;

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 190;
    filter.Q.value = 2.2;
    filter.connect(master);

    const oscA = audioCtx.createOscillator();
    oscA.type = 'sine';
    oscA.frequency.value = 55; // A1 obsidian sub-bass

    const oscB = audioCtx.createOscillator();
    oscB.type = 'sawtooth';
    oscB.frequency.value = 110; // A2 harmonic edge

    const gainB = audioCtx.createGain();
    gainB.gain.value = 0.09;

    oscA.connect(filter);
    oscB.connect(gainB);
    gainB.connect(filter);

    oscA.start();
    oscB.start();
    droneOscA = oscA;
    droneOscB = oscB;
  }

  function setEnabled(next) {
    enabled = Boolean(next);
    const audioCtx = ensureContext();
    if (!audioCtx || !master) return false;

    const now = audioCtx.currentTime;
    if (enabled) {
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }
      startDrone();
      master.gain.cancelScheduledValues(now);
      master.gain.setTargetAtTime(0.08, now, 0.25);
      playChime(523.25, 0.22);
    } else {
      master.gain.cancelScheduledValues(now);
      master.gain.setTargetAtTime(0, now, 0.14);
    }
    return enabled;
  }

  function playChime(freq = 587.33, duration = 0.45) {
    if (!enabled || !ctx || !master) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.015, now + duration);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.28, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(master);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch {
      // Ignore Web Audio transient errors
    }
  }

  function playWhoosh() {
    if (!enabled || !ctx || !master) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(92, now);
      osc.frequency.exponentialRampToValueAtTime(240, now + 0.45);

      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(180, now);
      filter.frequency.exponentialRampToValueAtTime(1400, now + 0.48);
      filter.Q.value = 1.8;

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.32, now + 0.12);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.56);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(master);
      osc.start(now);
      osc.stop(now + 0.58);
    } catch {
      // Ignore Web Audio transient errors
    }
  }

  function stop() {
    enabled = false;
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      if (master) {
        master.gain.cancelScheduledValues(now);
        master.gain.setTargetAtTime(0, now, 0.1);
      }
      const oldCtx = ctx;
      ctx = null;
      master = null;
      droneOscA = null;
      droneOscB = null;
      window.setTimeout(() => {
        oldCtx.close().catch(() => {});
      }, 280);
    } catch {
      // Ignore cleanup errors
    }
  }

  return {
    isEnabled: () => enabled,
    setEnabled,
    playChime,
    playWhoosh,
    stop,
  };
}

/* --------------------------------------------------------------------------
   4B. GLOBAL INTERACTIVE TOUCH SOUND ENGINE (Every tap, click & hover)
   -------------------------------------------------------------------------- */

function initGlobalTouchSound(showToast) {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return { isEnabled: () => false, setEnabled: () => false };

  let enabled = true;
  try {
    enabled = window.localStorage.getItem(SFX_STORAGE_KEY) !== '0';
  } catch {
    enabled = true;
  }

  let ctx = null;
  let lastPlayAt = 0;
  let lastHoverAt = 0;
  let lastHoverTarget = null;
  let lastTouchKeyAt = 0;

  // Mount a compact floating sound toggle opposite the back-to-top button
  let toggleBtn = document.getElementById('sfx-toggle');
  if (!toggleBtn) {
    toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.id = 'sfx-toggle';
    toggleBtn.className = 'sfx-toggle';
    toggleBtn.setAttribute('aria-label', 'Toggle touch sound effects');
    toggleBtn.setAttribute('data-sfx-toggle', '');
    toggleBtn.innerHTML =
      '<svg class="icon-sfx-on" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />' +
      '<path d="M15.54 8.46a5 5 0 0 1 0 7.07" />' +
      '<path d="M19.07 4.93a10 10 0 0 1 0 14.14" />' +
      '</svg>' +
      '<svg class="icon-sfx-off" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />' +
      '<line x1="23" y1="9" x2="17" y2="15" />' +
      '<line x1="17" y1="9" x2="23" y2="15" />' +
      '</svg>';
    document.body.appendChild(toggleBtn);
  }

  function syncToggleUi() {
    if (!toggleBtn) return;
    toggleBtn.setAttribute('aria-pressed', String(enabled));
    toggleBtn.setAttribute(
      'title',
      enabled ? 'Touch sounds on (click to mute)' : 'Touch sounds off (click to enable)'
    );
  }

  function ensureContext() {
    if (ctx) {
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      return ctx;
    }
    try {
      ctx = new AudioCtx();
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      return ctx;
    } catch {
      return null;
    }
  }

  function playTone(kind, force = false) {
    if (!enabled && !force) return;
    const nowMs = performance.now();
    const minGap = kind === 'hover' ? 75 : 42;
    if (!force && nowMs - lastPlayAt < minGap) return;
    lastPlayAt = nowMs;

    const audioCtx = ensureContext();
    if (!audioCtx) return;

    try {
      const profile = getSoundProfile(kind);
      const t0 = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      const filter = audioCtx.createBiquadFilter();

      osc.type = profile.type;
      osc.frequency.setValueAtTime(profile.freq, t0);
      if (profile.endFreq && profile.endFreq !== profile.freq) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, profile.endFreq), t0 + profile.duration);
      }

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(kind === 'hover' ? 2200 : 3200, t0);

      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(profile.gain, t0 + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + profile.duration);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(t0);
      osc.stop(t0 + profile.duration + 0.02);

      if (profile.secondFreq > 0) {
        const osc2 = audioCtx.createOscillator();
        const gain2 = audioCtx.createGain();
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(profile.secondFreq, t0 + 0.022);
        gain2.gain.setValueAtTime(0.0001, t0 + 0.022);
        gain2.gain.linearRampToValueAtTime(profile.gain * 0.48, t0 + 0.032);
        gain2.gain.exponentialRampToValueAtTime(0.0001, t0 + profile.duration + 0.045);
        osc2.connect(gain2);
        gain2.connect(audioCtx.destination);
        osc2.start(t0 + 0.022);
        osc2.stop(t0 + profile.duration + 0.06);
      }
    } catch {
      // Ignore transient Web Audio scheduling errors
    }
  }

  function spawnTouchSpark(x, y) {
    if (prefersReducedMotion() || !Number.isFinite(x) || !Number.isFinite(y)) return;
    const spark = document.createElement('span');
    spark.className = 'touch-spark';
    spark.setAttribute('aria-hidden', 'true');
    spark.style.left = `${Math.round(x)}px`;
    spark.style.top = `${Math.round(y)}px`;
    document.body.appendChild(spark);
    const cleanup = () => spark.remove();
    spark.addEventListener('animationend', cleanup, { once: true });
    window.setTimeout(cleanup, 420);
  }

  function classifyElement(rawTarget) {
    const el = rawTarget instanceof Element ? rawTarget : null;
    if (!el) return 'tap';
    const interactive =
      el.closest('a, button, input, textarea, select, [role="button"], .directory-card, .filter-btn') ||
      el;
    return classifySoundTarget({
      tagName: interactive.tagName,
      className: typeof interactive.className === 'string' ? interactive.className : '',
      type: interactive.getAttribute('type') || '',
      hasDataOpen:
        interactive.hasAttribute('data-open-project') || interactive.hasAttribute('data-open-cert'),
      hasDataFilter:
        interactive.hasAttribute('data-filter') || interactive.hasAttribute('data-cert-filter'),
      hasDataClose: interactive.hasAttribute('data-close-dialog'),
      hasDataToggle:
        interactive.hasAttribute('data-sfx-toggle') || interactive.hasAttribute('data-replay-intro'),
      isInput: interactive.matches('input, textarea, select'),
      isHref: interactive.hasAttribute('href'),
    });
  }

  function setEnabled(next) {
    enabled = Boolean(next);
    try {
      window.localStorage.setItem(SFX_STORAGE_KEY, enabled ? '1' : '0');
    } catch {
      // Ignore storage restrictions
    }
    syncToggleUi();
    if (enabled) {
      playTone('toggle', true);
      if (showToast) showToast('Touch sounds enabled.');
    } else if (showToast) {
      showToast('Touch sounds muted.');
    }
    return enabled;
  }

  syncToggleUi();

  toggleBtn.addEventListener('click', (event) => {
    event.stopPropagation();
    setEnabled(!enabled);
  });

  // Play responsive sound on every touch/click across the entire page
  document.addEventListener(
    'pointerdown',
    (event) => {
      const target = event.target instanceof Element ? event.target : null;
      if (target && target.closest('#sfx-toggle')) return;
      const kind = classifyElement(target);
      playTone(kind);
      spawnTouchSpark(event.clientX, event.clientY);
    },
    { capture: true, passive: true }
  );

  // Play subtle hover ticks on desktop fine-pointer devices only
  if (window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.addEventListener(
      'pointerenter',
      (event) => {
        if (!enabled) return;
        const target = event.target instanceof Element ? event.target : null;
        if (!target) return;
        const interactive = target.closest(
          'a, button, .directory-card, .filter-btn, .skill-card, .project-card, .cert-card'
        );
        if (!interactive || interactive === lastHoverTarget) return;
        const nowMs = performance.now();
        if (nowMs - lastHoverAt < 90) return;
        lastHoverTarget = interactive;
        lastHoverAt = nowMs;
        playTone('hover');
      },
      { capture: true, passive: true }
    );
  }

  // Play soft tactile feedback for keyboard interactions as well
  document.addEventListener(
    'keydown',
    (event) => {
      if (!enabled || event.metaKey || event.ctrlKey || event.altKey) return;
      const nowMs = performance.now();
      if (nowMs - lastTouchKeyAt < 45) return;
      lastTouchKeyAt = nowMs;
      if (event.key === 'Enter' || event.key === ' ') {
        playTone(classifyElement(event.target));
      } else if (event.key === 'Escape') {
        playTone('close');
      } else if (
        event.target instanceof Element &&
        event.target.matches('input, textarea') &&
        event.key.length === 1
      ) {
        playTone('input');
      }
    },
    { capture: true, passive: true }
  );

  return {
    isEnabled: () => enabled,
    setEnabled,
    playTone,
  };
}

/* --------------------------------------------------------------------------
   5. INTRO 3D WARP-TUNNEL CANVAS (Lightweight, DPR-capped, auto-pausing)
   -------------------------------------------------------------------------- */

function createIntroCanvas(canvas) {
  if (!canvas) {
    return { start() {}, boost() {}, stop() {} };
  }
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return { start() {}, boost() {}, stop() {} };
  }

  const isCompact = () => window.innerWidth < 768;
  const PARTICLE_COUNT = isCompact() ? 52 : 84;
  const particles = [];
  let width = 0;
  let height = 0;
  let rafId = null;
  let running = false;
  let speed = 0.0082;
  let targetSpeed = 0.0082;
  let angle = 0;
  let lastTime = 0;

  function seedParticle(randomZ = true) {
    const roll = Math.random();
    return {
      x: (Math.random() - 0.5) * 2.35,
      y: (Math.random() - 0.5) * 2.35,
      z: randomZ ? 0.08 + Math.random() * 0.92 : 1,
      tone: roll > 0.8 ? 'white' : roll > 0.3 ? 'red' : 'crimson',
      size: 0.9 + Math.random() * 1.55,
    };
  }

  for (let i = 0; i < PARTICLE_COUNT; i += 1) {
    particles.push(seedParticle(true));
  }

  function resize() {
    const dpr = window.innerWidth < 768 ? 1 : Math.min(window.devicePixelRatio || 1, 1.25);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function draw(now) {
    if (!running) return;
    const minFrameMs = width < 768 ? 44 : 30;
    if (lastTime && now - lastTime < minFrameMs) {
      rafId = window.requestAnimationFrame(draw);
      return;
    }
    const dt = lastTime ? Math.min(now - lastTime, 56) : 16;
    lastTime = now;

    speed += (targetSpeed - speed) * 0.085;
    angle += dt * 0.00024;

    ctx.clearRect(0, 0, width, height);

    const cx = width * 0.5;
    const cy = height * 0.36;
    const maxR = Math.hypot(width, height) * 0.55;

    // Subtle receding 3D perspective crimson laser grid near bottom edge
    const horizonY = height * 0.68;
    const floorH = height - horizonY;
    const gridOffset = (now * 0.00038) % 1;
    ctx.lineWidth = 1;
    for (let i = 1; i <= 7; i += 1) {
      const t = (i - gridOffset) / 7;
      if (t <= 0) continue;
      const y = horizonY + t * t * floorH;
      const alpha = t * 0.14;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.strokeStyle = `rgba(255, 30, 56, ${alpha.toFixed(3)})`;
      ctx.stroke();
    }
    const cols = 14;
    for (let i = -cols; i <= cols; i += 1) {
      const spread = i / cols;
      const topX = cx + spread * width * 0.22;
      const botX = cx + spread * width * 1.45;
      const edgeFade = Math.max(0, 1 - Math.abs(spread) * 0.85);
      ctx.beginPath();
      ctx.moveTo(topX, horizonY);
      ctx.lineTo(botX, height);
      ctx.strokeStyle = `rgba(255, 30, 56, ${(0.095 * edgeFade).toFixed(3)})`;
      ctx.stroke();
    }

    // Expanding concentric crimson digital tunnel rings
    const ringCount = 6;
    for (let i = 0; i < ringCount; i += 1) {
      const progress = (i / ringCount + now * 0.00012) % 1;
      const radius = 72 + progress * progress * maxR;
      const alpha = Math.sin(progress * Math.PI) * 0.2;
      ctx.beginPath();
      const startA = angle * (i % 2 === 0 ? 1 : -0.8) + i * 0.9;
      ctx.arc(cx, cy, radius, startA, startA + Math.PI * 1.38);
      ctx.strokeStyle =
        i % 2 === 0
          ? `rgba(255, 30, 56, ${alpha.toFixed(3)})`
          : `rgba(255, 110, 128, ${(alpha * 0.78).toFixed(3)})`;
      ctx.lineWidth = i % 2 === 0 ? 1.2 : 0.9;
      ctx.stroke();
    }

    // Precision gyroscopic reticle compass ticks around the portal (softened above greeting copy)
    const reticleR = Math.max(120, Math.min(width, height) * 0.225);
    const ticks = 40;
    for (let i = 0; i < ticks; i += 1) {
      const theta = -angle * 0.55 + (i / ticks) * Math.PI * 2;
      const sinT = Math.sin(theta);
      const textFade = sinT > 0.48 ? Math.max(0, 1 - (sinT - 0.48) * 2.5) : 1;
      if (textFade <= 0.02) continue;
      const major = i % 5 === 0;
      const r0 = reticleR;
      const r1 = reticleR + (major ? 14 : 6);
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(theta) * r0, cy + Math.sin(theta) * r0);
      ctx.lineTo(cx + Math.cos(theta) * r1, cy + Math.sin(theta) * r1);
      ctx.strokeStyle = major
        ? `rgba(255, 92, 112, ${(0.34 * textFade).toFixed(3)})`
        : `rgba(255, 30, 56, ${(0.16 * textFade).toFixed(3)})`;
      ctx.lineWidth = major ? 1.4 : 0.9;
      ctx.stroke();
    }

    // Two orbiting glowing energy nodes
    for (let k = 0; k < 2; k += 1) {
      const theta = angle * (k === 0 ? 1.9 : -1.4) + k * Math.PI;
      const orbitR = reticleR + (k === 0 ? 32 : -18);
      const ox = cx + Math.cos(theta) * orbitR;
      const oy = cy + Math.sin(theta) * orbitR;
      ctx.beginPath();
      ctx.arc(ox, oy, 2.4, 0, Math.PI * 2);
      ctx.fillStyle = k === 0 ? 'rgba(255, 210, 216, 0.92)' : 'rgba(255, 42, 68, 0.88)';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(ox, oy, 8.5, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 30, 56, 0.18)';
      ctx.fill();
    }

    // Radial laser coordinate spokes
    const spokeCount = 12;
    ctx.lineWidth = 1;
    for (let i = 0; i < spokeCount; i += 1) {
      const theta = angle * 0.4 + (i / spokeCount) * Math.PI * 2;
      const inner = 124;
      const outer = maxR * 0.82;
      const grad = ctx.createLinearGradient(
        cx + Math.cos(theta) * inner,
        cy + Math.sin(theta) * inner,
        cx + Math.cos(theta) * outer,
        cy + Math.sin(theta) * outer
      );
      grad.addColorStop(0, 'rgba(255, 30, 56, 0)');
      grad.addColorStop(0.28, 'rgba(255, 30, 56, 0.085)');
      grad.addColorStop(1, 'rgba(184, 0, 31, 0)');
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(theta) * inner, cy + Math.sin(theta) * inner);
      ctx.lineTo(cx + Math.cos(theta) * outer, cy + Math.sin(theta) * outer);
      ctx.strokeStyle = grad;
      ctx.stroke();
    }

    // Projected 3D hyperspace warp streaks
    const step = speed * (dt / 16);
    for (let i = 0; i < particles.length; i += 1) {
      const p = particles[i];
      const prevZ = p.z;
      p.z -= step;

      if (p.z <= 0.04) {
        particles[i] = seedParticle(false);
        continue;
      }

      const sx = cx + (p.x / p.z) * (width * 0.4);
      const sy = cy + (p.y / p.z) * (height * 0.4);
      const px = cx + (p.x / prevZ) * (width * 0.4);
      const py = cy + (p.y / prevZ) * (height * 0.4);

      if (sx < -40 || sx > width + 40 || sy < -40 || sy > height + 40) {
        particles[i] = seedParticle(false);
        continue;
      }

      const depth = 1 - p.z;
      const alpha = Math.min(0.92, depth * 0.96);
      const color =
        p.tone === 'white'
          ? `rgba(255, 228, 232, ${(alpha * 0.9).toFixed(3)})`
          : p.tone === 'red'
            ? `rgba(255, 42, 68, ${alpha.toFixed(3)})`
            : `rgba(196, 0, 32, ${(alpha * 0.85).toFixed(3)})`;

      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(sx, sy);
      ctx.strokeStyle = color;
      ctx.lineWidth = p.size * (0.48 + depth * 1.25);
      ctx.stroke();
    }

    rafId = window.requestAnimationFrame(draw);
  }

  function handleVisibility() {
    if (!running) return;
    if (document.hidden) {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      lastTime = 0;
    } else if (!rafId) {
      rafId = window.requestAnimationFrame(draw);
    }
  }

  function start() {
    if (running) return;
    running = true;
    resize();
    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);
    lastTime = 0;
    rafId = window.requestAnimationFrame(draw);
  }

  function boost() {
    targetSpeed = 0.042;
  }

  function stop() {
    running = false;
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
    window.removeEventListener('resize', resize);
    document.removeEventListener('visibilitychange', handleVisibility);
  }

  return { start, boost, stop };
}

/* --------------------------------------------------------------------------
   6. CINEMATIC 4-SCENE INTRODUCTION CONTROLLER (index.html)
   -------------------------------------------------------------------------- */

function initCinematicIntro(onComplete) {
  const overlay = document.getElementById('intro-overlay');
  if (!overlay) {
    onComplete();
    return;
  }

  let skipOnce = document.documentElement.dataset.introSkipOnce === '1';
  if (!skipOnce) {
    try {
      if (sessionStorage.getItem(INTRO_SKIP_ONCE_KEY) === '1') {
        sessionStorage.removeItem(INTRO_SKIP_ONCE_KEY);
        skipOnce = true;
      }
      sessionStorage.removeItem(INTRO_STORAGE_KEY);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }
  delete document.documentElement.dataset.introSkipOnce;

  const navEntries =
    typeof window.performance?.getEntriesByType === 'function'
      ? window.performance.getEntriesByType('navigation')
      : [];
  const navType = navEntries && navEntries[0] ? navEntries[0].type : 'navigate';
  const reduced = prefersReducedMotion();
  const forceIntro = new URLSearchParams(window.location.search).get('intro') === '1';

  const play = shouldPlayIntro({
    search: window.location.search,
    skipOnce,
    navType,
    reducedMotion: reduced,
  });

  const shellElements = [
    document.getElementById('site-header'),
    document.getElementById('main-content'),
    document.querySelector('.site-footer'),
  ].filter(Boolean);

  function setShellHidden(hidden) {
    shellElements.forEach((el) => {
      if (hidden) {
        el.setAttribute('aria-hidden', 'true');
        el.setAttribute('inert', '');
      } else {
        el.removeAttribute('aria-hidden');
        el.removeAttribute('inert');
      }
    });
  }

  if (!play) {
    document.documentElement.classList.remove('intro-active', 'intro-forced');
    document.documentElement.classList.add('intro-dismissed');
    document.documentElement.dataset.introState = 'dismissed';
    overlay.setAttribute('hidden', '');
    setShellHidden(false);
    onComplete();
    return;
  }

  document.documentElement.classList.remove('intro-dismissed');
  document.documentElement.classList.add('intro-active');
  if (forceIntro) {
    document.documentElement.classList.add('intro-forced');
  }
  document.documentElement.dataset.introState = 'playing';
  overlay.removeAttribute('hidden');
  setShellHidden(true);

  const stage = document.getElementById('intro-stage');
  const portal = document.getElementById('intro-portal');
  const portalGlow = overlay.querySelector('.portal-glow');
  const rings = Array.from(overlay.querySelectorAll('.portal-ring'));
  const photoWrap = document.getElementById('intro-photo-wrap');
  const kicker = document.getElementById('intro-kicker');
  const welcome = document.getElementById('intro-welcome');
  const nameEl = document.getElementById('intro-name');
  const roleLine = document.getElementById('intro-role-line');
  const typedRoleEl = document.getElementById('intro-typed-role');
  const actionWrap = document.getElementById('intro-action-wrap');
  const enterBtn = document.getElementById('intro-enter-btn');
  const skipBtns = Array.from(overlay.querySelectorAll('[data-skip-intro]'));
  const soundBtn = document.getElementById('intro-sound-toggle');
  const soundLabel = document.getElementById('intro-sound-label');
  const iconSoundOff = soundBtn?.querySelector('.icon-sound-off');
  const iconSoundOn = soundBtn?.querySelector('.icon-sound-on');
  const progressFill = document.getElementById('intro-progress-fill');

  const introCanvas = createIntroCanvas(document.getElementById('intro-canvas'));
  const audio = createIntroAudio();
  const gsap = getGsap();

  if (!reduced) {
    introCanvas.start();
  }

  const timers = [];
  const intervals = [];
  let typingInterval = null;
  let timeline = null;
  let dismissed = false;
  let parallaxReady = false;

  function schedule(fn, ms) {
    const id = window.setTimeout(fn, ms);
    timers.push(id);
    return id;
  }

  function decodeElement(el, targetText, durationMs = 520) {
    if (!el || dismissed) return;
    const start = performance.now();
    let tickCount = 0;
    const id = window.setInterval(() => {
      if (dismissed) {
        window.clearInterval(id);
        return;
      }
      tickCount += 1;
      const progress = Math.min(1, (performance.now() - start) / durationMs);
      el.textContent = computeScrambleFrame(targetText, progress, tickCount);
      if (progress >= 1) {
        el.textContent = targetText;
        window.clearInterval(id);
      }
    }, 32);
    intervals.push(id);
  }

  function startRoleTyping() {
    if (!typedRoleEl || dismissed) return;
    typedRoleEl.textContent = '';
    let idx = 0;
    typingInterval = window.setInterval(() => {
      if (dismissed) {
        window.clearInterval(typingInterval);
        typingInterval = null;
        return;
      }
      idx += 1;
      typedRoleEl.textContent = INTRO_ROLE_TEXT.slice(0, idx);
      if (idx >= INTRO_ROLE_TEXT.length) {
        window.clearInterval(typingInterval);
        typingInterval = null;
      }
    }, 24);
  }

  function handleParallax(event) {
    if (dismissed || !parallaxReady || !portal || !photoWrap) return;
    const nx = (event.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
    const ny = (event.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    portal.style.transform = `translate3d(${(nx * 8).toFixed(1)}px, ${(ny * 6).toFixed(1)}px, 0)`;
    photoWrap.style.transform = `translate3d(${(nx * -3.5).toFixed(1)}px, ${(ny * -2.5).toFixed(1)}px, 0)`;
  }

  if (hasFinePointer()) {
    overlay.addEventListener('pointermove', handleParallax, { passive: true });
  }

  // Sound toggle (muted by default to respect browser autoplay policies)
  if (soundBtn) {
    soundBtn.addEventListener('click', () => {
      const next = !audio.isEnabled();
      const active = audio.setEnabled(next);
      soundBtn.setAttribute('aria-pressed', String(active));
      if (soundLabel) soundLabel.textContent = active ? 'Sound On' : 'Sound Off';
      if (iconSoundOff) iconSoundOff.hidden = active;
      if (iconSoundOn) iconSoundOn.hidden = !active;
    });
  }

  function finishDismiss() {
    introCanvas.stop();
    audio.stop();
    overlay.removeEventListener('pointermove', handleParallax);
    document.removeEventListener('keydown', handleKeyDown);
    document.documentElement.classList.remove('intro-active', 'intro-forced');
    document.documentElement.classList.add('intro-dismissed');
    document.documentElement.dataset.introState = 'dismissed';
    overlay.setAttribute('hidden', '');
    if (gsap) {
      gsap.set(overlay, { clearProps: 'transform,opacity' });
    } else {
      overlay.style.transform = '';
      overlay.style.opacity = '';
    }
    setShellHidden(false);

    // Strip ?intro=1 cleanly from URL without reload if present
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.has('intro')) {
        url.searchParams.delete('intro');
        window.history.replaceState({}, '', url.pathname + url.search + url.hash);
      }
    } catch {
      // Ignore history errors on file:// origins
    }

    onComplete();

    const main = document.getElementById('main-content');
    if (main && typeof main.focus === 'function') {
      main.focus({ preventScroll: true });
    }
  }

  function dismissIntro(instant = false) {
    if (dismissed) return;
    dismissed = true;

    timers.forEach((id) => window.clearTimeout(id));
    intervals.forEach((id) => window.clearInterval(id));
    if (kicker) kicker.textContent = 'HELLO, INTERNET!';
    if (welcome) welcome.textContent = 'WELCOME TO MY DIGITAL WORLD';
    if (nameEl) nameEl.textContent = 'RUDRA PARTAP';
    if (typingInterval) {
      window.clearInterval(typingInterval);
      typingInterval = null;
    }
    if (timeline) {
      timeline.kill();
      timeline = null;
    }

    introCanvas.boost();
    if (!instant && !reduced) {
      audio.playWhoosh();
    }

    if (reduced) {
      finishDismiss();
      return;
    }

    const duration = instant ? 0.18 : 0.42;
    if (gsap) {
      gsap.to(overlay, {
        scale: instant ? 1.02 : 1.09,
        opacity: 0,
        duration,
        ease: 'power3.inOut',
        onComplete: finishDismiss,
      });
    } else {
      overlay.style.transition = `opacity ${Math.round(duration * 1000)}ms ease, transform ${Math.round(duration * 1000)}ms ease`;
      overlay.style.opacity = '0';
      overlay.style.transform = instant ? 'scale(1.02)' : 'scale(1.09)';
      window.setTimeout(finishDismiss, Math.round(duration * 1000) + 16);
    }
  }

  function handleKeyDown(event) {
    if (event.key === 'Escape' && !dismissed) {
      dismissIntro(true);
    }
  }

  document.addEventListener('keydown', handleKeyDown);
  if (enterBtn) {
    enterBtn.addEventListener('click', () => dismissIntro(false));
  }
  skipBtns.forEach((btn) => {
    btn.addEventListener('click', () => dismissIntro(true));
  });

  // When explicitly replayed under reduced motion, reveal calmly without rapid animation
  if (reduced) {
    [portalGlow, ...rings, photoWrap, kicker, welcome, nameEl, roleLine, actionWrap].forEach((el) => {
      if (el) {
        el.style.opacity = '1';
        el.style.transform = 'none';
      }
    });
    if (typedRoleEl) typedRoleEl.textContent = INTRO_ROLE_TEXT;
    if (progressFill) progressFill.style.transform = 'scaleX(1)';
    document.documentElement.dataset.introState = 'ready';
    return;
  }

  // Execute the snappy 4-scene ~3.1s sequence with GSAP (or resilient CSS fallback)
  if (gsap) {
    timeline = gsap.timeline({
      onComplete: () => {
        if (!dismissed) {
          document.documentElement.dataset.introState = 'ready';
          audio.playChime(659.25, 0.42);
        }
      },
    });

    // Scene 1: Dark digital environment & circular portal zoom-in (0.0s - 0.85s)
    if (stage) {
      timeline.fromTo(
        stage,
        { scale: 0.93 },
        { scale: 1, duration: 1.15, ease: 'power2.out', clearProps: 'transform' },
        0
      );
    }
    if (progressFill) {
      timeline.fromTo(
        progressFill,
        { scaleX: 0 },
        { scaleX: 1, duration: 3.05, ease: 'none' },
        0
      );
    }
    if (portalGlow) {
      timeline.fromTo(
        portalGlow,
        { opacity: 0, scale: 0.36 },
        { opacity: 1, scale: 1, duration: 0.85, ease: 'power3.out' },
        0.06
      );
    }
    if (rings.length > 0) {
      timeline.fromTo(
        rings,
        { opacity: 0, scale: 0.28 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.78,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
        },
        0.1
      );
    }

    // Scene 2: Photo emergence with 3D scale-up & circular iris reveal (0.48s - 1.45s)
    if (photoWrap) {
      timeline.call(() => audio.playChime(440, 0.4), [], 0.48);
      timeline.fromTo(
        photoWrap,
        {
          opacity: 0,
          scale: 0.76,
          rotationX: 12,
          clipPath: 'circle(0% at 50% 50%)',
        },
        {
          opacity: 1,
          scale: 1,
          rotationX: 0,
          clipPath: 'circle(54% at 50% 50%)',
          duration: 0.96,
          ease: 'power3.out',
          clearProps: 'transform,clipPath',
          onComplete: () => {
            parallaxReady = true;
          },
        },
        0.48
      );
    }

    // Scene 3: Cyber-decode typography & fast typed subtitle reveal (1.25s - 2.65s)
    if (kicker) {
      timeline.call(() => decodeElement(kicker, 'HELLO, INTERNET!', 320), [], 1.25);
      timeline.fromTo(
        kicker,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.4, ease: 'power3.out', clearProps: 'transform' },
        1.25
      );
    }
    if (welcome) {
      timeline.call(() => decodeElement(welcome, 'WELCOME TO MY DIGITAL WORLD', 360), [], 1.48);
      timeline.fromTo(
        welcome,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.4, ease: 'power3.out', clearProps: 'transform' },
        1.48
      );
    }
    if (nameEl) {
      timeline.call(() => {
        audio.playChime(523.25, 0.36);
        decodeElement(nameEl, 'RUDRA PARTAP', 460);
      }, [], 1.72);
      timeline.fromTo(
        nameEl,
        { opacity: 0, y: 16, scale: 0.95, letterSpacing: '0.13em' },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          letterSpacing: '0.055em',
          duration: 0.56,
          ease: 'power3.out',
          clearProps: 'transform,letterSpacing',
        },
        1.72
      );
    }
    if (roleLine) {
      timeline.fromTo(
        roleLine,
        { opacity: 0 },
        { opacity: 1, duration: 0.25, ease: 'power2.out' },
        2.05
      );
      timeline.call(startRoleTyping, [], 2.08);
    }

    // Scene 4: Enter CTA reveal (2.42s - 3.05s)
    if (actionWrap) {
      timeline.fromTo(
        actionWrap,
        { opacity: 0, y: 14, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.52,
          ease: 'power3.out',
          clearProps: 'transform',
        },
        2.42
      );
    }
  } else {
    // Graceful fallback if GSAP CDN is unavailable
    const revealEl = (el, delayMs, durationMs = 460, extra = '') => {
      if (!el) return;
      el.style.transition = `opacity ${durationMs}ms ease, transform ${durationMs}ms ease`;
      if (extra) el.style.transform = extra;
      schedule(() => {
        el.style.opacity = '1';
        el.style.transform = 'none';
      }, delayMs);
    };

    if (progressFill) {
      progressFill.style.transition = 'transform 3050ms linear';
      schedule(() => {
        progressFill.style.transform = 'scaleX(1)';
      }, 30);
    }
    revealEl(portalGlow, 60, 750, 'scale(0.4)');
    rings.forEach((ring, i) => {
      ring.style.transition = 'opacity 650ms ease';
      schedule(() => {
        ring.style.opacity = '1';
      }, 100 + i * 80);
    });
    revealEl(photoWrap, 480, 820, 'scale(0.78)');
    schedule(() => {
      parallaxReady = true;
    }, 1350);
    revealEl(kicker, 1250, 380, 'translateY(12px)');
    revealEl(welcome, 1480, 380, 'translateY(12px)');
    revealEl(nameEl, 1720, 480, 'translateY(14px)');
    revealEl(roleLine, 2050, 260);
    schedule(startRoleTyping, 2080);
    revealEl(actionWrap, 2420, 460, 'translateY(14px)');
    schedule(() => {
      if (!dismissed) document.documentElement.dataset.introState = 'ready';
    }, 3050);
  }
}

/* --------------------------------------------------------------------------
   7. AMBIENT CYBER-GRID & CRIMSON NEURAL CONSTELLATION (Shared across 9 pages)
   -------------------------------------------------------------------------- */

function createNeuralCanvas() {
  const canvas = document.getElementById('neural-canvas');
  if (!canvas) return { start() {} };
  const ctx = canvas.getContext('2d');
  if (!ctx) return { start() {} };

  const MAX_DIST = 144;
  const MAX_DIST_SQ = MAX_DIST * MAX_DIST;
  const POINTER_DIST = 160;
  const POINTER_DIST_SQ = POINTER_DIST * POINTER_DIST;
  const PULSE_COUNT = 5;
  const nodes = [];
  const pulses = [];
  const ripples = [];
  const pointer = { x: -9999, y: -9999, active: false };
  let width = 0;
  let height = 0;
  let rafId = null;
  let started = false;
  let lastFrame = 0;

  function resize() {
    const mobile = window.innerWidth < 768;
    const dpr = mobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.25);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const desiredCount = mobile ? 20 : 36;
    if (nodes.length === 0) {
      for (let i = 0; i < desiredCount; i += 1) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.36,
          vy: (Math.random() - 0.5) * 0.36,
          r: 1.15 + Math.random() * 1.25,
          bright: i % 4 === 0,
        });
      }
      for (let p = 0; p < Math.min(PULSE_COUNT, desiredCount); p += 1) {
        pulses.push({ a: p, b: (p + 3) % desiredCount, t: Math.random(), speed: 0.022 + Math.random() * 0.018 });
      }
    }
  }

  function renderFrame(now, animate) {
    const minFrameMs = width < 768 ? 58 : 42;
    if (animate && now - lastFrame < minFrameMs) {
      rafId = window.requestAnimationFrame((t) => renderFrame(t, true));
      return;
    }
    lastFrame = now;

    ctx.clearRect(0, 0, width, height);

    // 1. Subtle 3D receding perspective crimson laser floor in lower third (batched)
    const horizonY = height * 0.68;
    const floorH = height - horizonY;
    const phase = animate ? (now * 0.00028) % 1 : 0.35;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let i = 1; i <= 6; i += 1) {
      const t = (i - phase) / 6;
      if (t <= 0) continue;
      const y = horizonY + t * t * floorH;
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
    }
    const cx = width * 0.5;
    const cols = width < 768 ? 7 : 11;
    for (let i = -cols; i <= cols; i += 1) {
      const spread = i / cols;
      ctx.moveTo(cx + spread * width * 0.24, horizonY);
      ctx.lineTo(cx + spread * width * 1.38, height);
    }
    ctx.strokeStyle = 'rgba(255, 30, 56, 0.075)';
    ctx.stroke();

    // 2. Reactive crimson neural constellation (squared-distance + batched paths)
    const activeEdges = [];
    const nearSegments = [];
    const midSegments = [];
    const farSegments = [];
    const ptrSegments = [];
    const count = nodes.length;

    for (let i = 0; i < count; i += 1) {
      const n = nodes[i];
      if (animate) {
        if (pointer.active) {
          const pdx = pointer.x - n.x;
          const pdy = pointer.y - n.y;
          const pdSq = pdx * pdx + pdy * pdy;
          if (pdSq > 324 && pdSq < POINTER_DIST_SQ) {
            const pdist = Math.sqrt(pdSq);
            const pull = (1 - pdist / POINTER_DIST) * 0.018;
            n.vx += (pdx / pdist) * pull;
            n.vy += (pdy / pdist) * pull;
          }
        }
        const spdSq = n.vx * n.vx + n.vy * n.vy;
        if (spdSq > 1.3225) {
          n.vx *= 0.94;
          n.vy *= 0.94;
        } else if (spdSq > 0.000001 && spdSq < 0.0576) {
          n.vx *= 1.018;
          n.vy *= 1.018;
        } else if (spdSq <= 0.000001) {
          n.vx = 0.24;
          n.vy = 0.16;
        }
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;
      }

      for (let j = i + 1; j < count; j += 1) {
        const m = nodes[j];
        const dx = n.x - m.x;
        const dy = n.y - m.y;
        const dSq = dx * dx + dy * dy;
        if (dSq < MAX_DIST_SQ) {
          activeEdges.push([i, j]);
          if (dSq < MAX_DIST_SQ * 0.25) {
            nearSegments.push(n.x, n.y, m.x, m.y);
          } else if (dSq < MAX_DIST_SQ * 0.62) {
            midSegments.push(n.x, n.y, m.x, m.y);
          } else {
            farSegments.push(n.x, n.y, m.x, m.y);
          }
        }
      }

      if (pointer.active) {
        const pdx = n.x - pointer.x;
        const pdy = n.y - pointer.y;
        if (pdx * pdx + pdy * pdy < POINTER_DIST_SQ) {
          ptrSegments.push(n.x, n.y, pointer.x, pointer.y);
        }
      }
    }

    const strokeBucket = (segs, color, lw) => {
      if (segs.length === 0) return;
      ctx.beginPath();
      for (let k = 0; k < segs.length; k += 4) {
        ctx.moveTo(segs[k], segs[k + 1]);
        ctx.lineTo(segs[k + 2], segs[k + 3]);
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = lw;
      ctx.stroke();
    };
    strokeBucket(farSegments, 'rgba(255, 30, 56, 0.065)', 0.8);
    strokeBucket(midSegments, 'rgba(255, 30, 56, 0.13)', 0.85);
    strokeBucket(nearSegments, 'rgba(255, 30, 56, 0.21)', 0.9);
    strokeBucket(ptrSegments, 'rgba(255, 110, 128, 0.28)', 0.95);

    // Batch node fills into 2 draw calls
    ctx.beginPath();
    for (let i = 0; i < count; i += 1) {
      const n = nodes[i];
      if (!n.bright) {
        ctx.moveTo(n.x + n.r, n.y);
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      }
    }
    ctx.fillStyle = 'rgba(255, 42, 68, 0.58)';
    ctx.fill();

    ctx.beginPath();
    for (let i = 0; i < count; i += 1) {
      const n = nodes[i];
      if (n.bright) {
        ctx.moveTo(n.x + n.r, n.y);
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      }
    }
    ctx.fillStyle = 'rgba(255, 200, 208, 0.72)';
    ctx.fill();

    // 3. Traveling glowing laser sparks along active neural edges
    if (animate && activeEdges.length > 0) {
      const pulseMaxSq = MAX_DIST_SQ * 1.32;
      for (let p = 0; p < pulses.length; p += 1) {
        const pulse = pulses[p];
        pulse.t += pulse.speed;
        const na = nodes[pulse.a];
        const nb = nodes[pulse.b];
        if (!na || !nb || pulse.t >= 1) {
          const pick = activeEdges[Math.floor(Math.random() * activeEdges.length)];
          pulse.a = pick[0];
          pulse.b = pick[1];
          pulse.t = 0;
          continue;
        }
        const dx = nb.x - na.x;
        const dy = nb.y - na.y;
        if (dx * dx + dy * dy > pulseMaxSq) {
          const pick = activeEdges[Math.floor(Math.random() * activeEdges.length)];
          pulse.a = pick[0];
          pulse.b = pick[1];
          pulse.t = 0;
          continue;
        }
        const px = na.x + dx * pulse.t;
        const py = na.y + dy * pulse.t;
        ctx.beginPath();
        ctx.arc(px, py, 6.2, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 30, 56, 0.24)';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(px, py, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 224, 228, 0.92)';
        ctx.fill();
      }
    }

    // 4. Expanding crimson radar shockwave ripples on click
    for (let r = ripples.length - 1; r >= 0; r -= 1) {
      const rp = ripples[r];
      rp.radius += 4.6;
      rp.alpha *= 0.91;
      if (rp.alpha < 0.015 || rp.radius > 190) {
        ripples.splice(r, 1);
        continue;
      }
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(255, 42, 68, ${rp.alpha.toFixed(3)})`;
      ctx.lineWidth = 1.4;
      ctx.stroke();
    }

    if (animate && !document.hidden) {
      rafId = window.requestAnimationFrame((t) => renderFrame(t, true));
    } else {
      rafId = null;
    }
  }

  function handleVisibility() {
    if (!started || prefersReducedMotion()) return;
    if (document.hidden) {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    } else if (!rafId) {
      rafId = window.requestAnimationFrame((t) => renderFrame(t, true));
    }
  }

  function start() {
    if (started) return;
    started = true;
    resize();
    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);

    if (hasFinePointer() && !prefersReducedMotion()) {
      window.addEventListener(
        'pointermove',
        (event) => {
          pointer.x = event.clientX;
          pointer.y = event.clientY;
          pointer.active = true;
        },
        { passive: true }
      );
      window.addEventListener(
        'pointerdown',
        (event) => {
          if (ripples.length < 4) {
            ripples.push({ x: event.clientX, y: event.clientY, radius: 10, alpha: 0.52 });
          }
        },
        { passive: true }
      );
      document.addEventListener('pointerleave', () => {
        pointer.active = false;
      });
    }

    if (prefersReducedMotion()) {
      renderFrame(0, false);
      return;
    }
    rafId = window.requestAnimationFrame((t) => renderFrame(t, true));
  }

  return { start };
}

/* --------------------------------------------------------------------------
   8. PAGE ENTRANCE, SCROLL REVEALS & PAGE TRANSITIONS
   -------------------------------------------------------------------------- */

function runQuickScramble(el, durationMs = 420) {
  if (!el || prefersReducedMotion() || el.children.length > 0) return;
  const target = el.dataset.scrambleTarget || el.textContent.trim();
  if (!target) return;
  el.dataset.scrambleTarget = target;
  if (el._scrambleId) window.clearInterval(el._scrambleId);
  const start = performance.now();
  let tick = 0;
  el._scrambleId = window.setInterval(() => {
    tick += 1;
    const progress = Math.min(1, (performance.now() - start) / durationMs);
    el.textContent = computeScrambleFrame(target, progress, tick);
    if (progress >= 1) {
      el.textContent = target;
      window.clearInterval(el._scrambleId);
      el._scrambleId = null;
    }
  }, 30);
}

function animatePageEntrance() {
  if (prefersReducedMotion()) return;

  const heroAccent = document.querySelector('.hero-heading-accent');
  const firstKicker = document.querySelector('.page-hero .section-kicker');
  if (heroAccent) runQuickScramble(heroAccent, 360);
  if (firstKicker) runQuickScramble(firstKicker, 280);

  const gsap = getGsap();
  if (!gsap) return;

  const heroStagger = document.querySelector('[data-hero-stagger]');
  const heroMedia = document.querySelector('[data-hero-media]');
  const pageHero = document.querySelector('.page-hero .container');

  if (heroStagger) {
    gsap.from(Array.from(heroStagger.children), {
      y: 16,
      opacity: 0,
      duration: 0.42,
      stagger: 0.045,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
    });
  }
  if (heroMedia) {
    gsap.from(heroMedia, {
      y: 18,
      scale: 0.96,
      opacity: 0,
      duration: 0.48,
      delay: 0.06,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
    });
  }
  if (pageHero) {
    gsap.from(Array.from(pageHero.children), {
      y: 14,
      opacity: 0,
      duration: 0.38,
      stagger: 0.04,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
    });
  }
}

function initScrollReveal() {
  const targets = Array.from(document.querySelectorAll('[data-reveal]'));
  if (targets.length === 0 || prefersReducedMotion()) return;

  const gsap = getGsap();
  const revealed = new WeakSet();
  let remaining = targets.length;
  let scrollRaf = null;

  function reveal(el, delay = 0) {
    if (revealed.has(el)) return;
    revealed.add(el);
    remaining -= 1;
    el.dataset.revealed = 'true';

    if (gsap) {
      gsap.fromTo(
        el,
        { opacity: 0, y: 18, scale: 0.985 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.36,
          delay,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    } else {
      el.style.transition = `opacity 320ms ease ${delay}s, transform 320ms ease ${delay}s`;
      el.style.opacity = '1';
      el.style.transform = 'none';
    }
  }

  function revealVisibleNow() {
    scrollRaf = null;
    if (remaining <= 0) {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      return;
    }
    const cutoff = window.innerHeight + 80;
    let batchIndex = 0;
    targets.forEach((el) => {
      if (revealed.has(el) || el.hidden) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < cutoff) {
        reveal(el, Math.min(batchIndex * 0.035, 0.14));
        batchIndex += 1;
      }
    });
  }

  function onScroll() {
    if (!scrollRaf) {
      scrollRaf = window.requestAnimationFrame(revealVisibleNow);
    }
  }

  // Only prime elements genuinely below the fold so above-the-fold paints cleanly
  targets.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top >= window.innerHeight + 48) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(16px)';
    } else {
      revealed.add(el);
      remaining -= 1;
      el.dataset.revealed = 'true';
    }
  });

  if (remaining <= 0) return;

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        let step = 0;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            reveal(entry.target, Math.min(step * 0.035, 0.14));
            observer.unobserve(entry.target);
            step += 1;
          }
        });
      },
      { threshold: 0.01, rootMargin: '0px 0px 80px 0px' }
    );
    targets.forEach((el) => {
      if (!revealed.has(el)) observer.observe(el);
    });
  } else {
    targets.forEach((el) => reveal(el));
  }

  // rAF-throttled instant-scroll sweep auto-detaches once all elements are revealed
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
}

function initPageTransitions() {
  const curtain = document.getElementById('page-curtain');
  const prefetched = new Set();

  // Prefetch internal HTML pages on hover/focus/touch so multi-page clicks feel instant
  function prefetchPage(link) {
    if (!link || link.target === '_blank' || link.hasAttribute('download')) return;
    const rawHref = link.getAttribute('href') || '';
    if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('mailto:') || rawHref.startsWith('tel:')) {
      return;
    }
    try {
      const targetUrl = new URL(link.href, window.location.href);
      if (targetUrl.origin !== window.location.origin) return;
      if (!targetUrl.pathname.endsWith('.html') && !targetUrl.pathname.endsWith('/')) return;
      if (targetUrl.pathname === window.location.pathname && targetUrl.search === window.location.search) return;
      if (prefetched.has(targetUrl.href)) return;
      prefetched.add(targetUrl.href);
      const hint = document.createElement('link');
      hint.rel = 'prefetch';
      hint.as = 'document';
      hint.href = targetUrl.href;
      document.head.appendChild(hint);
    } catch {
      // Ignore invalid URLs
    }
  }

  const onIntent = (event) => {
    const link = event.target.closest?.('a[href]');
    if (link) prefetchPage(link);
  };
  document.addEventListener('pointerenter', onIntent, { capture: true, passive: true });
  document.addEventListener('focusin', onIntent, { passive: true });
  document.addEventListener('touchstart', onIntent, { passive: true });

  // Ensure bfcache back/forward never leaves the curtain stuck open
  window.addEventListener('pageshow', () => {
    if (curtain) curtain.classList.remove('is-active');
  });

  function navigateSmoothly(href) {
    if (!curtain || prefersReducedMotion()) {
      window.location.href = href;
      return;
    }
    curtain.classList.add('is-active');
    window.setTimeout(() => {
      window.location.href = href;
    }, 85);
  }

  document.addEventListener('click', (event) => {
    const replayBtn = event.target.closest?.('[data-replay-intro]');
    if (replayBtn) {
      try {
        sessionStorage.removeItem(INTRO_STORAGE_KEY);
        sessionStorage.removeItem(INTRO_SKIP_ONCE_KEY);
      } catch {
        // Ignore storage failures
      }
      navigateSmoothly('index.html?intro=1');
      return;
    }

    const link = event.target.closest?.('a[href]');
    if (!link) return;
    if (event.defaultPrevented) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    if (link.target === '_blank' || link.hasAttribute('download')) return;
    if (link.hasAttribute('data-placeholder-link')) return;

    const rawHref = link.getAttribute('href') || '';
    if (
      !rawHref ||
      rawHref.startsWith('#') ||
      rawHref.startsWith('mailto:') ||
      rawHref.startsWith('tel:')
    ) {
      return;
    }

    try {
      const targetUrl = new URL(link.href, window.location.href);
      if (targetUrl.origin !== window.location.origin) return;
      if (!targetUrl.pathname.endsWith('.html') && !targetUrl.pathname.endsWith('/')) {
        return;
      }

      const currentIsHome = isHomePathname(window.location.pathname);
      const targetIsHome = isHomePathname(targetUrl.pathname);

      if (
        (targetUrl.pathname === window.location.pathname &&
          targetUrl.search === window.location.search) ||
        (currentIsHome && targetIsHome && !targetUrl.search && !targetUrl.hash)
      ) {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
        return;
      }

      // Skip replaying the opening intro when navigating back to Home from another inner page
      if (targetIsHome && targetUrl.searchParams.get('intro') !== '1') {
        try {
          sessionStorage.setItem(INTRO_SKIP_ONCE_KEY, '1');
        } catch {
          // Ignore storage failures
        }
      }

      event.preventDefault();
      navigateSmoothly(targetUrl.href);
    } catch {
      // Fall back to standard browser navigation
    }
  });
}

/* --------------------------------------------------------------------------
   9. SHARED CHROME: NAVIGATION, SCROLL PROGRESS, TILT, BACK-TO-TOP, IMAGES
   -------------------------------------------------------------------------- */

function initNavigation() {
  const header = document.getElementById('site-header');
  const toggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');

  let scrolled = false;
  let headerRaf = null;
  function updateHeaderState() {
    headerRaf = null;
    if (!header) return;
    const next = window.scrollY > 18;
    if (next !== scrolled) {
      scrolled = next;
      header.classList.toggle('is-scrolled', next);
    }
  }
  updateHeaderState();
  window.addEventListener(
    'scroll',
    () => {
      if (!headerRaf) headerRaf = window.requestAnimationFrame(updateHeaderState);
    },
    { passive: true }
  );

  if (!toggle || !mobileNav) return;

  function setMenuOpen(open, returnFocus = false) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute(
      'aria-label',
      open ? 'Close navigation menu' : 'Open navigation menu'
    );
    mobileNav.hidden = !open;
    if (!open && returnFocus) {
      toggle.focus();
    }
  }

  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    setMenuOpen(!isOpen);
  });

  mobileNav.addEventListener('click', (event) => {
    if (event.target.closest?.('a')) {
      setMenuOpen(false);
    }
  });

  document.addEventListener('click', (event) => {
    if (mobileNav.hidden) return;
    if (!mobileNav.contains(event.target) && !toggle.contains(event.target)) {
      setMenuOpen(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !mobileNav.hidden) {
      setMenuOpen(false, true);
    }
  });

  window.addEventListener(
    'resize',
    () => {
      if (window.innerWidth > 1120 && !mobileNav.hidden) {
        setMenuOpen(false);
      }
    },
    { passive: true }
  );
}

function initScrollProgressAndBackToTop() {
  const bar = document.getElementById('scroll-progress');
  const backBtn = document.getElementById('back-to-top');
  let maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  let lastVisible = false;
  let scrollRaf = null;

  function recalc() {
    maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    update();
  }

  function update() {
    scrollRaf = null;
    const y = window.scrollY;
    if (bar) {
      const progress = computeScrollProgress(y, maxScroll + window.innerHeight, window.innerHeight);
      bar.style.transform = `scaleX(${progress.toFixed(4)})`;
    }
    if (backBtn) {
      const vis = shouldShowBackToTop(y);
      if (vis !== lastVisible) {
        lastVisible = vis;
        backBtn.classList.toggle('is-visible', vis);
      }
    }
  }

  update();
  window.addEventListener(
    'scroll',
    () => {
      if (!scrollRaf) scrollRaf = window.requestAnimationFrame(update);
    },
    { passive: true }
  );
  window.addEventListener('resize', recalc, { passive: true });
  window.addEventListener('load', recalc, { once: true });

  if (backBtn) {
    backBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      });
    });
  }
}

function initHeroTyping() {
  const el = document.getElementById('hero-typed-title');
  if (!el) return;

  if (prefersReducedMotion()) {
    el.textContent = TYPING_TITLES[0];
    return;
  }

  let state = {
    titleIndex: 0,
    charIndex: TYPING_TITLES[0].length,
    isDeleting: true,
    text: TYPING_TITLES[0],
    delay: 2000,
  };

  function tick() {
    state = getNextTypingState(state, TYPING_TITLES);
    el.textContent = state.text;
    window.setTimeout(tick, state.delay);
  }

  window.setTimeout(tick, state.delay);
}

function initCardTilt() {
  if (!hasFinePointer() || prefersReducedMotion()) return;
  const cards = document.querySelectorAll('[data-tilt]');

  cards.forEach((card) => {
    let rect = null;
    let pending = null;
    let raf = null;

    const flush = () => {
      raf = null;
      if (!pending || !rect) return;
      const { rotateX, rotateY, spotX, spotY } = computeCardTilt({
        clientX: pending.x,
        clientY: pending.y,
        rect,
        maxTilt: 6,
      });
      card.style.setProperty('--rx', `${rotateX}deg`);
      card.style.setProperty('--ry', `${rotateY}deg`);
      card.style.setProperty('--mx', `${spotX}%`);
      card.style.setProperty('--my', `${spotY}%`);
    };

    card.addEventListener(
      'pointerenter',
      () => {
        rect = card.getBoundingClientRect();
      },
      { passive: true }
    );
    card.addEventListener(
      'pointermove',
      (event) => {
        if (!rect) rect = card.getBoundingClientRect();
        pending = { x: event.clientX, y: event.clientY };
        if (!raf) raf = window.requestAnimationFrame(flush);
      },
      { passive: true }
    );
    card.addEventListener(
      'pointerleave',
      () => {
        rect = null;
        pending = null;
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      },
      { passive: true }
    );
  });
}

function initMagneticButtons() {
  if (!hasFinePointer() || prefersReducedMotion()) return;
  const targets = document.querySelectorAll('.intro-enter-btn, .hero-cta-row .btn, .btn-header-cta');
  targets.forEach((btn) => {
    let rect = null;
    let pending = null;
    let raf = null;

    const flush = () => {
      raf = null;
      if (!pending || !rect) return;
      const nx = (pending.x - (rect.left + rect.width / 2)) / Math.max(rect.width / 2, 1);
      const ny = (pending.y - (rect.top + rect.height / 2)) / Math.max(rect.height / 2, 1);
      btn.style.transform = `translate3d(${(nx * 5).toFixed(1)}px, ${(ny * 3.5).toFixed(1)}px, 0)`;
    };

    btn.addEventListener(
      'pointerenter',
      () => {
        rect = btn.getBoundingClientRect();
      },
      { passive: true }
    );
    btn.addEventListener(
      'pointermove',
      (event) => {
        if (!rect) rect = btn.getBoundingClientRect();
        pending = { x: event.clientX, y: event.clientY };
        if (!raf) raf = window.requestAnimationFrame(flush);
      },
      { passive: true }
    );
    btn.addEventListener(
      'pointerleave',
      () => {
        rect = null;
        pending = null;
        btn.style.transform = '';
      },
      { passive: true }
    );
  });
}

function initCyberCursor() {
  if (!hasFinePointer() || prefersReducedMotion()) return;
  const ring = document.createElement('div');
  ring.className = 'cyber-cursor-ring';
  ring.setAttribute('aria-hidden', 'true');
  const glow = document.createElement('div');
  glow.className = 'cyber-cursor-glow';
  glow.setAttribute('aria-hidden', 'true');
  document.body.append(glow, ring);

  let targetX = -200;
  let targetY = -200;
  let curX = -200;
  let curY = -200;
  let rafId = null;
  let isHover = false;
  let isVisible = false;

  function step() {
    curX += (targetX - curX) * 0.24;
    curY += (targetY - curY) * 0.24;
    const transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0)`;
    ring.style.transform = transform;
    glow.style.transform = transform;
    if (Math.hypot(targetX - curX, targetY - curY) > 0.4) {
      rafId = window.requestAnimationFrame(step);
    } else {
      rafId = null;
    }
  }

  window.addEventListener(
    'pointermove',
    (event) => {
      targetX = event.clientX;
      targetY = event.clientY;
      if (!isVisible) {
        isVisible = true;
        ring.classList.add('is-visible');
        glow.classList.add('is-visible');
      }
      const nextHover = Boolean(event.target.closest?.('a, button, [data-tilt], input, textarea'));
      if (nextHover !== isHover) {
        isHover = nextHover;
        ring.classList.toggle('is-hover', isHover);
      }
      if (!rafId) rafId = window.requestAnimationFrame(step);
    },
    { passive: true }
  );

  window.addEventListener('pointerdown', () => ring.classList.add('is-pressed'), { passive: true });
  window.addEventListener('pointerup', () => ring.classList.remove('is-pressed'), { passive: true });
  document.addEventListener('pointerleave', () => {
    isVisible = false;
    isHover = false;
    ring.classList.remove('is-visible', 'is-hover', 'is-pressed');
    glow.classList.remove('is-visible');
  });
}

function initImageFallbacks() {
  const images = document.querySelectorAll('img[data-fallback]');
  images.forEach((img) => {
    const frame = img.closest('.media-frame');
    if (!frame) return;
    const markBroken = () => frame.classList.add('is-broken');
    const markLoaded = () => frame.classList.remove('is-broken');

    img.addEventListener('error', markBroken);
    img.addEventListener('load', markLoaded);

    if (img.complete && img.naturalWidth === 0) {
      markBroken();
    }
  });
}

function initFooterYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(getCopyrightYear());
  }
}

/* --------------------------------------------------------------------------
   10. PAGE-SPECIFIC INTERACTIVE MODULES (Skills, Projects, Contact)
   -------------------------------------------------------------------------- */

function initSkillFilters() {
  const buttons = Array.from(document.querySelectorAll('[data-skill-filter]'));
  const cards = Array.from(document.querySelectorAll('[data-skill-category]'));
  const grid = document.getElementById('skills-grid');
  const liveStatus = document.getElementById('skills-live-status');

  if (buttons.length === 0 || cards.length === 0) return;
  const gsap = getGsap();

  function applyFilter(filterValue) {
    let visibleCount = 0;
    const shownCards = [];

    cards.forEach((card) => {
      const category = card.getAttribute('data-skill-category') || '';
      const visible = matchesFilter(category, filterValue);
      card.hidden = !visible;
      if (visible) {
        visibleCount += 1;
        card.style.opacity = '1';
        card.style.transform = 'none';
        shownCards.push(card);
      }
    });

    if (grid) {
      if (filterValue !== 'all' && visibleCount === 1) {
        grid.setAttribute('data-filtered', 'single');
      } else {
        grid.removeAttribute('data-filtered');
      }
    }

    buttons.forEach((btn) => {
      const active = btn.getAttribute('data-skill-filter') === filterValue;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    if (liveStatus) {
      const activeBtn = buttons.find(
        (btn) => btn.getAttribute('data-skill-filter') === filterValue
      );
      const label = activeBtn ? activeBtn.textContent.trim() : filterValue;
      liveStatus.textContent =
        filterValue === 'all'
          ? `Showing all ${visibleCount} skill categories.`
          : `Showing ${label} (${visibleCount} category).`;
    }

    if (gsap && !prefersReducedMotion() && shownCards.length > 0) {
      gsap.fromTo(
        shownCards,
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.34,
          stagger: 0.04,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        }
      );
    }
  }

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyFilter(btn.getAttribute('data-skill-filter') || 'all');
    });
  });
}

function initProjectModal() {
  const dialog = document.getElementById('project-modal');
  if (!dialog) return;

  const metaEl = document.getElementById('project-modal-meta');
  const imgEl = document.getElementById('project-modal-image');
  const titleEl = document.getElementById('project-modal-title');
  const summaryEl = document.getElementById('project-modal-summary');
  const pointsEl = document.getElementById('project-modal-points');
  const stackEl = document.getElementById('project-modal-stack');
  const noteEl = document.getElementById('project-modal-note');
  const githubEl = document.getElementById('project-modal-github');
  const demoEl = document.getElementById('project-modal-demo');
  const feedbackEl = document.getElementById('project-modal-feedback');

  let lastTrigger = null;

  function configureLink(anchor, url, label, hint) {
    if (!anchor) return;
    if (url) {
      anchor.href = url;
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
      anchor.removeAttribute('data-placeholder-link');
      anchor.removeAttribute('data-placeholder-label');
      anchor.removeAttribute('data-placeholder-hint');
    } else {
      anchor.href = '#projects';
      anchor.removeAttribute('target');
      anchor.removeAttribute('rel');
      anchor.setAttribute('data-placeholder-link', '');
      anchor.setAttribute('data-placeholder-label', label);
      anchor.setAttribute('data-placeholder-hint', hint);
    }
  }

  function openProject(projectId, trigger) {
    const project = PROJECTS[projectId];
    if (!project) return;
    lastTrigger = trigger || null;

    if (metaEl) metaEl.textContent = project.meta;
    if (imgEl) {
      imgEl.src = project.image;
      imgEl.alt = project.imageAlt;
    }
    if (titleEl) titleEl.textContent = project.title;
    if (summaryEl) summaryEl.textContent = project.summary;

    if (pointsEl) {
      const items = project.points.map((text) => {
        const li = document.createElement('li');
        li.textContent = text;
        return li;
      });
      pointsEl.replaceChildren(...items);
    }

    if (stackEl) stackEl.textContent = project.stack;
    if (noteEl) noteEl.textContent = project.note;

    configureLink(
      githubEl,
      project.githubUrl,
      `${project.title} GitHub repository`,
      project.githubHint
    );
    configureLink(
      demoEl,
      project.demoUrl,
      `${project.title} live demo`,
      project.demoHint
    );

    if (feedbackEl) {
      feedbackEl.textContent = '';
      feedbackEl.hidden = true;
    }

    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
  }

  function closeModal() {
    if (typeof dialog.close === 'function' && dialog.open) {
      dialog.close();
    } else {
      dialog.removeAttribute('open');
    }
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  }

  document.addEventListener('click', (event) => {
    const trigger = event.target.closest?.('[data-open-project]');
    if (trigger) {
      openProject(trigger.getAttribute('data-open-project'), trigger);
      return;
    }

    if (event.target.closest?.('[data-close-dialog]')) {
      closeModal();
    }
  });

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
      closeModal();
    }
  });

  dialog.addEventListener('close', () => {
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  });
}

function initPlaceholderAndCopy(showToast) {
  document.addEventListener('click', async (event) => {
    const placeholder = event.target.closest?.('[data-placeholder-link]');
    if (placeholder) {
      event.preventDefault();
      const label =
        placeholder.getAttribute('data-placeholder-label') || 'This external link';
      const hint = placeholder.getAttribute('data-placeholder-hint') || '';
      const message = hint
        ? `${label} is not published yet (placeholder: ${hint}).`
        : `${label} is not published yet.`;

      const modal = placeholder.closest('dialog');
      const modalFeedback = modal?.querySelector('#project-modal-feedback');
      if (modalFeedback) {
        modalFeedback.textContent = message;
        modalFeedback.hidden = false;
      }
      showToast(`${label} is not published yet.`);
      return;
    }

    const copyBtn = event.target.closest?.('[data-copy-text]');
    if (copyBtn) {
      const value = copyBtn.getAttribute('data-copy-text') || '';
      const label = copyBtn.getAttribute('data-copy-label') || 'Value';
      const copied = await copyTextToClipboard(value);
      showToast(
        copied ? `${label} copied to clipboard.` : `Could not copy automatically: ${value}`
      );
    }
  });
}

function initContactForm(showToast) {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const inputs = {
    name: document.getElementById('contact-name'),
    email: document.getElementById('contact-email'),
    subject: document.getElementById('contact-subject'),
    message: document.getElementById('contact-message'),
  };

  const errorEls = {
    name: document.getElementById('error-name'),
    email: document.getElementById('error-email'),
    subject: document.getElementById('error-subject'),
    message: document.getElementById('error-message'),
  };

  const charCountEl = document.getElementById('message-char-count');
  const resetBtn = document.getElementById('contact-reset');
  const statusBox = document.getElementById('form-status');
  const statusTitle = document.getElementById('form-status-title');
  const statusBody = document.getElementById('form-status-body');
  const statusActions = document.getElementById('form-status-actions');
  const mailtoLink = document.getElementById('form-mailto-link');
  const copyDraftBtn = document.getElementById('form-copy-draft');

  let lastValidDraft = '';

  function updateCharCount() {
    if (!charCountEl || !inputs.message) return;
    charCountEl.textContent = `${inputs.message.value.length} / ${MESSAGE_MAX_LENGTH}`;
  }

  function renderFieldError(key, message) {
    const input = inputs[key];
    const errEl = errorEls[key];
    if (input) {
      input.setAttribute('aria-invalid', message ? 'true' : 'false');
    }
    if (errEl) {
      errEl.textContent = message || '';
    }
  }

  function clearStatus() {
    if (!statusBox) return;
    statusBox.hidden = true;
    statusBox.classList.remove('is-error');
    if (statusTitle) statusTitle.textContent = '';
    if (statusBody) statusBody.textContent = '';
    if (statusActions) statusActions.hidden = true;
  }

  if (inputs.message) {
    updateCharCount();
    inputs.message.addEventListener('input', updateCharCount);
  }

  Object.keys(inputs).forEach((key) => {
    inputs[key]?.addEventListener('input', () => {
      if (inputs[key].getAttribute('aria-invalid') === 'true') {
        const result = validateContactForm({
          name: inputs.name?.value,
          email: inputs.email?.value,
          subject: inputs.subject?.value,
          message: inputs.message?.value,
        });
        renderFieldError(key, result.errors[key] || '');
      }
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const result = validateContactForm({
      name: inputs.name?.value,
      email: inputs.email?.value,
      subject: inputs.subject?.value,
      message: inputs.message?.value,
    });

    let firstInvalidKey = null;
    Object.keys(inputs).forEach((key) => {
      const msg = result.errors[key] || '';
      renderFieldError(key, msg);
      if (msg && !firstInvalidKey) firstInvalidKey = key;
    });

    if (!result.valid) {
      if (statusBox) {
        statusBox.hidden = false;
        statusBox.classList.add('is-error');
        if (statusTitle) statusTitle.textContent = 'Please review the highlighted fields.';
        if (statusBody) {
          const count = Object.keys(result.errors).length;
          statusBody.textContent = `${count} ${count === 1 ? 'field needs' : 'fields need'} attention before your email draft can be prepared.`;
        }
        if (statusActions) statusActions.hidden = true;
      }
      if (firstInvalidKey && inputs[firstInvalidKey]) {
        inputs[firstInvalidKey].focus();
      }
      return;
    }

    const href = buildMailtoHref(result.values, OWNER_EMAIL);
    lastValidDraft = formatCopyableMessage(result.values, OWNER_EMAIL);

    if (mailtoLink) mailtoLink.href = href;
    if (statusBox) {
      statusBox.hidden = false;
      statusBox.classList.remove('is-error');
      if (statusTitle) statusTitle.textContent = 'Message validated — draft ready.';
      if (statusBody) {
        statusBody.textContent = `Because this is a static portfolio, nothing was sent automatically. Use the button below to open your email client addressed to ${OWNER_EMAIL}, or copy the draft directly.`;
      }
      if (statusActions) statusActions.hidden = false;
    }
    showToast('Email draft prepared. Open your email app or copy the draft.');
  });

  if (copyDraftBtn) {
    copyDraftBtn.addEventListener('click', async () => {
      if (!lastValidDraft) return;
      const ok = await copyTextToClipboard(lastValidDraft);
      showToast(ok ? 'Message draft copied to clipboard.' : 'Could not copy draft automatically.');
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      form.reset();
      lastValidDraft = '';
      Object.keys(inputs).forEach((key) => renderFieldError(key, ''));
      updateCharCount();
      clearStatus();
      inputs.name?.focus();
    });
  }
}

function initCertificateGallery() {
  const filterButtons = Array.from(document.querySelectorAll('[data-cert-filter]'));
  const groups = Array.from(document.querySelectorAll('[data-cert-group]'));
  const liveStatus = document.getElementById('certs-live-status');
  const gsap = getGsap();

  if (filterButtons.length > 0 && groups.length > 0) {
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const value = btn.getAttribute('data-cert-filter') || 'all';
        const visibleGroups = [];
        let cardCount = 0;

        groups.forEach((group) => {
          const groupKey = group.getAttribute('data-cert-group') || '';
          const visible = matchesFilter(groupKey, value);
          group.hidden = !visible;
          if (visible) {
            visibleGroups.push(group);
            const cards = group.querySelectorAll('[data-cert-card]');
            cardCount += cards.length;
            group.querySelectorAll('[data-reveal]').forEach((el) => {
              el.style.opacity = '1';
              el.style.transform = 'none';
            });
          }
        });

        filterButtons.forEach((b) => {
          const active = b.getAttribute('data-cert-filter') === value;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });

        if (liveStatus) {
          const label = btn.textContent.trim();
          liveStatus.textContent =
            value === 'all'
              ? `Showing all ${cardCount} certificates across ${visibleGroups.length} organizations.`
              : `Showing ${label}.`;
        }

        if (gsap && !prefersReducedMotion() && visibleGroups.length > 0) {
          gsap.fromTo(
            visibleGroups,
            { opacity: 0, y: 12 },
            {
              opacity: 1,
              y: 0,
              duration: 0.34,
              stagger: 0.05,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
            }
          );
        }
      });
    });
  }

  const dialog = document.getElementById('cert-modal');
  if (!dialog) return;

  const metaEl = document.getElementById('cert-modal-meta');
  const imgEl = document.getElementById('cert-modal-image');
  const titleEl = document.getElementById('cert-modal-title');
  const orgEl = document.getElementById('cert-modal-org');
  const dateEl = document.getElementById('cert-modal-date');
  const refEl = document.getElementById('cert-modal-ref');
  const downloadEl = document.getElementById('cert-modal-download');
  const certById = new Map(CERTIFICATIONS.map((c) => [c.id, c]));

  let lastTrigger = null;

  function openCert(certId, trigger) {
    const cert = certById.get(certId);
    if (!cert) return;
    lastTrigger = trigger || null;

    if (metaEl) metaEl.textContent = `${cert.index} · ${cert.type}`;
    if (imgEl) {
      imgEl.src = cert.file;
      imgEl.alt = cert.alt;
    }
    if (titleEl) titleEl.textContent = cert.title;
    if (orgEl) orgEl.textContent = cert.organization;
    if (dateEl) dateEl.textContent = cert.date;
    if (refEl) {
      refEl.textContent = cert.reference || '';
      refEl.hidden = !cert.reference;
    }
    if (downloadEl) {
      downloadEl.href = cert.file;
      downloadEl.setAttribute('download', cert.downloadName);
    }

    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
  }

  function closeCert() {
    if (typeof dialog.close === 'function' && dialog.open) {
      dialog.close();
    } else {
      dialog.removeAttribute('open');
    }
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus({ preventScroll: true });
    }
  }

  document.addEventListener('click', (event) => {
    const trigger = event.target.closest?.('[data-open-cert]');
    if (trigger) {
      openCert(trigger.getAttribute('data-open-cert'), trigger);
      return;
    }
    if (event.target.closest?.('#cert-modal [data-close-dialog]')) {
      closeCert();
    }
  });

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
      closeCert();
    }
  });

  dialog.addEventListener('close', () => {
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus({ preventScroll: true });
    }
  });
}

/* --------------------------------------------------------------------------
   11. APPLICATION BOOTSTRAP (Browser-only guard for Node unit tests)
   -------------------------------------------------------------------------- */

function bootstrapPortfolio() {
  const showToast = createToastController();
  const neuralCanvas = createNeuralCanvas();

  initPageTransitions();
  initNavigation();
  initScrollProgressAndBackToTop();
  initCardTilt();
  initMagneticButtons();
  initCyberCursor();
  initGlobalTouchSound(showToast);
  initImageFallbacks();
  initFooterYear();
  initSkillFilters();
  initProjectModal();
  initCertificateGallery();
  initPlaceholderAndCopy(showToast);
  initContactForm(showToast);

  initCinematicIntro(() => {
    neuralCanvas.start();
    initHeroTyping();
    animatePageEntrance();
    initScrollReveal();
  });
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrapPortfolio, { once: true });
  } else {
    bootstrapPortfolio();
  }
}
